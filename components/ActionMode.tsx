"use client";

import React, { useState } from "react";
import { Idea, ActionPlan, Task } from "@/types";

interface ActionModeProps {
  idea: Idea;
  onUpdate: (updatedIdea: Idea) => void;
}

export default function ActionMode({ idea, onUpdate }: ActionModeProps) {
  const [actionPlan, setActionPlan] = useState<ActionPlan>(
    idea.actionPlan || {
      isActive: false,
      tasks: [],
    }
  );
  const [newTaskText, setNewTaskText] = useState("");
  const [roadmap, setRoadmap] = useState(actionPlan.roadmap || "");
  const [notes, setNotes] = useState(actionPlan.notes || "");

  const handleStartIdea = () => {
    const mvpScope = idea.evolution?.mvpScope || "Define your MVP scope first";

    const updatedPlan: ActionPlan = {
      isActive: true,
      lockedMvpScope: mvpScope,
      tasks: [],
      roadmap: "",
      notes: "",
    };

    setActionPlan(updatedPlan);

    const updatedIdea = {
      ...idea,
      status: "In Progress" as const,
      actionPlan: updatedPlan,
      updatedAt: new Date().toISOString(),
    };

    onUpdate(updatedIdea);
  };

  const handleAddTask = () => {
    if (!newTaskText.trim()) return;

    const newTask: Task = {
      id: Date.now().toString(),
      text: newTaskText.trim(),
      completed: false,
    };

    const updatedPlan = {
      ...actionPlan,
      tasks: [...actionPlan.tasks, newTask],
    };

    setActionPlan(updatedPlan);
    setNewTaskText("");

    onUpdate({
      ...idea,
      actionPlan: updatedPlan,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleToggleTask = (taskId: string) => {
    const updatedTasks = actionPlan.tasks.map((task) =>
      task.id === taskId ? { ...task, completed: !task.completed } : task
    );

    const updatedPlan = {
      ...actionPlan,
      tasks: updatedTasks,
    };

    setActionPlan(updatedPlan);

    onUpdate({
      ...idea,
      actionPlan: updatedPlan,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleDeleteTask = (taskId: string) => {
    const updatedPlan = {
      ...actionPlan,
      tasks: actionPlan.tasks.filter((task) => task.id !== taskId),
    };

    setActionPlan(updatedPlan);

    onUpdate({
      ...idea,
      actionPlan: updatedPlan,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleSaveRoadmapAndNotes = () => {
    const updatedPlan = {
      ...actionPlan,
      roadmap,
      notes,
    };

    setActionPlan(updatedPlan);

    onUpdate({
      ...idea,
      actionPlan: updatedPlan,
      updatedAt: new Date().toISOString(),
    });
  };

  if (!actionPlan.isActive) {
    return (
      <div className="text-center py-12">
        <h3 className="text-2xl font-bold text-gray-800 mb-4">
          🚀 Ready to Start?
        </h3>
        <p className="text-gray-600 mb-6">
          Turn your idea into action. This will lock your MVP scope and create a
          task checklist.
        </p>
        <button
          onClick={handleStartIdea}
          className="px-8 py-4 bg-gradient-to-r from-green-500 to-blue-600 text-white rounded-lg hover:from-green-600 hover:to-blue-700 font-bold text-lg shadow-lg"
        >
          Start This Idea
        </button>
      </div>
    );
  }

  const completedTasks = actionPlan.tasks.filter((t) => t.completed).length;
  const totalTasks = actionPlan.tasks.length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-green-50 to-blue-50 p-6 rounded-lg border-2 border-green-300">
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          🔒 Locked MVP Scope
        </h3>
        <p className="text-gray-700 whitespace-pre-wrap">
          {actionPlan.lockedMvpScope}
        </p>
      </div>

      {/* Progress Bar */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm font-medium text-gray-700">Progress</span>
          <span className="text-sm font-medium text-gray-700">
            {completedTasks}/{totalTasks} tasks
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-4">
          <div
            className="bg-gradient-to-r from-green-500 to-blue-600 h-4 rounded-full transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Task Checklist */}
      <div className="bg-white p-6 rounded-lg border">
        <h4 className="text-lg font-bold text-gray-800 mb-4">
          ✅ Task Checklist
        </h4>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTaskText}
            onChange={(e) => setNewTaskText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleAddTask()}
            className="flex-1 px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
            placeholder="Add a new task..."
          />
          <button
            onClick={handleAddTask}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Add
          </button>
        </div>

        <div className="space-y-2">
          {actionPlan.tasks.length === 0 ? (
            <p className="text-gray-500 text-center py-4">
              No tasks yet. Add your first task above!
            </p>
          ) : (
            actionPlan.tasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center gap-3 p-3 border rounded-lg hover:bg-gray-50"
              >
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggleTask(task.id)}
                  className="w-5 h-5 text-blue-600"
                />
                <span
                  className={`flex-1 ${
                    task.completed
                      ? "line-through text-gray-500"
                      : "text-gray-800"
                  }`}
                >
                  {task.text}
                </span>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="text-red-600 hover:text-red-800 px-2"
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Roadmap */}
      <div className="bg-white p-6 rounded-lg border">
        <h4 className="text-lg font-bold text-gray-800 mb-4">
          🗺️ Simple Roadmap
        </h4>
        <textarea
          value={roadmap}
          onChange={(e) => setRoadmap(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
          rows={4}
          placeholder="Outline your development roadmap..."
        />
      </div>

      {/* Notes */}
      <div className="bg-white p-6 rounded-lg border">
        <h4 className="text-lg font-bold text-gray-800 mb-4">📝 Notes</h4>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="w-full px-4 py-2 border rounded-lg"
          rows={4}
          placeholder="Add notes, learnings, or blockers..."
        />
      </div>

      <button
        onClick={handleSaveRoadmapAndNotes}
        className="w-full px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium"
      >
        Save Roadmap & Notes
      </button>
    </div>
  );
}
