"use client";

import React, { useState } from "react";
import {
  Idea,
  MainCategory,
  AppSubCategory,
  WebsiteSubCategory,
  Priority,
  Status,
  TimeToBuild,
} from "@/types";

interface IdeaFormProps {
  onSubmit: (idea: Idea) => void;
  onCancel: () => void;
}

const mainCategories: MainCategory[] = ["App Ideas", "Website Ideas"];
const appSubCategories: AppSubCategory[] = [
  "Mobile",
  "Desktop",
  "Cross-Platform",
  "AI/ML App",
  "Tool/Utility",
];
const websiteSubCategories: WebsiteSubCategory[] = [
  "SaaS",
  "Portfolio",
  "Blog/Content",
  "E-commerce",
  "Landing Page",
  "Web Tool",
];
const priorities: Priority[] = ["Low", "Medium", "High"];
const statuses: Status[] = ["New", "Thinking", "In Progress", "Built"];
const timeToBuild: TimeToBuild[] = ["Small", "Medium", "Large"];

export default function IdeaForm({ onSubmit, onCancel }: IdeaFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [mainCategory, setMainCategory] = useState<MainCategory>("App Ideas");
  const [subCategory, setSubCategory] = useState<
    AppSubCategory | WebsiteSubCategory
  >("Mobile");
  const [priority, setPriority] = useState<Priority>("Medium");
  const [status, setStatus] = useState<Status>("New");
  const [timeToB, setTimeToB] = useState<TimeToBuild>("Medium");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState<string[]>([]);

  const getSubCategories = (): (AppSubCategory | WebsiteSubCategory)[] => {
    return mainCategory === "App Ideas"
      ? appSubCategories
      : websiteSubCategories;
  };

  const handleMainCategoryChange = (newMainCategory: MainCategory) => {
    setMainCategory(newMainCategory);
    // Reset subcategory to first option of new category
    setSubCategory(
      newMainCategory === "App Ideas"
        ? appSubCategories[0]
        : websiteSubCategories[0]
    );
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput("");
    }
  };

  const handleRemoveTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim() || !description.trim()) {
      alert("Please fill in title and description");
      return;
    }

    const newIdea: Idea = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      mainCategory,
      subCategory,
      priority,
      status,
      tags,
      timeToB,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    onSubmit(newIdea);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-lg shadow-lg p-6 max-w-2xl w-full"
    >
      <h2 className="text-2xl font-bold mb-6 text-gray-800">
        💡 Capture New Idea
      </h2>

      {/* Title */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Title *
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="My awesome idea..."
          autoFocus
        />
      </div>

      {/* Description */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description *
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          rows={3}
          placeholder="What's this idea about?"
        />
      </div>

      {/* Main Category & Sub Category */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Main Category
          </label>
          <select
            value={mainCategory}
            onChange={(e) =>
              handleMainCategoryChange(e.target.value as MainCategory)
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {mainCategories.map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sub Category
          </label>
          <select
            value={subCategory}
            onChange={(e) =>
              setSubCategory(
                e.target.value as AppSubCategory | WebsiteSubCategory
              )
            }
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {getSubCategories().map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Priority & Status */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Priority
          </label>
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value as Priority)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {priorities.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Status
          </label>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as Status)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {statuses.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Time to Build */}
      <div className="mb-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Time to Build
          </label>
          <select
            value={timeToB}
            onChange={(e) => setTimeToB(e.target.value as TimeToBuild)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
          >
            {timeToBuild.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Tags */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tags
        </label>
        <div className="flex gap-2 mb-2">
          <input
            type="text"
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyPress={(e) =>
              e.key === "Enter" && (e.preventDefault(), handleAddTag())
            }
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Add tag (e.g., react, ai, side-project)"
          />
          <button
            type="button"
            onClick={handleAddTag}
            className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
          >
            Add
          </button>
        </div>
        {tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm flex items-center gap-2"
              >
                {tag}
                <button
                  type="button"
                  onClick={() => handleRemoveTag(tag)}
                  className="text-blue-700 hover:text-blue-900"
                >
                  ×
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          type="submit"
          className="flex-1 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
        >
          Save Idea
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
