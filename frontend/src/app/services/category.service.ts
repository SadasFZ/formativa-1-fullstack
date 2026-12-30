import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../models/category.model';
@Injectable({providedIn:'root'}) export class CategoryService {
 private http=inject(HttpClient); private url='http://localhost:3000/api/categories';
 getAll():Observable<Category[]>{return this.http.get<Category[]>(this.url)}
 getById(id:number):Observable<Category>{return this.http.get<Category>(`${this.url}/${id}`)}
 create(data:Category):Observable<Category>{return this.http.post<Category>(this.url,data)}
 update(id:number,data:Category):Observable<Category>{return this.http.patch<Category>(`${this.url}/${id}`,data)}
 delete(id:number):Observable<void>{return this.http.delete<void>(`${this.url}/${id}`)}
}
