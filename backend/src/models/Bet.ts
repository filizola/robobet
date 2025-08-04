export interface Bet {
  id: string;
  title: string;
  description: string;
  amount: number;
  odds: number;
  status: 'pending' | 'won' | 'lost';
  createdAt: Date;
  updatedAt: Date;
}

// In-memory storage for now (replace with database later)
export let bets: Bet[] = [];