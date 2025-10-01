export interface Todo {
  id: number;
  title: string;
  description: string;
  status: 'pendiente' | 'en progreso' | 'completado' | 'cancelado';
  createdAt: Date;
  startDate: Date;
  endDate: Date;
}
