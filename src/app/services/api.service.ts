import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, throwError } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ApiService {

  constructor(private http: HttpClient) {}

  // Método genérico peticiones GET
  public get<T>(url: string): Observable<T> {
    return this.http.get<T>(url).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let message = 'Error desconocido en la conexión.';
    
    if (error.status === 0) {
        message = 'Fallo de red o servidor no responde. Verifique el certificado SSL o que el backend esté ejecutándose en: ' + error.url;
    } else {
        message = `Error ${error.status}: ${error.statusText} en la URL ${error.url}`;
    }
    
    console.error('API Error:', error);
    return throwError(() => new Error(message));
  }
}