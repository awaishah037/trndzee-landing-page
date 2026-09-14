export type MarketingItem = {
  id: string;
  title: string;
  image_url: string;
  redirect_url: string;
  /** When false, item is hidden from the public gallery. */
  is_published?: boolean;
  created_at: string;
  updated_at: string;
};

export type MarketingItemInput = {
  title: string;
  image_url: string;
  redirect_url: string;
  is_published?: boolean;
};

export type VercelProjectDomain = {
  name: string;
  verified: boolean;
  status: "verified" | "pending";
};
