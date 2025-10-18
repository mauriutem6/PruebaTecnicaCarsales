import { Injectable } from '@angular/core';
import { ApiService } from './api.service';
import { Episode } from '../models/episode.model';
import { Paginator } from '../models/paginator.model';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { environment } from '../../environments/environment'; // <-- ¡Esta ruta ahora DEBE funcionar!

const API_EPISODES_URL = `${environment.apiUrl}/Episodes`;
const ITEMS_PER_PAGE = 10;

@Injectable({ providedIn: 'root' })
export class EpisodeService {
  private allEpisodes: Episode[] = [];
  
  private paginatorSubject = new BehaviorSubject<Paginator | null>(null);
  public paginatedEpisodes$ = this.paginatorSubject.asObservable();

  constructor(private api: ApiService) {}

  public loadAllEpisodes(): Observable<Episode[]> {
    return this.api.get<Episode[]>(API_EPISODES_URL).pipe(
      tap(episodes => {
        this.allEpisodes = episodes;
        this.paginate(1);
      })
    );
  }

  public paginate(page: number, size: number = ITEMS_PER_PAGE): void {
    if (this.allEpisodes.length === 0) return;

    const totalItems = this.allEpisodes.length;
    const totalPages = Math.ceil(totalItems / size);
    
    page = Math.max(1, Math.min(page, totalPages));

    const startIndex = (page - 1) * size;
    const endIndex = startIndex + size;

    const currentPageData = this.allEpisodes.slice(startIndex, endIndex);

    const paginator: Paginator = {
      currentPage: page,
      itemsPerPage: size,
      totalItems: totalItems,
      totalPages: totalPages,
      data: currentPageData
    };

    this.paginatorSubject.next(paginator);
  }
}