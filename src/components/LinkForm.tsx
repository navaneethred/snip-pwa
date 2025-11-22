import React, { useState, useEffect, useRef } from 'react';
import { FormData, Category } from '../types';
import { useApiSubmit } from '../hooks/useApiSubmit';

const categories: Category[] = [
  { id: 'dress', name: 'Dress' },
  { id: 'comedy', name: 'Comedy' },
  { id: 'gaming', name: 'Gaming' },
  { id: 'food', name: 'Food' },
  { id: 'dance', name: 'Dance' },
  { id: 'acting', name: 'Acting' },
  { id: 'music', name: 'Music' },
  { id: 'beauty', name: 'Beauty' },
  { id: 'animals', name: 'Animals' },
  { id: 'sports', name: 'Sports' },
  { id: 'nature', name: 'Nature' },
  { id: 'house', name: 'House' },
  { id: 'motivational', name: 'Motivational' },
  { id: 'hot', name: 'Hot' },
  { id: 'others', name: 'Others' },
];

const LinkForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({ url: '', categories: [], rotate: false });
  const [isSuccess, setIsSuccess] = useState(false);
  const [lastSubmittedUrl, setLastSubmittedUrl] = useState<string | null>(null);
  const { submit, isLoading, response, error, reset } = useApiSubmit();
  const inputRef = useRef<HTMLInputElement>(null);

  const handleCategoryToggle = (categoryId: string) => {
    setFormData(prev => {
      const exists = prev.categories.includes(categoryId);
      return {
        ...prev,
        categories: exists ? prev.categories.filter(id => id !== categoryId) : [...prev.categories, categoryId]
      };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.url || formData.categories.length === 0) return;
    setLastSubmittedUrl(formData.url);
    await submit(formData);
  };

  useEffect(() => {
    if (response?.success) {
      setIsSuccess(true);
      // Only clear if user has not already started typing a new URL
      setFormData(prev => {
        // If URL was changed after submit (does not match lastSubmittedUrl), don't wipe it
        if (lastSubmittedUrl && prev.url && prev.url !== lastSubmittedUrl) {
          return prev; // preserve in-progress new URL
        }
        return { url: '', categories: [], rotate: false };
      });
      inputRef.current?.focus();
      const timeout = setTimeout(() => {
        setIsSuccess(false);
        reset();
        setLastSubmittedUrl(null);
      }, 2000);
      return () => clearTimeout(timeout);
    }
  }, [response, reset, lastSubmittedUrl]);

  return (
    <form onSubmit={handleSubmit} className="px-2 sm:px-4 pb-6" aria-describedby="form-help">
      <div className="flex flex-col gap-6 w-full">
        <div>
          <label htmlFor="link" className="block text-sm font-medium text-neutral-300 mb-2">
            Link URL *
          </label>
          <input
            ref={inputRef}
            id="link"
            type="url"
            autoComplete="off"
            required
            value={formData.url}
            onChange={e => setFormData({ ...formData, url: e.target.value })}
            placeholder="https://example.com/article"
            className="w-full bg-neutral-800/80 backdrop-blur-sm text-white py-4 px-5 rounded-lg text-base placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-600 transition"
          />
        </div>

        <fieldset>
          <legend className="block text-sm font-medium text-neutral-300 mb-2">Categories *</legend>
          <p id="categories-help" className="sr-only">Select one or more categories related to the link.</p>
          <div className="flex flex-wrap gap-2" aria-describedby="categories-help">
            {categories.map(cat => {
              const selected = formData.categories.includes(cat.id);
              return (
                <label
                  key={cat.id}
                  className={`cursor-pointer select-none px-3 py-2 rounded-full text-sm font-medium border transition
                    ${selected ? 'bg-blue-600 text-white border-blue-600' : 'bg-neutral-800/70 text-neutral-200 border-neutral-600 hover:border-neutral-400'}`}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={selected}
                    onChange={() => handleCategoryToggle(cat.id)}
                  />
                  {cat.name}
                </label>
              );
            })}
          </div>
          <div className="mt-2 text-xs text-neutral-500">Choose at least one category.</div>
        </fieldset>

        <div>
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={formData.rotate}
              onChange={e => setFormData({ ...formData, rotate: e.target.checked })}
              className="sr-only"
            />
            <span
              className={`w-6 h-6 rounded-md border flex items-center justify-center transition ${
                formData.rotate ? 'bg-blue-600 border-blue-600' : 'bg-neutral-800/80 border-neutral-600'
              }`}
              aria-hidden="true"
            >
              {formData.rotate && (
                <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              )}
            </span>
            <span className="text-sm text-neutral-200">Rotate (mark if orientation should rotate)</span>
          </label>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="submit"
            disabled={isLoading || !formData.url || formData.categories.length === 0}
            className={`py-4 px-8 rounded-lg text-base font-semibold transition focus:outline-none focus:ring-2 focus:ring-blue-600 flex items-center justify-center
              ${isSuccess ? 'bg-green-600 text-white' : 'bg-blue-600 text-white'}
              ${isLoading || !formData.url || formData.categories.length === 0 ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-500'}`}
            aria-disabled={isLoading || !formData.url || formData.categories.length === 0}
          >
            {isLoading ? (
              <span className="flex items-center">
                <svg className="animate-spin h-5 w-5 text-white mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing…
              </span>
            ) : isSuccess ? (
              'Submitted!'
            ) : (
              'Submit Link'
            )}
          </button>
          <div className="min-h-[24px]" aria-live="polite" aria-atomic="true">
            {error && !isSuccess && (
              <p className="text-red-400 text-sm" role="alert">{error}</p>
            )}
            {isSuccess && (
              <p className="text-green-400 text-sm">Link submitted successfully.</p>
            )}
          </div>
        </div>
        <p id="form-help" className="sr-only">Provide a valid URL, choose categories, optionally mark rotate, then submit.</p>
      </div>
    </form>
  );
};

export default LinkForm;