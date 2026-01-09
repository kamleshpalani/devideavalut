"use client";

import React, { useState } from "react";
import { Idea, IdeaScore, IdeaEvolution } from "@/types";

interface IdeaEvolutionFormProps {
  idea: Idea;
  onUpdate: (updatedIdea: Idea) => void;
}

export default function IdeaEvolutionForm({
  idea,
  onUpdate,
}: IdeaEvolutionFormProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [evolution, setEvolution] = useState<IdeaEvolution>(
    idea.evolution || {}
  );
  const [score, setScore] = useState<IdeaScore>(
    idea.score || {
      painLevel: 3,
      solutionEffectiveness: 3,
      marketPotential: 3,
      easeToBuild: 3,
    }
  );
  const [techStackInput, setTechStackInput] = useState("");

  const toggleSection = (section: string) => {
    setExpanded(expanded === section ? null : section);
  };

  const handleSaveEvolution = () => {
    const updatedIdea = {
      ...idea,
      evolution,
      score,
      updatedAt: new Date().toISOString(),
    };
    onUpdate(updatedIdea);
  };

  const handleAddTech = () => {
    if (techStackInput.trim()) {
      setEvolution({
        ...evolution,
        techStack: [...(evolution.techStack || []), techStackInput.trim()],
      });
      setTechStackInput("");
    }
  };

  const handleRemoveTech = (tech: string) => {
    setEvolution({
      ...evolution,
      techStack: evolution.techStack?.filter((t) => t !== tech),
    });
  };

  const totalScore =
    score.painLevel +
    score.solutionEffectiveness +
    score.marketPotential +
    score.easeToBuild;

  const rankingScore = (
    score.painLevel * 0.6 +
    score.solutionEffectiveness * 0.4
  ).toFixed(1);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-semibold text-gray-800">
          🌱 Idea Evolution
        </h3>
        <button
          onClick={handleSaveEvolution}
          className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm"
        >
          Save Changes
        </button>
      </div>

      {/* Decision Helper Score */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-lg border border-blue-200">
        <h4 className="font-semibold text-gray-800 mb-3">
          📊 Decision Helper & Ranking
        </h4>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Pain Level (1-5): {score.painLevel}
              <span className="text-xs text-gray-500 ml-2">
                (How severe is the user pain?)
              </span>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={score.painLevel}
              onChange={(e) =>
                setScore({ ...score, painLevel: parseInt(e.target.value) })
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Solution Effectiveness (1-5): {score.solutionEffectiveness}
              <span className="text-xs text-gray-500 ml-2">
                (How well does it solve the problem?)
              </span>
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={score.solutionEffectiveness}
              onChange={(e) =>
                setScore({
                  ...score,
                  solutionEffectiveness: parseInt(e.target.value),
                })
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Market Potential (1-5): {score.marketPotential}
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={score.marketPotential}
              onChange={(e) =>
                setScore({
                  ...score,
                  marketPotential: parseInt(e.target.value),
                })
              }
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Ease to Build (1-5): {score.easeToBuild}
            </label>
            <input
              type="range"
              min="1"
              max="5"
              value={score.easeToBuild}
              onChange={(e) =>
                setScore({ ...score, easeToBuild: parseInt(e.target.value) })
              }
              className="w-full"
            />
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3">
          <div className="p-3 bg-white rounded-lg border-2 border-blue-400">
            <p className="text-center text-lg font-bold text-blue-600">
              Total Score: {totalScore}/20
            </p>
          </div>
          <div className="p-3 bg-gradient-to-r from-orange-50 to-red-50 rounded-lg border-2 border-orange-400">
            <p className="text-center text-lg font-bold text-orange-600">
              Ranking: {rankingScore}/5.0
            </p>
            <p className="text-center text-xs text-gray-600 mt-1">
              (60% Pain + 40% Solution)
            </p>
          </div>
        </div>
      </div>

      {/* Evolution Sections */}
      <div className="space-y-2">
        {/* Problem Statement */}
        <div className="border rounded-lg">
          <button
            onClick={() => toggleSection("problem")}
            className="w-full px-4 py-3 text-left font-medium text-gray-800 hover:bg-gray-50 flex items-center justify-between"
          >
            <span>🎯 Problem Statement</span>
            <span>{expanded === "problem" ? "▼" : "▶"}</span>
          </button>
          {expanded === "problem" && (
            <div className="px-4 pb-4">
              <textarea
                value={evolution.problemStatement || ""}
                onChange={(e) =>
                  setEvolution({
                    ...evolution,
                    problemStatement: e.target.value,
                  })
                }
                className="w-full px-4 py-2 border rounded-lg mt-2"
                rows={3}
                placeholder="What problem does this solve?"
              />
            </div>
          )}
        </div>

        {/* Target Users */}
        <div className="border rounded-lg">
          <button
            onClick={() => toggleSection("users")}
            className="w-full px-4 py-3 text-left font-medium text-gray-800 hover:bg-gray-50 flex items-center justify-between"
          >
            <span>👥 Target Users</span>
            <span>{expanded === "users" ? "▼" : "▶"}</span>
          </button>
          {expanded === "users" && (
            <div className="px-4 pb-4">
              <textarea
                value={evolution.targetUsers || ""}
                onChange={(e) =>
                  setEvolution({ ...evolution, targetUsers: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mt-2"
                rows={3}
                placeholder="Who will use this?"
              />
            </div>
          )}
        </div>

        {/* Tech Stack */}
        <div className="border rounded-lg">
          <button
            onClick={() => toggleSection("tech")}
            className="w-full px-4 py-3 text-left font-medium text-gray-800 hover:bg-gray-50 flex items-center justify-between"
          >
            <span>⚙️ Tech Stack</span>
            <span>{expanded === "tech" ? "▼" : "▶"}</span>
          </button>
          {expanded === "tech" && (
            <div className="px-4 pb-4">
              <div className="flex gap-2 mt-2">
                <input
                  type="text"
                  value={techStackInput}
                  onChange={(e) => setTechStackInput(e.target.value)}
                  onKeyPress={(e) =>
                    e.key === "Enter" && (e.preventDefault(), handleAddTech())
                  }
                  className="flex-1 px-4 py-2 border rounded-lg"
                  placeholder="Add technology (e.g., React, Node.js)"
                />
                <button
                  onClick={handleAddTech}
                  className="px-4 py-2 bg-gray-200 rounded-lg hover:bg-gray-300"
                >
                  Add
                </button>
              </div>
              {evolution.techStack && evolution.techStack.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {evolution.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm flex items-center gap-2"
                    >
                      {tech}
                      <button
                        onClick={() => handleRemoveTech(tech)}
                        className="text-purple-700 hover:text-purple-900"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* MVP Scope */}
        <div className="border rounded-lg">
          <button
            onClick={() => toggleSection("mvp")}
            className="w-full px-4 py-3 text-left font-medium text-gray-800 hover:bg-gray-50 flex items-center justify-between"
          >
            <span>🎨 MVP Scope</span>
            <span>{expanded === "mvp" ? "▼" : "▶"}</span>
          </button>
          {expanded === "mvp" && (
            <div className="px-4 pb-4">
              <textarea
                value={evolution.mvpScope || ""}
                onChange={(e) =>
                  setEvolution({ ...evolution, mvpScope: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mt-2"
                rows={4}
                placeholder="What's the minimum viable product?"
              />
            </div>
          )}
        </div>

        {/* Monetization */}
        <div className="border rounded-lg">
          <button
            onClick={() => toggleSection("monetization")}
            className="w-full px-4 py-3 text-left font-medium text-gray-800 hover:bg-gray-50 flex items-center justify-between"
          >
            <span>💰 Monetization Idea</span>
            <span>{expanded === "monetization" ? "▼" : "▶"}</span>
          </button>
          {expanded === "monetization" && (
            <div className="px-4 pb-4">
              <textarea
                value={evolution.monetizationIdea || ""}
                onChange={(e) =>
                  setEvolution({
                    ...evolution,
                    monetizationIdea: e.target.value,
                  })
                }
                className="w-full px-4 py-2 border rounded-lg mt-2"
                rows={3}
                placeholder="How could this make money?"
              />
            </div>
          )}
        </div>

        {/* Risks */}
        <div className="border rounded-lg">
          <button
            onClick={() => toggleSection("risks")}
            className="w-full px-4 py-3 text-left font-medium text-gray-800 hover:bg-gray-50 flex items-center justify-between"
          >
            <span>⚠️ Risks</span>
            <span>{expanded === "risks" ? "▼" : "▶"}</span>
          </button>
          {expanded === "risks" && (
            <div className="px-4 pb-4">
              <textarea
                value={evolution.risks || ""}
                onChange={(e) =>
                  setEvolution({ ...evolution, risks: e.target.value })
                }
                className="w-full px-4 py-2 border rounded-lg mt-2"
                rows={3}
                placeholder="What could go wrong?"
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
