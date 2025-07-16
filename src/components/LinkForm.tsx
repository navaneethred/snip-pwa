import React, { useState, useEffect, useRef } from 'react';
import { FormData, Category } from '../types';
import { useApiSubmit } from '../hooks/useApiSubmit';
import { ChevronDown, X } from 'lucide-react';

const categories: Category[] = [
  { id: "dress", name: "Dress" },
  { id: "comedy", name: "Comedy" },
  { id: "gaming", name: "Gaming" },
  { id: "food", name: "Food" },
  { id: "dance", name: "Dance" },
  { id: "acting", name: "Acting" },
  { id: "music", name: "Music" },
  { id: "beauty", name: "Beauty" },
  { id: "animals", name: "Animals" },
  { id: "sports", name: "Sports" },
  { id: "nature", name: "Nature" },
  { id: "house", name: "House" },
  { id: "motivational", name: "Motivational" },
  { id: "hot", name: "Hot" },
  { id: "others", name: "Others" },
];

const LinkForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    url: '',
    categories: [],
    rotate: false,
  });
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isButtonPressed, setIsButtonPressed] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const { submit, isLoading, response, error, reset } = useApiSubmit();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLinkChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, url: e.target.value });
  };

  const handleRotateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, rotate: e.target.checked });
  };

  const handleCategorySelect = (categoryId: string) => {
    if (!formData.categories.includes(categoryId)) {
      setFormData(prev => ({
        ...prev,
        categories: [...prev.categories, categoryId]
      }));
    }
  };

  const handleCategoryRemove = (categoryId: string) => {
    setFormData(prev => ({
      ...prev,
      categories: prev.categories.filter(id => id !== categoryId)
    }));
  };

  const handleSubmit = async () => {
    if (!formData.url || formData.categories.length === 0) {
      return;
    }

    setIsButtonPressed(true);
    await submit(formData);

    setTimeout(() => {
      setIsButtonPressed(false);
    }, 200);
  };

  useEffect(() => {
    if (response?.success) {
      setIsSuccess(true);
      setFormData({ url: '', categories: [], rotate: false });

      setTimeout(() => {
        setIsSuccess(false);
        reset();
      }, 2000);
    }
  }, [response, reset]);

  const selectedCategories = formData.categories.map(id =>
    categories.find(cat => cat.id === id)
  ).filter(Boolean) as Category[];

  return (
    <div className="px-6 pb-6">
      <div className="flex flex-col gap-4 w-full">
        <div className="relative">
          <input
            type="url"
            value={formData.url}
            onChange={handleLinkChange}
            placeholder="Link"
            className="w-full bg-neutral-800/80 backdrop-blur-sm text-white py-5 px-6 rounded-full text-lg placeholder-neutral-500 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-300"
          />
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="w-full bg-neutral-800/80 backdrop-blur-sm text-white py-3 px-4 rounded-full text-lg flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-blue-600 transition-all duration-300 min-h-[60px] flex-wrap"
          >
            {selectedCategories.length > 0 ? (
              <div className="flex flex-wrap gap-2 flex-1">
                {selectedCategories.map((category) => (
                  <div
                    key={category.id}
                    className="bg-blue-600/20 text-white px-3 py-1 rounded-full flex items-center gap-2"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCategoryRemove(category.id);
                    }}
                  >
                    <span>{category.name}</span>
                    <X size={14} className="cursor-pointer hover:text-blue-300 transition-colors" />
                  </div>
                ))}
              </div>
            ) : (
              <span className="text-neutral-500">Select categories</span>
            )}
            <ChevronDown
              size={20}
              className={`text-neutral-400 transition-transform duration-300 ml-auto ${isDropdownOpen ? 'rotate-180' : ''}`}
            />
          </button>

          {isDropdownOpen && (
            <div className="absolute left-0 right-0 mt-2 bg-neutral-800 rounded-xl overflow-hidden z-10 shadow-lg transform origin-top transition-all duration-300 animate-dropdown max-h-64 overflow-y-auto hide-scrollbar">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => handleCategorySelect(category.id)}
                  className={`w-full text-left py-3 px-6 text-white hover:bg-neutral-700 transition-colors duration-150 ${formData.categories.includes(category.id) ? 'bg-blue-600/20' : ''
                    }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-3 cursor-pointer group">
            <div className="relative">
              <input
                type="checkbox"
                checked={formData.rotate}
                onChange={handleRotateChange}
                className="sr-only"
              />
              <div className={`
                w-6 h-6 rounded-lg border-2 transition-all duration-300 flex items-center justify-center
                ${formData.rotate
                  ? 'bg-blue-600 border-blue-600 shadow-lg shadow-blue-600/25'
                  : 'bg-neutral-800/80 border-neutral-600 group-hover:border-neutral-500'
                }
              `}>
                {formData.rotate && (
                  <svg
                    className="w-4 h-4 text-white"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={3}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                )}
              </div>
            </div>
            <span className="text-white text-lg group-hover:text-blue-300 transition-colors duration-300">
              Rotate
            </span>
          </label>
        </div>

        <button
          onClick={handleSubmit}
          disabled={isLoading || !formData.url || formData.categories.length === 0}
          className={`
            mt-4 py-5 px-10 rounded-full text-xl font-semibold transition-all duration-300
            ${isButtonPressed ? 'transform scale-95' : ''}
            ${isSuccess ? 'bg-green-500 text-white' : 'bg-blue-600 text-white'}
            ${(!formData.url || formData.categories.length === 0) ? 'opacity-70' : 'opacity-100'}
            focus:outline-none focus:ring-2 focus:ring-blue-700
          `}
        >
          {isLoading ? (
            <span className="flex items-center justify-center">
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Processing...
            </span>
          ) : isSuccess ? (
            'Submitted!'
          ) : (
            'Snip'
          )}
        </button>

        {error && (
          <div className="mt-2 text-red-400 text-sm px-4">
            {error}
          </div>
        )}
      </div>
    </div>
  );
};

export default LinkForm;