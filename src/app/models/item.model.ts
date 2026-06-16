export interface DataItem {
  id?: string;
  name: string;
  description: string;
  status: string;
  createdAt: number;
  updatedAt: number;
}

export const STATUS_OPTIONS = ['Active', 'Inactive', 'Pending', 'Completed'];
