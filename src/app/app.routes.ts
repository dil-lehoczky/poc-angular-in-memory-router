import { Routes } from '@angular/router';
import { APage } from './pages/a.page';
import { BPage } from './pages/b.page';
import { NotFoundPage } from './pages/not-found.page';

export const routes: Routes = [
  { path: '', component: APage, pathMatch: 'full' },
  { path: 'b', component: BPage },
  { path: '**', component: NotFoundPage },
];
