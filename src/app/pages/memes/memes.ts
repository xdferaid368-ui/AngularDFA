import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- IMPORTAR FormsModule
import { RouterModule } from '@angular/router'; 
import { MemesService } from '../../services/memes';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-memes',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], // <-- AÑADIR FormsModule
  templateUrl: './memes.html',
  styleUrls: ['./memes.css']
})
export class Memes implements OnInit {
  memes: any[] = [];
  memesFiltrados: any[] = [];
  filtroNombre = '';
  orden = 'nombreAsc';
  cargando = true;
  error = false;

  selectedMeme: any | null = null;

  constructor(
    private memesService: MemesService,
    private favoritesService: FavoritesService
  ) {}

  ngOnInit(): void {
    this.memesService.getMemes().subscribe({
      next: (data) => {
        this.memes = data;
        this.aplicarFiltros();
        this.cargando = false;
      },
      error: (err) => {
        console.error('Error al cargar memes', err);
        this.cargando = false;
        this.error = true;
      }
    });
  }

  aplicarFiltros() {
    this.memesFiltrados = this.memes.filter(m =>
      m.name.toLowerCase().includes(this.filtroNombre.toLowerCase())
    );

    if (this.orden === 'nombreAsc') {
      this.memesFiltrados.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      this.memesFiltrados.sort((a, b) => b.name.localeCompare(a.name));
    }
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

  openMeme(meme: any) {
    this.selectedMeme = meme;
  }

  closeMeme() {
    this.selectedMeme = null;
  }
}
