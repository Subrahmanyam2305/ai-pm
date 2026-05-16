export interface Ticket {
  id: string;
  title: string;
  description: string;
  type: "feature" | "bug" | "improvement" | "chore" | "spike";
  priority: "critical" | "high" | "medium" | "low";
  status: "backlog" | "ready" | "in_progress" | "review" | "done";
  assignee?: string;
  labels: string[];
  storyPoints?: number;
  agentPrompt?: string;
  sources: { type: string; title: string; url?: string; relevance: number }[];
  reasoning: string;
  assignmentReasoning?: string;
  createdAt: string;
}

export interface Sprint {
  id: string;
  name: string;
  goal: string;
  tickets: string[];
  startDate: string;
  endDate: string;
  generatedAt: string;
}

export interface Contributor {
  login: string;
  name?: string;
  avatar?: string;
  expertise: string[];
  recentActivity: string[];
  commitCount: number;
  prCount?: number;
  areas?: Record<string, number>;
}

export interface BoardState {
  sprints: Sprint[];
  tickets: Ticket[];
  contributors: Contributor[];
}
