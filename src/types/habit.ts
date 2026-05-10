export interface CreateHabit {
  title: string;
  icon: string;
  color: string;
  dailyGoal: number;
  unit: string;
  frequency: 'everyday' | 'custom';
  days: string[];
  userId: string;
}

export interface UpdateHabit {
  title?: string;
  icon?: string;
  color?: string;
  dailyGoal?: number;
  unit?: string;
  frequency?: 'everyday' | 'custom';
  days?: string[];
}

export interface GetHabitParams {
  page?: number;
  perPage?: number;
  title?: string;
  frequency?: 'everyday' | 'custom';
  userId?: string;
}
