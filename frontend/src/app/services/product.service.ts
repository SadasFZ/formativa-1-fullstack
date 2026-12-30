import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product.model';
@Injectable({providedIn:'root'}) export class ProductService {
 private http=inject(HttpClient); private url='http://localhost:3000/api/products';
 getAll():Observable<Product[]>{return this.http.get<Product[]>(this.url)}
 getById(id:number):Observable<Product>{return this.http.get<Product>(`${this.url}/${id}`)}
 create(data:Product):Observable<Product>{return this.http.post<Product>(this.url,data)}
 update(id:number,data:Product):Observable<Product>{return this.http.patch<Product>(`${this.url}/${id}`,data)}
 delete(id:number):Observable<void>{return this.http.delete<void>(`${this.url}/${id}`)}
}
