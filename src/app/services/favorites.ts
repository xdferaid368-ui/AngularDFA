import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  private storageKey = 'favoritos';

  constructor() {}

  // Obtener todos los memes favoritos
  getFavorites(): any[] {
    const favs = localStorage.getItem(this.storageKey);
    return favs ? JSON.parse(favs) : [];
  }

  // Añadir un meme a favoritos
  addFavorite(meme: any) {
    const favs = this.getFavorites();
    if (!favs.find(m => m.url === meme.url)) {
      favs.push(meme);
      localStorage.setItem(this.storageKey, JSON.stringify(favs));
    }
  }

  // Eliminar un meme de favoritos
  removeFavorite(meme: any) {
    const favs = this.getFavorites().filter(m => m.url !== meme.url);
    localStorage.setItem(this.storageKey, JSON.stringify(favs));
  }

  // Comprobar si un meme ya es favorito
  isFavorite(meme: any): boolean {
    return this.getFavorites().some(m => m.url === meme.url);
  }
}