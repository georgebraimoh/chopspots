import React, { useState } from 'react';
import { Button } from './Button';

export const SearchBar = ({ onSearch, className = '' }) => {
  const [query, setQuery] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(query);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`flex flex-col sm:flex-row items-stretch gap-[15px] w-full max-w-[580px] ${className}`}
    >
      <div className="relative flex-grow h-[60px]">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Who’s Your Favourite Food Vendor?"
          className="w-full h-full border border-orange bg-transparent rounded-[4px] px-[24px] pr-[12px] font-commissioner text-[18px] text-primaryGreen placeholder-[#C7C9D1] focus:outline-none focus:ring-2 focus:ring-orange focus:border-transparent transition-all duration-300"
        />
      </div>
      <Button
        type="submit"
        variant="orange"
        className="w-full sm:w-[160px] h-[60px] flex items-center justify-center gap-2 flex-shrink-0"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-[18px] h-[18px]"
        >
          <circle cx="11" cy="11" r="8"></circle>
          <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
        <span className="font-commissioner font-medium text-[18px]">Find vendor</span>
      </Button>
    </form>
  );
};
export default SearchBar;
