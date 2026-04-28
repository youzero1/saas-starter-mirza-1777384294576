'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import ListingForm from '@/components/ListingForm';
import { getListing, updateListing } from '@/lib/api';
import { Listing, ListingFormData } from '@/types';
import { ArrowLeft, Loader2, AlertCircle } from 'lucide-react';

export default function EditListingPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  useEffect(() => {
    const fetchListing = async () => {
      try {
        const data = await getListing(params.id);
        setListing(data);
      } catch (err) {
        setError('Listing not found or failed to load.');
      } finally {
        setLoading(false);
      }
    };
    fetchListing();
  }, [params.id]);

  const handleSubmit = async (data: ListingFormData) => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await updateListing(params.id, data);
      router.push(`/listings/${params.id}`);
    } catch (err) {
      setSubmitError('Failed to update listing. Please try again.');
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex items-center justify-center py-32">
          <Loader2 className="w-10 h-10 text-brand-500 animate-spin" />
        </div>
      </div>
    );
  }

  if (error || !listing) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navbar />
        <div className="flex flex-col items-center justify-center py-32 gap-4">
          <AlertCircle className="w-12 h-12 text-red-400" />
          <p className="text-red-600 font-medium">{error || 'Listing not found.'}</p>
          <Link href="/" className="text-brand-600 hover:underline text-sm">Back to listings</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <Link
          href={`/listings/${params.id}`}
          className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to listing
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Edit Listing</h1>
        <p className="text-gray-500 mb-8">Update the details below to modify your listing.</p>
        {submitError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
            {submitError}
          </div>
        )}
        <ListingForm
          onSubmit={handleSubmit}
          submitting={submitting}
          initialData={{
            title: listing.title,
            description: listing.description,
            price: listing.price || '',
            image_url: listing.image_url || '',
          }}
          isEdit
        />
      </div>
    </div>
  );
}
