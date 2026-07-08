'use client';

import { useState, useMemo } from 'react';
import { Incident } from '@/lib/data';
import { formatDate } from '@/lib/utils';

interface TableProps {
  incidents: Incident[];
}

type SortKey = keyof Incident;
type SortDir = 'asc' | 'desc';

const columns: { key: SortKey; label: string }[] = [
  { key: 'incident', label: 'Incident' },
  { key: 'status', label: 'Status' },
  { key: 'location', label: 'Location' },
  { key: 'target', label: 'Target' },
  { key: 'assets', label: 'Assets' },
  { key: 'casualties', label: 'Casualties' },
  { key: 'date', label: 'Date' },
  { key: 'source', label: 'Source' },
];

export default function Table({ incidents }: TableProps) {
  const [sortKey, setSortKey] = useState<SortKey>('date');
  const [sortDir, setSortDir] = useState<SortDir>('desc');

  const handleSort = (key: SortKey) => {
    if (key === sortKey) {
      setSortDir(prev => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  const sorted = useMemo(() => {
    return [...incidents].sort((a, b) => {
      const aVal = a[sortKey];
      const bVal = b[sortKey];
      if (aVal < bVal) return sortDir === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
  }, [incidents, sortKey, sortDir]);

  const statusBadge = (status: string) => {
    const colors: Record<string, string> = {
      Active: 'bg-red-600 text-red-100',
      Resolved: 'bg-green-600 text-green-100',
      Escalating: 'bg-yellow-600 text-yellow-100',
      'De-escalating': 'bg-blue-600 text-blue-100',
      Ongoing: 'bg-gray-600 text-gray-100',
    };
    return (
      <span className={`px-2 py-0.5 rounded text-xs font-mono ${colors[status] || 'bg-gray-600 text-gray-100'}`}>
        {status}
      </span>
    );
  };

  const sortIndicator = (key: SortKey) => {
    if (key !== sortKey) return null;
    return <span className="ml-1">{sortDir === 'asc' ? '▲' : '▼'}</span>;
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm font-mono border-collapse">
        <thead>
          <tr className="border-b border-gray-700 bg-gray-900">
            {columns.map(col => (
              <th
                key={col.key}
                onClick={() => handleSort(col.key)}
                className="px-3 py-2 text-left text-gray-300 cursor-pointer hover:text-white select-none whitespace-nowrap"
              >
                {col.label}
                {sortIndicator(col.key)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((incident, idx) => (
            <tr
              key={incident.id}
              className={`border-b border-gray-800 hover:bg-gray-800 transition-colors ${idx % 2 === 0 ? 'bg-gray-900/50' : 'bg-gray-900/20'}`}
            >
              <td className="px-3 py-2 text-gray-100">{incident.incident}</td>
              <td className="px-3 py-2">{statusBadge(incident.status)}</td>
              <td className="px-3 py-2 text-gray-300">{incident.location}</td>
              <td className="px-3 py-2 text-gray-300">{incident.target}</td>
              <td className="px-3 py-2 text-gray-300">{incident.assets}</td>
              <td className="px-3 py-2 text-gray-300">{incident.casualties}</td>
              <td className="px-3 py-2 text-gray-400 whitespace-nowrap">{formatDate(incident.date)}</td>
              <td className="px-3 py-2 text-gray-400">{incident.source}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
