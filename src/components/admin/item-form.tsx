"use client";

import Image from "next/image";
import { FormEvent, useEffect, useMemo, useState } from "react";

import { compressImageForUpload } from "@/lib/compress-image";
import { createClient } from "@/lib/supabase/client";
import type { MarketingItem } from "@/lib/types";
import { validateMarketingItemInput } from "@/lib/validations";

const BUCKET = "marketing-images";

type ItemFormProps = {
  editingItem?: MarketingItem | null;
  onSaved: () => void;
  onCancelEdit: () => void;
};

export function ItemForm({
  editingItem = null,
  onSaved,
  onCancelEdit,
}: ItemFormProps) {
  const fieldPrefix = editingItem ? `edit-${editingItem.id}` : "create";
  const [title, setTitle] = useState(editingItem?.title ?? "");
  const [redirectUrl, setRedirectUrl] = useState(
    editingItem?.redirect_url ?? "",
  );
  const [isPublished, setIsPublished] = useState(
    editingItem?.is_published !== false,
  );
  const [file, setFile] = useState<File | null>(null);
  const [existingImageUrl, setExistingImageUrl] = useState<string | null>(
    editingItem?.image_url ?? null,
  );
  const [uploadProgress, setUploadProgress] = useState(0);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [saving, setSaving] = useState(false);

  const previewUrl = useMemo(() => {
    if (file) {
      return URL.createObjectURL(file);
    }
    return existingImageUrl;
  }, [file, existingImageUrl]);

  useEffect(() => {
    if (!file || !previewUrl) {
      return;
    }

    return () => {
      URL.revokeObjectURL(previewUrl);
    };
  }, [file, previewUrl]);

  async function uploadImage(selectedFile: File): Promise<string> {
    const supabase = createClient();
    setUploadProgress(10);
    const uploadFile = await compressImageForUpload(selectedFile);
    const extension = uploadFile.name.split(".").pop()?.toLowerCase() || "webp";
    const path = `${crypto.randomUUID()}.${extension}`;

    setUploadProgress(25);

    const { error: uploadError } = await supabase.storage
      .from(BUCKET)
      .upload(path, uploadFile, {
        cacheControl: "31536000",
        upsert: false,
        contentType: uploadFile.type || "image/webp",
      });

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    setUploadProgress(75);

    const {
      data: { publicUrl },
    } = supabase.storage.from(BUCKET).getPublicUrl(path);

    setUploadProgress(100);
    return publicUrl;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setMessage(null);

    const validationError = validateMarketingItemInput({
      title,
      redirect_url: redirectUrl,
      image_url: file ? "pending" : (existingImageUrl ?? undefined),
      requireImage: !editingItem,
    });

    if (validationError) {
      setMessage({ type: "error", text: validationError });
      return;
    }

    if (!editingItem && !file) {
      setMessage({ type: "error", text: "An image is required." });
      return;
    }

    setSaving(true);
    setUploadProgress(file ? 5 : 0);

    try {
      const supabase = createClient();
      let imageUrl = existingImageUrl;

      if (file) {
        imageUrl = await uploadImage(file);
      }

      if (!imageUrl) {
        throw new Error("Image URL is missing.");
      }

      const payload = {
        title: title.trim(),
        redirect_url: redirectUrl.trim(),
        image_url: imageUrl,
        is_published: isPublished,
        updated_at: new Date().toISOString(),
      };

      if (editingItem) {
        const { error } = await supabase
          .from("marketing_items")
          .update(payload)
          .eq("id", editingItem.id);

        if (error?.message?.toLowerCase().includes("is_published")) {
          throw new Error(
            "Publish status needs the is_published database column. Run supabase/migrations/20260905_remediation_publish_and_stable_host.sql in the Supabase SQL Editor, then try again.",
          );
        }

        if (error) {
          throw new Error(error.message);
        }

        setMessage({
          type: "success",
          text: isPublished
            ? "Item saved and published to Watch Now."
            : "Item saved as unpublished (hidden from Watch Now).",
        });
      } else {
        const { error } = await supabase.from("marketing_items").insert(payload);

        if (error?.message?.toLowerCase().includes("is_published")) {
          throw new Error(
            "Publish status needs the is_published database column. Run supabase/migrations/20260905_remediation_publish_and_stable_host.sql in the Supabase SQL Editor, then try again.",
          );
        }

        if (error) {
          throw new Error(error.message);
        }

        setMessage({
          type: "success",
          text: isPublished
            ? "Item added and published to Watch Now."
            : "Item added as unpublished.",
        });
        setTitle("");
        setRedirectUrl("");
        setIsPublished(true);
        setFile(null);
        setExistingImageUrl(null);
        setUploadProgress(0);
      }

      onSaved();
    } catch (err) {
      setMessage({
        type: "error",
        text: err instanceof Error ? err.message : "Unable to save item.",
      });
      setUploadProgress(0);
    } finally {
      setSaving(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[var(--radius-card)] border border-[var(--border)] bg-[var(--surface)] p-5"
    >
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-2xl text-[var(--ink)]">
            {editingItem ? "Edit item" : "Add marketing item"}
          </h2>
          <p className="mt-1 text-sm text-[var(--muted)]">
            Upload an image, set a title, and paste an https redirect URL.
          </p>
        </div>
        {editingItem ? (
          <button
            type="button"
            onClick={onCancelEdit}
            className="text-sm text-[var(--muted)] underline-offset-2 hover:text-[var(--ink)] hover:underline"
          >
            Cancel
          </button>
        ) : null}
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <div className="space-y-4">
          <div>
            <label
              htmlFor={`${fieldPrefix}-title`}
              className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[var(--muted)]"
            >
              Title
            </label>
            <input
              id={`${fieldPrefix}-title`}
              required
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="h-11 w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[#101110] px-3 text-sm text-white outline-none focus:border-[var(--accent)]"
            />
          </div>

          <div>
            <label
              htmlFor={`${fieldPrefix}-redirect-url`}
              className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[var(--muted)]"
            >
              Redirect URL
            </label>
            <input
              id={`${fieldPrefix}-redirect-url`}
              type="url"
              required
              placeholder="https://creator.example/watch"
              value={redirectUrl}
              onChange={(event) => setRedirectUrl(event.target.value)}
              className="h-11 w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[#101110] px-3 text-sm text-white outline-none focus:border-[var(--accent)]"
            />
            <p className="mt-1.5 text-xs leading-5 text-[var(--muted)]">
              Must be a valid https URL.
            </p>
          </div>

          <div>
            <label
              htmlFor={`${fieldPrefix}-image`}
              className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[var(--muted)]"
            >
              Image {editingItem ? "(optional to replace)" : ""}
            </label>
            <input
              id={`${fieldPrefix}-image`}
              type="file"
              accept="image/*"
              required={!editingItem}
              onChange={(event) => {
                const nextFile = event.target.files?.[0] ?? null;
                setFile(nextFile);
                setUploadProgress(0);
              }}
              className="block w-full text-sm text-[var(--muted)] file:mr-3 file:rounded-[var(--radius-control)] file:border file:border-[var(--border-strong)] file:bg-[var(--surface-muted)] file:px-3 file:py-2 file:text-sm file:text-[var(--ink)]"
            />
          </div>

          <div>
            <label
              htmlFor={`${fieldPrefix}-visibility`}
              className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-[var(--muted)]"
            >
              Visibility
            </label>
            <select
              id={`${fieldPrefix}-visibility`}
              value={isPublished ? "published" : "unpublished"}
              onChange={(event) =>
                setIsPublished(event.target.value === "published")
              }
              className="h-11 w-full rounded-[var(--radius-control)] border border-[var(--border-strong)] bg-[#101110] px-3 text-sm text-white outline-none focus:border-[var(--accent)]"
            >
              <option value="published">Publish — show on Watch Now</option>
              <option value="unpublished">
                Unpublish — hide from Watch Now
              </option>
            </select>
            <p className="mt-1.5 text-xs leading-5 text-[var(--muted)]">
              {isPublished
                ? "This item will appear on the videos page after you save (requires a safe https link)."
                : "This item stays hidden on the videos page until you publish it."}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border)] bg-[#101110] p-4">
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-xs font-medium uppercase tracking-wide text-[var(--muted)]">Image preview</p>
            <span className="rounded-full border border-[var(--border-strong)] px-2 py-1 text-[10px] font-medium text-[var(--muted)]">9:16 portrait</span>
          </div>
          <div className="relative mx-auto aspect-[9/16] w-full max-w-[250px] overflow-hidden rounded-xl border border-white/15 bg-[#242524] shadow-[0_18px_45px_rgba(0,0,0,.22)]">
            {previewUrl ? (
              <Image
                src={previewUrl}
                alt="Selected marketing image preview"
                fill
                unoptimized={Boolean(file)}
                sizes="250px"
                className="object-contain"
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center px-5 text-center">
                <p className="text-sm font-medium text-[var(--muted)]">No image selected</p>
                <p className="mt-2 text-xs leading-5 text-[var(--muted)]/70">Portrait images will appear here without cropping.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {saving && file ? (
        <div className="mt-5">
          <div className="mb-1.5 flex justify-between text-xs text-[var(--muted)]">
            <span>Upload progress</span>
            <span>{uploadProgress}%</span>
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-[var(--radius-control)] bg-[var(--surface-muted)]">
            <div
              className="h-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${uploadProgress}%` }}
            />
          </div>
        </div>
      ) : null}

      {message ? (
        <p
          className={`mt-5 rounded-[var(--radius-message)] border px-3 py-2 text-sm ${
            message.type === "success"
              ? "border-[var(--accent)]/30 bg-[var(--accent)]/8 text-[var(--accent)]"
              : "border-red-200 bg-red-50 text-red-800"
          }`}
        >
          {message.text}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={saving}
        className="mt-6 h-11 rounded-[var(--radius-control)] border border-[var(--lime)] bg-[var(--lime)] px-5 text-sm font-semibold text-[#151614] transition-opacity hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {saving
          ? editingItem
            ? "Saving..."
            : "Uploading & saving..."
          : editingItem
            ? isPublished
              ? "Save & publish"
              : "Save as unpublished"
            : isPublished
              ? "Add & publish"
              : "Add as unpublished"}
      </button>
    </form>
  );
}
