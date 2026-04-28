'use client';

import { useState } from 'react';
import { ListingFormData } from '@/types';
import { Loader2, ImageIcon } from 'lucide-react';

interface ListingFormProps {
  onSubmit: (data: ListingFormData) => void;
  submitting: boolean;
  initialData?: ListingFormData;
  isEdit?: boolean;
}

export default function ListingForm({ onSubmit, submitting, initialData, isEdit = false }: ListingFormProps) {
  const [form, setForm] = useState<ListingFormData>({
    title: initialData?.title || '',
    description: initialData?.description || '',
    price: initialData?.price || '',
    image_url: initialData?.image_url || '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ListingFormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ListingFormData, string>> = {};
    if (!form.title.trim()) newErrors.title = 'Title is required.';
    if (form.title.trim().length > 120) newErrors.title = 'Title must be under 120 characters.';
    if (!form.description.trim()) newErrors.description = 'Description is required.';
    if (form.image_url && !/^https?:\/\/.+/.test(form.image_url)) {
      newErrors.image_url = 'Please enter a valid URL starting with http:// or https://';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof ListingFormData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(form);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 sm:p-8 space-y-6">
      {/* Title */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Job Title <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          value={form.title}
          onChange={handleChange('title')}
          placeholder="e.g. Senior Software Engineer"
          className={`w-full px-4 py-3 rounded-xl border ${
            errors.title ? 'border-red-300 bg-red-50' : 'border-gray-200'
          } focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition text-gray-900 placeholder-gray-400`}
        />
        {errors.title && <p className="mt-1.5 text-sm text-red-500">{errors.title}</p>}
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Description <span className="text-red-500">*</span>
        </label>
        <textarea
          value={form.description}
          onChange={handleChange('description')}
          placeholder="Describe the role, responsibilities, requirements…"
          rows={6}
          className={`w-full px-4 py-3 rounded-xl border ${
            errors.description ? 'border-red-300 bg-red-50' : 'border-gray-200'
          } focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition text-gray-900 placeholder-gray-400 resize-vertical`}
        />
        {errors.description && <p className="mt-1.5 text-sm text-red-500">{errors.description}</p>}
      </div>

      {/* Price */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Salary / Rate <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <div className="relative">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 font-medium">$</span>
          <input
            type="text"
            value={form.price}
            onChange={handleChange('price')}
            placeholder="e.g. 120,000/yr or 80/hr"
            className="w-full pl-8 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition text-gray-900 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Image URL */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1.5">
          Image URL <span className="text-gray-400 font-normal">(optional)</span>
        </label>
        <div className="relative">
          <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={form.image_url}
            onChange={handleChange('image_url')}
            placeholder="https://example.com/image.jpg"
            className={`w-full pl-10 pr-4 py-3 rounded-xl border ${
              errors.image_url ? 'border-red-300 bg-red-50' : 'border-gray-200'
            } focus:outline-none focus:ring-2 focus:ring-brand-400 focus:border-transparent transition text-gray-900 placeholder-gray-400`}
          />
        </div>
        {errors.image_url && <p className="mt-1.5 text-sm text-red-500">{errors.image_url}</p>}
        {form.image_url && !errors.image_url && (
          <p className="mt-1.5 text-xs text-gray-400">Image preview will appear on the listing page.</p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-brand-600 text-white font-semibold rounded-xl hover:bg-brand-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
      >
        {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
        {isEdit ? 'Save Changes' : 'Publish Listing'}
      </button>
    </form>
  );
}
