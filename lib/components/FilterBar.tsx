'use client';

import { useState } from 'react';

interface FilterBarProps {
  onSearch: (query: string) => void;
  onStatusFilter: (status: string) => void;
  statuses: string[];
}

export default function FilterBar({ onSearch, onStatusFilter, statuses }: FilterBarProps) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('All');

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setSearch(val);
    onSearch(val);
  };

  const handleStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    setStatus(val);
    onStatusFilter(val);
  };

  return (
    <div className="flex gap-4 mb-4 items-center">
      <input
        type="text"
        placeholder="Search incidents..."
        value={search}
        onChange={handleSearch}
        className="flex-1 px-3 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded focus:outline-none focus:border-blue-500 font-mono text-sm"
      />
      <select
        value={status}
        onChange={handleStatusChange}
        className="px-3 py-2 bg-gray-800 border border-gray-700 text-gray-100 rounded focus:outline-none focus:border-blue-500 font-mono text-sm"
      >
        <option value="All">All Statuses</option>
        {statuses.map(s => (
          <option key={s} value={s}>{s}</option>
        ))}
      </select>
    </div>
  );
}
