import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private storageKey = 'favoritos';

  constructor() {}
  getFavorites(): any[] {
    const favs = localStorage.getItem(this.storageKey);
    return favs ? JSON.parse(favs) : [];
  }
  addFavorite(meme: any) {
    const favs = this.getFavorites();
    if (!favs.find(m => m.url === meme.url)) {
      favs.push(meme);
      localStorage.setItem(this.storageKey, JSON.stringify(favs));
    }
  }
  removeFavorite(meme: any) {
    const favs = this.getFavorites().filter(m => m.url !== meme.url);
    localStorage.setItem(this.storageKey, JSON.stringify(favs));
  }

  isFavorite(meme: any): boolean {
    return this.getFavorites().some(m => m.url === meme.url);
  }
}