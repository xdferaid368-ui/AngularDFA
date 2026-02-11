import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Memes } from './pages/memes/memes';
import { Favorites } from './pages/favorites/favorites';
import { Contact } from './pages/contact/contact';
import { MemeDetail } from './pages/meme-detail/meme-detail';

export const routes: Routes = [
  { path: '', component: Home },

  { path: 'memes', component: Memes },

  { 
    path: 'memes/:id',
    component: MemeDetail,
    data: { renderMode: 'client' }
  },

  { path: 'favoritos', component: Favorites },
  { path: 'contacto', component: Contact },

  { path: '**', redirectTo: '' }
];
