import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EpisodeService } from '../services/episode.service';
import { Paginator } from '../models/paginator.model';
import { Observable, finalize } from 'rxjs';
import { PaginationComponent } from '../components/pagination/pagination.component';

@Component({
  selector: 'app-episodes-list',
  standalone: true,
  imports: [CommonModule, PaginationComponent],
  templateUrl: './episodes-list.component.html',
  styleUrls: ['./episodes-list.component.css']
})
export class EpisodesListComponent implements OnInit { 
  
  
  paginator$!: Observable<Paginator | null>;
  isLoading = true;
  error: string | null = null;
  selectedEpisodeId: number | null = null;

  constructor(private episodeService: EpisodeService) {}

  ngOnInit() {
    // Suscribirse al BehaviorSubject del servicio
    this.paginator$ = this.episodeService.paginatedEpisodes$;
    this.loadData();
  }

  loadData() {
    this.isLoading = true;
    this.error = null;

    // Llama al servicio
    this.episodeService.loadAllEpisodes().pipe(
      finalize(() => this.isLoading = false)
    ).subscribe({
      error: (err: Error) => {
        this.error = err.message;
      }
    });
  }

  onPageChange(page: number): void {
    this.episodeService.paginate(page);
    this.selectedEpisodeId = null;
  }

  toggleDetails(episodeId: number): void {
    if (this.selectedEpisodeId === episodeId) {
      this.selectedEpisodeId = null;
    } else {
      this.selectedEpisodeId = episodeId;
    }
  }

}