import { getRedirectUrlError } from "@/lib/safe-url";

export function validateMarketingItemInput(input: {
  title: string;
  redirect_url: string;
  image_url?: string;
  requireImage?: boolean;
}): string | null {
  const title = input.title.trim();
  const redirectUrl = input.redirect_url.trim();

  if (!title) {
    return "Title is required.";
  }

  if (title.length > 120) {
    return "Title must be 120 characters or fewer.";
  }

  const redirectError = getRedirectUrlError(redirectUrl);
  if (redirectError) {
    return redirectError;
  }

  if (input.requireImage && !input.image_url?.trim()) {
    return "An image is required.";
  }

  return null;
}
