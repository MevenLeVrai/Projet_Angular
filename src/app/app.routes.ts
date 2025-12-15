import { Routes } from '@angular/router';
import {ArticlesComponent} from './pages/article/article';
import {Connexion} from './pages/connexion/connexion';
import {Inscription} from './pages/inscription/inscription';
import {MotDePasse} from './pages/mot-de-passe/mot-de-passe';
import {Detail} from './pages/detail/detail';
import {Modification} from './pages/modification/modification';

export const routes: Routes = [
  { path: '', component: Connexion },
  { path: 'inscription', component: Inscription },
  { path: 'mot-de-passe', component: MotDePasse },
  { path: 'article', component: ArticlesComponent },
  { path: 'detail/:id', component: Detail },
  { path: 'detail/:id/edit', component: Modification },
  { path: '**', redirectTo: '' } // route de fallback
];

