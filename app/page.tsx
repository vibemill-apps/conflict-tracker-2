'use client';

import { useState, useMemo } from 'react';
import { incidents, statuses } from '@/lib/data';
import FilterBar from '@/lib/components/FilterBar';
import Table from '@/lib/components/Table';

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filtered = useMemo(() => {
    return incidents.filter(item => {
      const matchesSearch =
        item.incident.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.target.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'All' || item.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const lastUpdated = new Date().toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZoneName: 'short',
  });

  return (
    <div className="min-h-screen bg-gray-850 text-gray-100 p-6 font-mono">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-100 tracking-tight">
          Iran–US Conflict Tracker
        </h1>
        <div className="flex gap-6 mt-2 text-sm text-gray-400">
          <span>Total Incidents: <span className="text-gray-200 font-semibold">{incidents.length}</span></span>
          <span>Last Updated: <span className="text-gray-200 font-semibold">{lastUpdated}</span></span>
        </div>
      </div>

      {/* Search & Filter */}
      <FilterBar
        onSearch={setSearchQuery}
        onStatusFilter={setStatusFilter}
        statuses={statuses}
      />

      {/* Table */}
      <Table incidents={filtered} />

      {/* Footer note */}
      <div className="mt-6 text-xs text-gray-600 border-t border-gray-800 pt-4">
        Data sourced from AP, Reuters, France 24, PBS, ABC7, Al Jazeera. Some metrics are estimated.
      </div>
    </div>
  );
}
// idk
// fix later
