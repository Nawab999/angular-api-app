import { Routes } from '@angular/router';
import { Home } from './home/home';
import { ApiData } from './api-data/api-data';
import { Feedback } from './feedback/feedback';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'api-data',
    component: ApiData
  },
  {
    path: 'feedback',
    component: Feedback
  },
  {
    path: '**',
    redirectTo: ''
  }
];