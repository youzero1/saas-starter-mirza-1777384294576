'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getListings } from '@/lib/api';
import { Listing } from '@/types';
import ListingCard from '@/components/ListingCard';
import SearchBar from '@/components/SearchBar';
import Navbar from '@/components/Navbar';
import { Briefcase, Plus, AlertCircle, Loader2 } from 'lucide-react';

export default function HomePage() {
  const [listings, setListings] = useState<Listing[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');

  const fetchListings = async (query?: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getListings(query);
      setListings(data);
    } catch (err) {
      setError('Failed to load listings. Please check your Supabase configuration.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const handleSearch = (query: string) => {
    setSearch(query);
    fetchListings(query);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero */}
      <div className="bg-gradient-to-br from-brand-700 to-brand-500 text-white">
        <div className="max-w-6xl mx-auto px-4 py-14 sm:py-20">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="w-8 h-8" />
            <span className="text-brand-200 font-medium text-sm uppercase tracking-widest">Public Job Board</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold mb-4 leading-tight">
            Find or Post <br className="hidden sm:block" />Your Next Opportunity
          </h1>
          <p className="text-brand-100 text-lg mb-8 max-w-xl">
            No account needed. Browse jobs, post openings, or hire talent — completely open and free.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <SearchBar onSearch={handleSearch} initialValue={search} />
            <Link
              href="/listings/new"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-white text-brand-700 font-semibold rounded-xl hover:bg-brand-50 transition-colors whitespace-nowrap"
            >
              <Plus className="w-5 h-5" />
              Post a Job
            </Link>
          </div>
        </div>
      </div>

      {/* Listings */}
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-gray-800">
            {search ? `Results for "${search}"` : 'All Job Listings'}
          </h2>
          {!loading && !error && (
            <span className="text-sm text-gray-500">{listings.length} listing{listings.length !== 1 ? 's' : ''}</span>
          )}
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-10 h-10 text-brand-500 animate-spin" />
            <p className="text-gray-500">Loading listings…</p>
          </div>
        )}

        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <AlertCircle className="w-12 h-12 text-red-400" />
            <p className="text-red-600 font-medium">{error}</p>
            <p className="text-gray-500 text-sm text-center max-w-md">
              Make sure your <code className="bg-gray-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_URL</code> and{' '}
              <code className="bg-gray-100 px-1 rounded">NEXT_PUBLIC_SUPABASE_ANON_KEY</code> environment variables are set,
              and that you have created the <code className="bg-gray-100 px-1 rounded">listings</code> table with the provided SQL.
            </p>
          </div>
        )}

        {!loading && !error && listings.length === 0 && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Briefcase className="w-12 h-12 text-gray-300" />
            <p className="text-gray-500 font-medium">No listings found.</p>
            {search && (
              <button
                onClick={() => handleSearch('')}
                className="text-brand-600 hover:underline text-sm"
              >
                Clear search
              </button>
            )}
            {!search && (
              <Link href="/listings/new" className="text-brand-600 hover:underline text-sm">
                Be the first to post a job!
              </Link>
            )}
          </div>
        )}

        {!loading && !error && listings.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing) => (
              <ListingCard key={listing.id} listing={listing} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
