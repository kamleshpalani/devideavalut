import { Idea } from "@/types";

const STORAGE_KEY = "devidea_vault_ideas";

export const storageManager = {
  getIdeas: (): Idea[] => {
    if (typeof window === "undefined") return [];

    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error("Error loading ideas:", error);
      return [];
    }
  },

  saveIdeas: (ideas: Idea[]): void => {
    if (typeof window === "undefined") return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(ideas));
    } catch (error) {
      console.error("Error saving ideas:", error);
    }
  },

  addIdea: (idea: Idea): void => {
    const ideas = storageManager.getIdeas();
    ideas.push(idea);
    storageManager.saveIdeas(ideas);
  },

  updateIdea: (updatedIdea: Idea): void => {
    const ideas = storageManager.getIdeas();
    const index = ideas.findIndex((i) => i.id === updatedIdea.id);
    if (index !== -1) {
      ideas[index] = updatedIdea;
      storageManager.saveIdeas(ideas);
    }
  },

  deleteIdea: (id: string): void => {
    const ideas = storageManager.getIdeas();
    const filtered = ideas.filter((i) => i.id !== id);
    storageManager.saveIdeas(filtered);
  },

  calculateIdeaScore: (
    painLevel: number,
    solutionEffectiveness: number,
    marketPotential: number,
    easeToBuild: number
  ): number => {
    return painLevel + solutionEffectiveness + marketPotential + easeToBuild;
  },

  // Calculate ranking score (pain severity + solution effectiveness)
  calculateRankingScore: (
    painLevel: number,
    solutionEffectiveness: number
  ): number => {
    return painLevel * 0.6 + solutionEffectiveness * 0.4;
  },
};
