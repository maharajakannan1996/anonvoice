export type Category =
  | "All"
  | "Professors"
  | "Dining"
  | "Housing"
  | "Events"
  | "Admin"
  | "Other";

export interface Reply {
  id: string;
  text: string;
  alias: string;
  timestamp: Date;
}

export interface Post {
  id: string;
  text: string;
  category: Exclude<Category, "All">;
  alias: string;
  timestamp: Date;
  fireCount: number;
  sameCount: number;
  replies: Reply[];
  userFired: boolean;
  userSamed: boolean;
}
