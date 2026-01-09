"use client";

import React from "react";
import { Category, Priority, Status, TimeToBuild, Filters } from "@/types";

interface FilterBarProps {
  filters: Filters;
  onFilterChange: (filters: Filters) => void;
}

const categories: Category[] = [
  "Web",
  "Mobile",
  "AI",
  "SaaS",
  "Tool",
  "Experiment",
];
const priorities: Priority[] = ["Low", "Medium", "High"];
const statuses: Status[] = ["New", "Thinking", "In Progress", "Built"];
const timeToBuild: TimeToBuild[] = ["Small", "Medium", "Large"];

export default function FilterBar({ filters, onFilterChange }: FilterBarProps) {
  return (
    <div className="bg-white p-4 rounded-lg shadow-md space-y-4">
      <div className="flex items-center gap-4 flex-wrap">
        {/* Search */}
        <input
          type="text"
          value={filters.searchTerm || ""}
          onChange={(e) =>
            onFilterChange({ ...filters, searchTerm: e.target.value })
          }
          className="flex-1 min-w-[200px] px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
          placeholder="🔍 Search ideas..."
        />

        {/* Category */}
        <select
          value={filters.category || ""}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              category: (e.target.value as Category) || undefined,
            })
          }
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* Priority */}
        <select
          value={filters.priority || ""}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              priority: (e.target.value as Priority) || undefined,
            })
          }
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Priorities</option>
          {priorities.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>

        {/* Status */}
        <select
          value={filters.status || ""}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              status: (e.target.value as Status) || undefined,
            })
          }
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Statuses</option>
          {statuses.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>

        {/* Time to Build */}
        <select
          value={filters.timeToB || ""}
          onChange={(e) =>
            onFilterChange({
              ...filters,
              timeToB: (e.target.value as TimeToBuild) || undefined,
            })
          }
          className="px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
        >
          <option value="">All Sizes</option>
          {timeToBuild.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>

        {/* Clear Filters */}
        <button
          onClick={() => onFilterChange({})}
          className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
        >
          Clear All
        </button>
      </div>
    </div>
  );
}
