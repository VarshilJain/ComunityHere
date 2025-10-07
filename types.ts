
export interface Event {
  id: number;
  title: string;
  type: 'Competition' | 'Workshop' | 'Seminar';
  date: string;
  time: string;
  description: string;
  location: string;
  registered: number;
  capacity: number;
  organizer: string;
  tags: string[];
}

export interface Committee {
  id: number;
  name: string;
  fullName: string;
  description: string;
  status: 'Active' | 'Closed';
  closes: string;
  positions: number;
  applied: number;
  location: string;
  applications: number;
  color: string;
  logo: string;
}

export interface PollOption {
  id: number;
  text: string;
  votes: number;
}

export interface Poll {
  id: number;
  title: string;
  event: string;
  organizer: string;
  totalVotes: number;
  status: 'Active' | 'Closed';
  options: PollOption[];
}

export interface LeaderboardUser {
    id: number;
    name: string;
    initials: string;
    department: string;
    score: number;
    events: number;
    rank: number;
    isChampion?: boolean;
    color: string;
}
