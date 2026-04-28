'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '@/components/Navbar';
import ListingForm from '@/components/ListingForm';
import { createListing } from '@/lib/api';
import { ListingFormData } from '@/types';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

export default function NewListingPage() {
  const router = useRouter();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: ListingFormData) => {
    setSubmitting(true);
    setError(null);
    try {
      const listing = await createListing(data);
      router.push(`/listings/${listing.id}`);
    } catch (err) {
      setError('Failed to create listing. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to listings
        </Link>
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Post a New Job</h1>
        <p className="text-gray-500 mb-8">Fill in the details below to publish your job listing.</p>
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
            {error}
          </div>
        )}
        <ListingForm onSubmit={handleSubmit} submitting={submitting} />
      </div>
    </div>
  );
}
