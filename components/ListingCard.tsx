import Link from 'next/link';
import Image from 'next/image';
import { Listing } from '@/types';
import { DollarSign, ArrowRight } from 'lucide-react';

interface ListingCardProps {
  listing: Listing;
}

export default function ListingCard({ listing }: ListingCardProps) {
  return (
    <Link href={`/listings/${listing.id}`}>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-brand-200 transition-all duration-200 overflow-hidden group cursor-pointer h-full flex flex-col">
        <div className="relative w-full h-44 bg-gray-100 flex-shrink-0">
          {listing.image_url ? (
            <Image
              src={listing.image_url}
              alt={listing.title}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-brand-100 to-brand-200 flex items-center justify-center">
              <span className="text-brand-400 text-4xl font-bold">{listing.title.charAt(0).toUpperCase()}</span>
            </div>
          )}
        </div>
        <div className="p-5 flex flex-col flex-1">
          <h3 className="text-gray-900 font-semibold text-base mb-2 group-hover:text-brand-700 transition-colors line-clamp-2">
            {listing.title}
          </h3>
          <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-1">
            {listing.description}
          </p>
          <div className="flex items-center justify-between">
            {listing.price ? (
              <span className="flex items-center gap-1 text-green-600 font-semibold text-sm bg-green-50 px-3 py-1 rounded-full">
                <DollarSign className="w-3.5 h-3.5" />
                {listing.price}
              </span>
            ) : (
              <span className="text-gray-400 text-sm">No salary listed</span>
            )}
            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-brand-500 group-hover:translate-x-1 transition-all" />
          </div>
        </div>
      </div>
    </Link>
  );
}
