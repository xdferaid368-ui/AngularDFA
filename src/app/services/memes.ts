import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MemesService {

  private apiUrl = 'https://api.imgflip.com/get_memes';

  constructor(private http: HttpClient) {}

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
}
