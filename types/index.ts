export type Category = "Web" | "Mobile" | "AI" | "SaaS" | "Tool" | "Experiment";
export type Priority = "Low" | "Medium" | "High";
export type Status = "New" | "Thinking" | "In Progress" | "Built";
export type TimeToBuild = "Small" | "Medium" | "Large";

export interface IdeaScore {
  painLevel: number; // 1-5
  marketPotential: number; // 1-5
  easeToBuild: number; // 1-5
}

export interface IdeaEvolution {
  problemStatement?: string;
  targetUsers?: string;
  techStack?: string[];
  mvpScope?: string;
  monetizationIdea?: string;
  risks?: string;
}

export interface ActionPlan {
  isActive: boolean;
  lockedMvpScope?: string;
  tasks: Task[];
  roadmap?: string;
  notes?: string;
}

export interface Task {
  id: string;
  text: string;
  completed: boolean;
}

export interface Idea {
  id: string;
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  status: Status;
  tags: string[];
  timeToB: TimeToBuild;
  score?: IdeaScore;
  evolution?: IdeaEvolution;
  actionPlan?: ActionPlan;
  createdAt: string;
  updatedAt: string;
}

export interface Filters {
  category?: Category;
  priority?: Priority;
  status?: Status;
  timeToB?: TimeToBuild;
  searchTerm?: string;
  tags?: string[];
}
