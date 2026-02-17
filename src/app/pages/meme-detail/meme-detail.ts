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
    // Usamos subscribe para capturar cambios en el parámetro :id
    this.route.params.subscribe(params => {
      const id = params['id'];

      this.cargando = true;
      this.memesService.getMemes().subscribe({
        next: (memes) => {
          this.meme = memes.find((m: any) => m.id === id);
          this.cargando = false;
        },
        error: () => {
          this.cargando = false;
        }
      });
    });
  }
}
