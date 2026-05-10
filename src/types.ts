export interface Trip {
  id: string;
  name: string;
  description: string;
  startDate: Date;
  endDate: Date;
  coverImage?: string;
  destinations: Destination[];
  budget: Budget;
}

export interface Destination {
  id: string;
  name: string;
  country: string;
  imageUrl: string;
  activities: Activity[];
}

export interface Activity {
  id: string;
  title: string;
  duration: string;
  cost: number;
  rating: number;
  category: 'Adventure' | 'Food' | 'Culture' | 'Nature' | 'Nightlife';
  imageUrl: string;
}

export interface Budget {
  total: number;
  spent: number;
  categories: {
    name: string;
    amount: number;
    color: string;
  }[];
}

export interface PackingItem {
  id: string;
  text: string;
  checked: boolean;
  category: string;
}
