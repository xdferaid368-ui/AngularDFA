import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { MemesService } from '../../services/memes';

@Component({
  selector: 'app-meme-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './meme-detail.html',
  styleUrls: ['./meme-detail.css']
})
export class MemeDetail implements OnInit {

  meme: any | undefined;
  cargando = true;

  constructor(
    private route: ActivatedRoute,
    private memesService: MemesService
  ) {}

  ngOnInit(): void {
    // Escucha cambios en la URL
    this.route.params.subscribe(params => {
      const id = params['id'];
      this.cargando = true;

      // Obtenemos el meme por ID usando el método del servicio
      this.memesService.getMemeById(id).subscribe({
        next: (meme) => {
          this.meme = meme;
          this.cargando = false;
        },
        error: (err) => {
          console.error('Error al cargar meme:', err);
          this.cargando = false;
        }
      });
    });
  }
}
