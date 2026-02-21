import { Component, OnInit, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { Task } from '../../models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent implements OnInit {
  private destroyRef = inject(DestroyRef);
  task: Partial<Task> = { TITULO: '', DESCRIPCION: '', ESTADO: 'pendiente' };
  isEdit = false;
  loading = false;
  error = '';

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const state = history.state;
    if (state?.['task']) {
      this.task = { ...state['task'] };
      this.isEdit = true;
    }
  }

  submit(): void {
    this.error = '';
    if (!this.task.TITULO?.trim()) {
      this.error = 'El título es obligatorio';
      return;
    }

    this.loading = true;
    const payload = {
      TITULO: this.task.TITULO.trim(),
      DESCRIPCION: this.task.DESCRIPCION?.trim() || null,
      ESTADO: this.task.ESTADO || 'pendiente'
    };

    const request$ = this.isEdit && this.task.ID
      ? this.taskService.updateTask({ ...payload, ID: this.task.ID })
      : this.taskService.createTask(payload);

    request$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(res => {
      this.loading = false;
      if (res.ok) {
        this.router.navigate(['/']);
      } else {
        this.error = res.msg || (this.isEdit ? 'Error al actualizar' : 'Error al crear');
      }
    });
  }
}
