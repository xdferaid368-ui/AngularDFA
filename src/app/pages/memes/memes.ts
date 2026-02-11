import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MemesService } from '../../services/memes';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-memes',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './memes.html',
  styleUrls: ['./memes.css']
})
export class Memes implements OnInit {

  memes: any[] = [];
  cargando = true;
  error = false;

  // Nuevo: meme seleccionado para overlay
  selectedMeme: any | null = null;

  constructor(
    private memesService: MemesService,
    private favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.memesService.getMemes().subscribe({
      next: (data) => {
        this.memes = data;
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar memes', err);
        this.cargando = false;
        this.error = true;
      }
    });
  }

  toggleFavorite(meme: any) {
    if (this.favoritesService.isFavorite(meme)) {
      this.favoritesService.removeFavorite(meme);
    } else {
      this.favoritesService.addFavorite(meme);
    }
  }

  isFavorite(meme: any): boolean {
    return this.favoritesService.isFavorite(meme);
  }

  // NUEVO: abrir overlay
  openMeme(meme: any) {
    this.selectedMeme = meme;
  }

  // NUEVO: cerrar overlay
  closeMeme() {
    this.selectedMeme = null;
  }
}
