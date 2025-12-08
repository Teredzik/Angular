import { Routes } from '@angular/router';
import { List } from './list/list';
import { Details } from './details/details';
import { AddPerson } from './add-person/add-person';
import { NotFound } from './not-found/not-found';

export const routes: Routes = [
  { path: '', component: List },
  { path: 'add', component: AddPerson },
  { path: 'details/:id', component: Details },
  { path: '**', component: NotFound },
];
