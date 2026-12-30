import { Routes } from '@angular/router';
import { ProductsCrud } from './components/products-crud';
import { CategoriesCrud } from './components/categories-crud';

export const routes: Routes = [
  { path: '', redirectTo: 'productos', pathMatch: 'full' },
  { path: 'productos', component: ProductsCrud },
  { path: 'categorias', component: CategoriesCrud },
  { path: '**', redirectTo: 'productos' }
];
