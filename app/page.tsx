"use client";

import React, { useState, useMemo } from "react";
import { useIdeas } from "@/hooks/useIdeas";
import { Idea, Filters } from "@/types";
import { storageManager } from "@/lib/storage";
import { authManager } from "@/lib/auth";
import AuthGate from "@/components/AuthGate";
import IdeaForm from "@/components/IdeaForm";
import IdeaCard from "@/components/IdeaCard";
import FilterBar from "@/components/FilterBar";
import IdeaEvolutionForm from "@/components/IdeaEvolutionForm";
import ActionMode from "@/components/ActionMode";

type SortOption = "recent" | "ranking" | "score" | "title";

export default function Home() {
  const { ideas, loading, addIdea, updateIdea, deleteIdea } = useIdeas();
  const [showForm, setShowForm] = useState(false);
  const [selectedIdea, setSelectedIdea] = useState<Idea | null>(null);
  const [activeTab, setActiveTab] = useState<
    "overview" | "evolution" | "action"
  >("overview");
  const [filters, setFilters] = useState<Filters>({});
  const [sortBy, setSortBy] = useState<SortOption>("ranking");

  // Filter and sort ideas
  const filteredIdeas = useMemo(() => {
    let result = [...ideas];

    // Apply filters
    if (filters.mainCategory) {
      result = result.filter((i) => i.mainCategory === filters.mainCategory);
    }
    if (filters.priority) {
      result = result.filter((i) => i.priority === filters.priority);
    }
    if (filters.status) {
      result = result.filter((i) => i.status === filters.status);
    }
    if (filters.timeToB) {
      result = result.filter((i) => i.timeToB === filters.timeToB);
    }
    if (filters.searchTerm) {
      const term = filters.searchTerm.toLowerCase();
      result = result.filter(
        (i) =>
          i.title.toLowerCase().includes(term) ||
          i.description.toLowerCase().includes(term) ||
          i.tags.some((tag) => tag.toLowerCase().includes(term))
      );
    }

    // Sort based on selected option
    switch (sortBy) {
      case "ranking":
        result.sort((a, b) => {
          const rankA = a.score
            ? storageManager.calculateRankingScore(
                a.score.painLevel,
                a.score.solutionEffectiveness
              )
            : 0;
          const rankB = b.score
            ? storageManager.calculateRankingScore(
                b.score.painLevel,
                b.score.solutionEffectiveness
              )
            : 0;
          return rankB - rankA; // Higher ranking first
        });
        break;
      case "score":
        result.sort((a, b) => {
          const scoreA = a.score
            ? storageManager.calculateIdeaScore(
                a.score.painLevel,
                a.score.solutionEffectiveness,
                a.score.marketPotential,
                a.score.easeToBuild
              )
            : 0;
          const scoreB = b.score
            ? storageManager.calculateIdeaScore(
                b.score.painLevel,
                b.score.solutionEffectiveness,
                b.score.marketPotential,
                b.score.easeToBuild
              )
            : 0;
          return scoreB - scoreA; // Higher score first
        });
        break;
      case "title":
        result.sort((a, b) => a.title.localeCompare(b.title));
        break;
      case "recent":
      default:
        result.sort(
          (a, b) =>
            new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()
        );
        break;
    }

    return result;
  }, [ideas, filters, sortBy]);

  const handleAddIdea = (idea: Idea) => {
    addIdea(idea);
    setShowForm(false);
    setSelectedIdea(idea);
  };

  const handleSelectIdea = (idea: Idea) => {
    setSelectedIdea(idea);
    setActiveTab("overview");
  };

  const handleCloseDetail = () => {
    setSelectedIdea(null);
    setActiveTab("overview");
  };

  const handleLogout = () => {
    if (confirm("Are you sure you want to logout?")) {
      authManager.logout();
      window.location.reload();
    }
  };

  const stats = {
    total: ideas.length,
    inProgress: ideas.filter((i) => i.status === "In Progress").length,
    built: ideas.filter((i) => i.status === "Built").length,
    highPriority: ideas.filter((i) => i.priority === "High").length,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    );
  }

  return (
    <AuthGate>
      <div className="min-h-screen p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <header className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-4xl font-bold text-gray-800 mb-2">
                  💡 DevIdea Vault
                </h1>
                <p className="text-gray-600">
                  Turn your development ideas into real projects
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-sm text-gray-600">
                  👤 {authManager.getUsername()}
                </div>
                <button
                  onClick={() => setShowForm(true)}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-lg"
                >
                  + New Idea
                </button>
                <button
                  onClick={handleLogout}
                  className="px-4 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
                  title="Logout"
                >
                  🚪 Logout
                </button>
              </div>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-2xl font-bold text-blue-600">
                  {stats.total}
                </div>
                <div className="text-sm text-gray-600">Total Ideas</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-2xl font-bold text-orange-600">
                  {stats.inProgress}
                </div>
                <div className="text-sm text-gray-600">In Progress</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-2xl font-bold text-green-600">
                  {stats.built}
                </div>
                <div className="text-sm text-gray-600">Built</div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow">
                <div className="text-2xl font-bold text-red-600">
                  {stats.highPriority}
                </div>
                <div className="text-sm text-gray-600">High Priority</div>
              </div>
            </div>
          </header>

          {/* New Idea Form Modal */}
          {showForm && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
              <IdeaForm
                onSubmit={handleAddIdea}
                onCancel={() => setShowForm(false)}
              />
            </div>
          )}

          {/* Idea Detail View */}
          {selectedIdea && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 overflow-y-auto">
              <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b p-6 z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h2 className="text-3xl font-bold text-gray-800">
                        {selectedIdea.title}
                      </h2>
                      <p className="text-gray-600 mt-2">
                        {selectedIdea.description}
                      </p>
                    </div>
                    <button
                      onClick={handleCloseDetail}
                      className="text-gray-400 hover:text-gray-600 text-2xl ml-4"
                    >
                      ×
                    </button>
                  </div>

                  {/* Tabs */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => setActiveTab("overview")}
                      className={`px-4 py-2 rounded-lg font-medium ${
                        activeTab === "overview"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      Overview
                    </button>
                    <button
                      onClick={() => setActiveTab("evolution")}
                      className={`px-4 py-2 rounded-lg font-medium ${
                        activeTab === "evolution"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      Evolution
                    </button>
                    <button
                      onClick={() => setActiveTab("action")}
                      className={`px-4 py-2 rounded-lg font-medium ${
                        activeTab === "action"
                          ? "bg-blue-600 text-white"
                          : "bg-gray-200 text-gray-700 hover:bg-gray-300"
                      }`}
                    >
                      Action Mode
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  {activeTab === "overview" && (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <span className="text-sm text-gray-600">
                            Main Category:
                          </span>
                          <span className="ml-2 font-medium">
                            {selectedIdea.mainCategory}
                          </span>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">
                            Sub Category:
                          </span>
                          <span className="ml-2 font-medium">
                            {selectedIdea.subCategory}
                          </span>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">
                            Priority:
                          </span>
                          <span className="ml-2 font-medium">
                            {selectedIdea.priority}
                          </span>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">Status:</span>
                          <span className="ml-2 font-medium">
                            {selectedIdea.status}
                          </span>
                        </div>
                        <div>
                          <span className="text-sm text-gray-600">
                            Time to Build:
                          </span>
                          <span className="ml-2 font-medium">
                            {selectedIdea.timeToB}
                          </span>
                        </div>
                      </div>

                      {selectedIdea.tags.length > 0 && (
                        <div>
                          <span className="text-sm text-gray-600 block mb-2">
                            Tags:
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {selectedIdea.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm"
                              >
                                #{tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="text-sm text-gray-500">
                        Created:{" "}
                        {new Date(selectedIdea.createdAt).toLocaleString()}
                      </div>
                      <div className="text-sm text-gray-500">
                        Updated:{" "}
                        {new Date(selectedIdea.updatedAt).toLocaleString()}
                      </div>
                    </div>
                  )}

                  {activeTab === "evolution" && (
                    <IdeaEvolutionForm
                      idea={selectedIdea}
                      onUpdate={updateIdea}
                    />
                  )}

                  {activeTab === "action" && (
                    <ActionMode idea={selectedIdea} onUpdate={updateIdea} />
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="mb-6 space-y-4">
            <FilterBar filters={filters} onFilterChange={setFilters} />

            {/* Sort Options */}
            <div className="bg-white p-4 rounded-lg shadow-md flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-gray-700">
                  Sort by:
                </span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                >
                  <option value="ranking">🏆 Ranking (Pain + Solution)</option>
                  <option value="score">📊 Total Score</option>
                  <option value="recent">🕒 Most Recent</option>
                  <option value="title">🔤 Title (A-Z)</option>
                </select>
              </div>
              <div className="text-sm text-gray-600">
                {filteredIdeas.length}{" "}
                {filteredIdeas.length === 1 ? "idea" : "ideas"} found
              </div>
            </div>
          </div>

          {/* Ideas Grid */}
          <div>
            {filteredIdeas.length === 0 ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">💡</div>
                <h2 className="text-2xl font-bold text-gray-700 mb-2">
                  No ideas yet!
                </h2>
                <p className="text-gray-600 mb-6">
                  {ideas.length === 0
                    ? "Start by capturing your first idea"
                    : "Try adjusting your filters"}
                </p>
                {ideas.length === 0 && (
                  <button
                    onClick={() => setShowForm(true)}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                  >
                    + Create Your First Idea
                  </button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredIdeas.map((idea) => (
                  <IdeaCard
                    key={idea.id}
                    idea={idea}
                    onClick={() => handleSelectIdea(idea)}
                    onDelete={() => deleteIdea(idea.id)}
                  />
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <footer className="mt-16 text-center text-gray-600 text-sm">
            <p>DevIdea Vault - Built to help developers ship their ideas 🚀</p>
            <p className="mt-2 text-xs">🔒 Your ideas are private and secure</p>
          </footer>
        </div>
      </div>
    </AuthGate>
  );
}
