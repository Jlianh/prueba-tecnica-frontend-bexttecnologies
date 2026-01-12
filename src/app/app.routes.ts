import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home.component';
import { CountriesListComponent } from './pages/countries/countries-list.component';
import { CountriesCreateComponent } from './pages/countries/countries-create.component';
import { DepartmentsListComponent } from './pages/departments/departments-list.component';
import { DepartmentsCreateComponent } from './pages/departments/departments-create.component';
import { CitiesListComponent } from './pages/cities/cities-list.component';
import { CitiesCreateComponent } from './pages/cities/cities-create.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'countries/list', component: CountriesListComponent },
  { path: 'countries/create', component: CountriesCreateComponent },
  { path: 'countries/create/:id', component: CountriesCreateComponent },
  { path: 'departments/list', component: DepartmentsListComponent },
  { path: 'departments/create', component: DepartmentsCreateComponent },
  { path: 'departments/create/:id', component: DepartmentsCreateComponent },
  { path: 'cities/list', component: CitiesListComponent },
  { path: 'cities/create', component: CitiesCreateComponent },
  { path: 'cities/create/:id', component: CitiesCreateComponent }
];
