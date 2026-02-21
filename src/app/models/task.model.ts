export interface Task {
  ID?: number;
  TITULO: string;
  DESCRIPCION?: string | null;
  ESTADO?: string | null;
}

export interface ApiResponse<T = unknown> {
  ok: boolean;
  msg: string;
  data?: T;
}
