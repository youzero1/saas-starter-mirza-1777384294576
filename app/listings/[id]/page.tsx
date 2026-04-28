'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import Navbar from '@/components/Navbar';
import { getListing, deleteListing } from '@/lib/api';
import { Listing } from '@/types';
import { ArrowLeft, Edit, Trash2, Loader2, AlertCircle, DollarSign, Calendar } from 'lucide-react';
import DeleteModal from '@/components/DeleteModal';

export default function ListingDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const [listing, setListing] = useState<Listing | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [deleting, setDeleting] = useState(false);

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

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteListing(params.id);
      router.push('/');
    } catch (err) {
      setDeleting(false);
      setShowDeleteModal(false);
      setError('Failed to delete listing.');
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

  const formattedDate = new Date(listing.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-3xl mx-auto px-4 py-10">
        <Link href="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-6 transition-colors">
          <ArrowLeft className="w-4 h-4" />
          Back to listings
        </Link>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {listing.image_url && (
            <div className="relative w-full h-64 sm:h-80 bg-gray-100">
              <Image
                src={listing.image_url}
                alt={listing.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          )}
          {!listing.image_url && (
            <div className="w-full h-40 bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center">
              <span className="text-brand-400 text-5xl font-bold">{listing.title.charAt(0).toUpperCase()}</span>
            </div>
          )}

          <div className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-6">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{listing.title}</h1>
              <div className="flex gap-3 flex-shrink-0">
                <Link
                  href={`/listings/${listing.id}/edit`}
                  className="flex items-center gap-2 px-4 py-2 bg-brand-600 text-white rounded-xl hover:bg-brand-700 transition-colors text-sm font-medium"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </Link>
                <button
                  onClick={() => setShowDeleteModal(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 transition-colors text-sm font-medium border border-red-200"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mb-6">
              {listing.price && (
                <div className="flex items-center gap-2 bg-green-50 text-green-700 px-4 py-2 rounded-xl">
                  <DollarSign className="w-4 h-4" />
                  <span className="font-semibold">{listing.price}</span>
                </div>
              )}
              <div className="flex items-center gap-2 text-gray-400 text-sm">
                <Calendar className="w-4 h-4" />
                <span>Posted {formattedDate}</span>
              </div>
            </div>

            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{listing.description}</p>
            </div>
          </div>
        </div>
      </div>

      {showDeleteModal && (
        <DeleteModal
          title={listing.title}
          onConfirm={handleDelete}
          onCancel={() => setShowDeleteModal(false)}
          deleting={deleting}
        />
      )}
    </div>
  );
}
