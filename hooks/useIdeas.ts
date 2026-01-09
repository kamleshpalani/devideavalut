import { useState, useEffect } from "react";
import { Idea } from "@/types";
import { storageManager } from "@/lib/storage";

export function useIdeas() {
  const [ideas, setIdeas] = useState<Idea[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadedIdeas = storageManager.getIdeas();
    setIdeas(loadedIdeas);
    setLoading(false);
  }, []);

  const addIdea = (idea: Idea) => {
    storageManager.addIdea(idea);
    setIdeas((prev) => [...prev, idea]);
  };

  const updateIdea = (updatedIdea: Idea) => {
    storageManager.updateIdea(updatedIdea);
    setIdeas((prev) =>
      prev.map((i) => (i.id === updatedIdea.id ? updatedIdea : i))
    );
  };

  const deleteIdea = (id: string) => {
    storageManager.deleteIdea(id);
    setIdeas((prev) => prev.filter((i) => i.id !== id));
  };

  return { ideas, loading, addIdea, updateIdea, deleteIdea };
}
