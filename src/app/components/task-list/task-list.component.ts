import { Component, OnInit, DestroyRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';
import { inject } from '@angular/core';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './task-list.component.html',
  styleUrl: './task-list.component.css'
})
export class TaskListComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  tasks: Task[] = [];
  loading = false;
  error = '';
  deleteError = '';

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadTasks();
  }

  loadTasks(): void {
    this.loading = true;
    this.error = '';
    this.taskService.getTasks().pipe(takeUntilDestroyed(this.destroyRef)).subscribe(res => {
      this.loading = false;
      if (res.ok && res.data) {
        this.tasks = res.data;
      } else {
        this.error = res.msg || 'Error al cargar tareas';
      }
    });
  }

  editTask(task: Task): void {
    this.router.navigate(['/tareas/editar'], { state: { task } });
  }

  deleteTask(task: Task): void {
    if (!task.ID || !confirm('¿Eliminar esta tarea?')) return;
    this.deleteError = '';
    this.taskService.deleteTask(task.ID).pipe(takeUntilDestroyed(this.destroyRef)).subscribe(res => {
      if (res.ok) {
        this.tasks = this.tasks.filter(t => t.ID !== task.ID);
      } else {
        this.deleteError = res.msg || 'Error al eliminar';
      }
    });
  }
}
