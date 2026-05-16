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
  sources: TicketSource[];
  reasoning: string;
  assignmentReasoning?: string;
  createdAt: string;
  sprintId?: string;
}

export interface TicketSource {
  type: "issue" | "pr" | "commit" | "doc" | "discussion";
  url?: string;
  title: string;
  relevance: number;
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

export interface IngestedPage {
  slug: string;
  type: "issue" | "pr" | "commit" | "contributor" | "doc" | "decision";
  title: string;
  body: string;
  metadata: Record<string, unknown>;
  createdAt: string;
}

export interface TimelineEvent {
  date: string;
  type: string;
  title: string;
  description: string;
  relatedTickets?: string[];
  relatedPages?: string[];
}

export interface BoardState {
  sprints: Sprint[];
  tickets: Ticket[];
  contributors: Contributor[];
  timeline: TimelineEvent[];
}

export interface GenerateSprintOptions {
  maxTickets?: number;
  focusAreas?: string[];
  excludeLabels?: string[];
  includeAgentPrompts?: boolean;
}
