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
    const id = this.route.snapshot.paramMap.get('id'); // id es string
this.memesService.getMemes().subscribe({
  next: (memes) => {
    this.meme = memes.find(m => m.id === id); // comparar string con string
    this.cargando = false;
  },
  error: () => {
    this.cargando = false;
  }
});

  }
}
