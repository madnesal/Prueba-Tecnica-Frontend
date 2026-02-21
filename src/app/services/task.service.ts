import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of } from 'rxjs';
import { Task, ApiResponse } from '../models/task.model';
import { apiConfig } from '../core/api.config';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private baseUrl = `${apiConfig.baseUrl}/task`;
  private headers = new HttpHeaders({
    'Content-Type': 'application/json',
    ...(apiConfig.apiKey ? { 'x-api-key': apiConfig.apiKey } : {})
  });

  constructor(private http: HttpClient) {}

  getTasks(): Observable<ApiResponse<Task[]>> {
    return this.http.get<ApiResponse<Task[]>>(`${this.baseUrl}/getTasks`, { headers: this.headers }).pipe(
      catchError(err => of({ ok: false, msg: err?.error?.msg || err?.message || 'Error al obtener tareas', data: [] }))
    );
  }

  createTask(task: Partial<Task>): Observable<ApiResponse<Task>> {
    return this.http.post<ApiResponse<Task>>(`${this.baseUrl}/createTask`, task, { headers: this.headers }).pipe(
      catchError(err => of({ ok: false, msg: err?.error?.msg || err?.message || 'Error al crear tarea' }))
    );
  }

  updateTask(task: Task): Observable<ApiResponse<Task>> {
    return this.http.put<ApiResponse<Task>>(`${this.baseUrl}/updateTask`, task, { headers: this.headers }).pipe(
      catchError(err => of({ ok: false, msg: err?.error?.msg || err?.message || 'Error al actualizar tarea' }))
    );
  }

  deleteTask(id: number): Observable<ApiResponse<Task>> {
    return this.http.delete<ApiResponse<Task>>(`${this.baseUrl}/deleteTask`, {
      headers: this.headers,
      body: { ID: id }
    }).pipe(
      catchError(err => of({ ok: false, msg: err?.error?.msg || err?.message || 'Error al eliminar tarea' }))
    );
  }
}
