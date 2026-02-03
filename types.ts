
export interface ProposalData {
  id: string;
  question: string;
  createdAt: number;
}

export interface LinkStatus {
  clickCount: number;
  isExpired: boolean;
}

export type ViewType = 'LANDING' | 'CREATOR' | 'RECIPIENT';

export interface User {
  email: string;
  isLoggedIn: boolean;
}
