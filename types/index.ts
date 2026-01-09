export type MainCategory = "App Ideas" | "Website Ideas";
export type AppSubCategory =
  | "Mobile"
  | "Desktop"
  | "Cross-Platform"
  | "AI/ML App"
  | "Tool/Utility";
export type WebsiteSubCategory =
  | "SaaS"
  | "Portfolio"
  | "Blog/Content"
  | "E-commerce"
  | "Landing Page"
  | "Web Tool";
export type Priority = "Low" | "Medium" | "High";
export type Status = "New" | "Thinking" | "In Progress" | "Built";
export type TimeToBuild = "Small" | "Medium" | "Large";

export interface IdeaScore {
  painLevel: number; // 1-5 (severity of user pain point)
  solutionEffectiveness: number; // 1-5 (how well it solves the problem)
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
  mainCategory: MainCategory;
  subCategory: AppSubCategory | WebsiteSubCategory;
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
  mainCategory?: MainCategory;
  subCategory?: AppSubCategory | WebsiteSubCategory;
  priority?: Priority;
  status?: Status;
  timeToB?: TimeToBuild;
  searchTerm?: string;
  tags?: string[];
}
