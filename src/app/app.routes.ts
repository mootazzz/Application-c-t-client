import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { ListConf } from './pages/list-conf/list-conf';
import { NotFound } from './pages/not-found/not-found';
import { UserPage } from './pages/user/user';
import { DetailConference } from './pages/detail-conference/detail-conference';

// 1- first step: prepare the routes table
export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'list-conf', component: ListConf },
  { path: 'user', component: UserPage },
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path:"conference/:id",component: DetailConference},
  { path: '**', component: NotFound },
];
