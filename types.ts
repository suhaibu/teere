
export enum Role {
  ADMIN = 'ADMIN',
  LIBRARIAN = 'LIBRARIAN',
  RESEARCHER = 'RESEARCHER',
  READER = 'READER'
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  summary: string;
  content: string;
  tags: string[];
  coverUrl: string;
  dateAdded: string;
}

export interface ResearchProject {
  id: string;
  name: string;
  description: string;
  references: string[]; // Book IDs
  notes: ResearchNote[];
  status: 'active' | 'completed' | 'archived';
  createdAt: string;
}

export interface ResearchNote {
  id: string;
  content: string;
  timestamp: string;
  sourceId?: string; // Reference to a book
}

export interface ChatMessage {
  role: 'user' | 'model';
  content: string;
  citations?: string[];
}
