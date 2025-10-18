// src/app/components/pagination/pagination.component.ts
import { Component, Input, Output, EventEmitter, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Paginator } from '../../models/paginator.model';

@Component({
  selector: 'app-pagination',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="pagination-controls">
      <button 
        (click)="changePage.emit(paginator.currentPage - 1)" 
        [disabled]="paginator.currentPage === 1"
      >
        &lt; Anterior
      </button>

      <span>Página {{ paginator.currentPage }} de {{ paginator.totalPages }}</span>

      <button 
        (click)="changePage.emit(paginator.currentPage + 1)" 
        [disabled]="paginator.currentPage === paginator.totalPages"
      >
        Siguiente &gt;
      </button>
    </div>
  `,
  styles: [`
    .pagination-controls { display: flex; justify-content: center; align-items: center; gap: 10px; margin: 20px 0; }
    button { padding: 8px 15px; cursor: pointer; border: 1px solid #ccc; background-color: #f0f0f0; }
    button:disabled { cursor: not-allowed; opacity: 0.5; }
  `],
  changeDetection: ChangeDetectionStrategy.OnPush // Buena práctica para componentes Dumb
})
export class PaginationComponent {
  @Input({ required: true }) paginator!: Paginator;
  @Output() changePage = new EventEmitter<number>();
}