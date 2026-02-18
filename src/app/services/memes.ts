import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MemesService {

  private apiUrl = 'https://api.imgflip.com/get_memes';

  constructor(private http: HttpClient) {}

  // Devuelve todos los memes
  getMemes(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      map(response => response.data.memes.map((m: any) => ({
        id: m.id,
        name: m.name,
        url: m.url,
        postLink: `https://imgflip.com/meme/${m.id}`
      })))
    );
  }

  // Devuelve un solo meme por su id
  getMemeById(id: string): Observable<any | undefined> {
    return this.getMemes().pipe(
      map(memes => memes.find(m => m.id === id))
    );
  }
}
