export interface Property {
  id: number;
  name: string;
  cover_photo_url: string | null;
  photos_urls: string[];
  photos_count: number;
  price?: number;
  address?: string;
  city?: string;
  state?: string;
  zip_code?: string;
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
  description?: string;
  property_type?: string;
}