export interface Listing {
  id: string;
  title: string;
  description: string;
  image_url: string | null;
  price: string | null;
  created_at: string;
  updated_at: string;
}

export interface ListingFormData {
  title: string;
  description: string;
  price: string;
  image_url: string;
}
