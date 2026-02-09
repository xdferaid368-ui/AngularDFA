import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MemesService } from '/home/alumnado/Escritorio/AngularDFA/src/app/services/memes';

interface Meme {
  id: string;
  name: string;
  url: string;
  width: number;
  height: number;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class Home implements OnInit {
  memes: Meme[] = [];
  carouselMemes: Meme[] = [];

  constructor(private memesService: MemesService) {}

  ngOnInit(): void {
    this.memesService.getMemes().subscribe(res => {
      this.memes = res;
      // Elegimos 3 memes aleatorios para el carrusel
      this.carouselMemes = this.memes.sort(() => 0.5 - Math.random()).slice(0, 3);
    });
  }
}
