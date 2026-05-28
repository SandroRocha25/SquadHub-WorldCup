import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'home',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
  {
    path: 'team-list',
    loadComponent: () => import('./pages/teams/team-list/team-list.page').then( m => m.TeamListPage)
  },
  {
    path: 'team-detail',
    loadComponent: () => import('./pages/teams/team-detail/team-detail.page').then( m => m.TeamDetailPage)
  },
  {
    path: 'team-form',
    loadComponent: () => import('./pages/teams/team-form/team-form.page').then( m => m.TeamFormPage)
  },
  {
    path: 'player-list',
    loadComponent: () => import('./pages/players/player-list/player-list.page').then( m => m.PlayerListPage)
  },
  {
    path: 'player-detail',
    loadComponent: () => import('./pages/players/player-detail/player-detail.page').then( m => m.PlayerDetailPage)
  },
  {
    path: 'player-form',
    loadComponent: () => import('./pages/players/player-form/player-form.page').then( m => m.PlayerFormPage)
  },
];
