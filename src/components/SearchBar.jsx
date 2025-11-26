import React, { useState, useEffect, useRef, forwardRef } from 'react';

const SearchBar = forwardRef(({ onSearchInput, onSearchSubmit, loading }, ref) => {
  const [query, setQuery] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);

  // Combine refs
  useEffect(() => {
    if (ref) {
      if (typeof ref === 'function') {
        ref(inputRef.current);
      } else {
        ref.current = inputRef.current;
      }
    }
  }, [ref]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchInput(query);
    }, 300);

    return () => clearTimeout(timer);
  }, [query, onSearchInput]);

  const handleFocus = (e) => {
    e.stopPropagation();
    setIsFocused(true);
  };

  const handleBlur = (e) => {
    e.stopPropagation();
    setTimeout(() => {
      setIsFocused(false);
    }, 200);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onSearchSubmit(query);
    setIsFocused(false);
  };

  const handleSuggestionClick = (suggestion) => {
    setQuery(suggestion);
    onSearchSubmit(suggestion);
    setIsFocused(false);
  };

  const clearSearch = (e) => {
    e.stopPropagation();
    setQuery('');
    onSearchInput('');
  };

  return (
    <div className="relative mb-8" onClick={(e) => e.stopPropagation()}>
      <form onSubmit={handleSubmit}>
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={handleFocus}
            onBlur={handleBlur}
            placeholder="Cari ayat atau terjemahan..."
            className="w-full px-6 py-4 text-lg bg-white dark:bg-gray-800 border-2 border-gray-200 dark:border-gray-700 rounded-2xl focus:border-blue-500 dark:focus:border-blue-400 focus:ring-4 focus:ring-blue-200 dark:focus:ring-blue-800 transition-all duration-200 shadow-lg pr-12"
            onClick={(e) => e.stopPropagation()}
          />
          
          <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex items-center space-x-2">
            {query && (
              <button
                type="button"
                onClick={clearSearch}
                className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
            
            <button
              type="submit"
              disabled={loading}
              className="p-1 text-gray-400 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
            >
              {loading ? (
                <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              ) : (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </form>
      
      {/* Search suggestions */}
      {isFocused && (
        <div 
          className="absolute top-full left-0 right-0 bg-white dark:bg-gray-800 rounded-2xl mt-2 shadow-xl border border-gray-200 dark:border-gray-700 p-4 z-50"
          onClick={(e) => e.stopPropagation()}
        >
          {query ? (
            <div className="text-center text-gray-500 dark:text-gray-400 py-2">
              {loading ? 'Mencari...' : `Tekan Enter untuk mencari: "${query}"`}
            </div>
          ) : (
            <div className="text-sm text-gray-500 dark:text-gray-400">
              <p className="font-semibold mb-2">Contoh pencarian:</p>
              <div className="flex flex-wrap gap-2">
                {['allah', 'sabar', 'iman', 'rezeki', 'sholat', 'puasa'].map((keyword) => (
                  <button
                    key={keyword}
                    type="button"
                    onClick={() => handleSuggestionClick(keyword)}
                    className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm hover:bg-blue-200 dark:hover:bg-blue-800 transition-colors"
                  >
                    {keyword}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
});

SearchBar.displayName = 'SearchBar';

export default SearchBar;