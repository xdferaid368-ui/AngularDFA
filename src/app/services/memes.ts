import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MemesService {

  private apiUrl = 'https://meme-api.com/gimme/20'; // 20 memes aleatorios

  constructor(private http: HttpClient) {}

  getMemes(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.memes) // la API devuelve un array dentro de response.memes
    );
  }
}
