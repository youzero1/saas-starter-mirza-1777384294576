import { Listing, ListingFormData } from '@/types';

const BASE = '/api/listings';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Unknown error' }));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export async function getListings(query?: string): Promise<Listing[]> {
  const url = query ? `${BASE}?q=${encodeURIComponent(query)}` : BASE;
  return request<Listing[]>(url);
}

export async function getListing(id: string): Promise<Listing> {
  return request<Listing>(`${BASE}/${id}`);
}

export async function createListing(data: ListingFormData): Promise<Listing> {
  return request<Listing>(BASE, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateListing(id: string, data: ListingFormData): Promise<Listing> {
  return request<Listing>(`${BASE}/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteListing(id: string): Promise<void> {
  return request<void>(`${BASE}/${id}`, { method: 'DELETE' });
}
