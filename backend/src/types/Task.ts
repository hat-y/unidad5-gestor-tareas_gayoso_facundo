export interface Task {
  id?: number;
  titulo: string;
  descripcion: string;
  estado: 'pendiente' | 'completada';
  created_at?: Date;
  updated_at?: Date;
}

export interface CreateTaskDTO {
  titulo: string;
  descripcion: string;
  estado?: 'pendiente' | 'completada';
}

export interface UpdateTaskDTO {
  titulo?: string;
  descripcion?: string;
  estado?: 'pendiente' | 'completada';
}