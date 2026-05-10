export interface CreateProgress {
  date: Date;
  value: number;
  isCompleted: boolean;
  habitId: string;
}

export interface UpdateProgress {
  date?: Date;
  value?: number;
  isCompleted?: boolean;
}

export interface GetProgressParams {
  habitId?: string;
  date?: Date;
  isCompleted?: boolean;
}
