"use client";

import React from "react";
import { Idea } from "@/types";
import { storageManager } from "@/lib/storage";

interface IdeaCardProps {
  idea: Idea;
  onClick: () => void;
  onDelete: () => void;
}

const priorityColors = {
  Low: "bg-green-100 text-green-800",
  Medium: "bg-yellow-100 text-yellow-800",
  High: "bg-red-100 text-red-800",
};

const statusColors = {
  New: "bg-blue-100 text-blue-800",
  Thinking: "bg-purple-100 text-purple-800",
  "In Progress": "bg-orange-100 text-orange-800",
  Built: "bg-green-100 text-green-800",
};

export default function IdeaCard({ idea, onClick, onDelete }: IdeaCardProps) {
  const score = idea.score
    ? storageManager.calculateIdeaScore(
        idea.score.painLevel,
        idea.score.solutionEffectiveness,
        idea.score.marketPotential,
        idea.score.easeToBuild
      )
    : null;

  const rankingScore = idea.score
    ? storageManager
        .calculateRankingScore(
          idea.score.painLevel,
          idea.score.solutionEffectiveness
        )
        .toFixed(1)
    : null;

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm(`Delete "${idea.title}"?`)) {
      onDelete();
    }
  };

  return (
    <div
      onClick={onClick}
      className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow cursor-pointer border-l-4 border-blue-500"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-bold text-gray-800 flex-1">{idea.title}</h3>
        <button
          onClick={handleDelete}
          className="text-gray-400 hover:text-red-600 ml-2"
        >
          🗑️
        </button>
      </div>

      <p className="text-gray-600 mb-4 line-clamp-2">{idea.description}</p>

      <div className="flex flex-wrap gap-2 mb-4">
        <span className="px-3 py-1 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 rounded-full text-sm font-medium">
          {idea.mainCategory}
        </span>
        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
          {idea.subCategory}
        </span>
        <span
          className={`px-3 py-1 rounded-full text-sm ${
            priorityColors[idea.priority]
          }`}
        >
          {idea.priority}
        </span>
        <span
          className={`px-3 py-1 rounded-full text-sm ${
            statusColors[idea.status]
          }`}
        >
          {idea.status}
        </span>
        <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
          {idea.timeToB}
        </span>
      </div>

      {idea.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {idea.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-gray-200 text-gray-700 rounded text-xs"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between text-sm text-gray-500 flex-wrap gap-2">
        <span>{new Date(idea.createdAt).toLocaleDateString()}</span>
        <div className="flex gap-2">
          {rankingScore !== null && (
            <span className="px-3 py-1 bg-gradient-to-r from-orange-100 to-red-100 text-orange-700 rounded-full font-semibold">
              Rank: {rankingScore}/5.0
            </span>
          )}
          {score !== null && (
            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full font-semibold">
              Score: {score}/20
            </span>
          )}
        </div>
      </div>

      {idea.actionPlan?.isActive && (
        <div className="mt-4 pt-4 border-t">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-green-600 font-medium">
              🚀 In Action Mode
            </span>
            <span className="text-gray-600">
              {idea.actionPlan.tasks.filter((t) => t.completed).length}/
              {idea.actionPlan.tasks.length} tasks
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
