import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Product } from '../models/product.model';
import { Category } from '../models/category.model';
import { ProductService } from '../services/product.service';
import { CategoryService } from '../services/category.service';

@Component({selector:'app-products-crud',standalone:true,imports:[ReactiveFormsModule,CurrencyPipe],templateUrl:'./products-crud.html',styleUrl:'./crud.css'})
export class ProductsCrud {
 private fb=inject(FormBuilder); private productsApi=inject(ProductService); private categoriesApi=inject(CategoryService);
 products:Product[]=[]; categories:Category[]=[]; editingId:number|null=null; errorMessage=''; successMessage=''; search=''; loading=false;
 form=this.fb.nonNullable.group({name:['',[Validators.required,Validators.minLength(2)]],description:[''],price:[0.01,[Validators.required,Validators.min(0.01)]],stock:[0,[Validators.required,Validators.min(0)]],categoryId:[0,[Validators.required,Validators.min(1)]]});
 ngOnInit(){this.cargarProductos();this.categoriesApi.getAll().subscribe({next:x=>this.categories=x,error:e=>this.fail(e)});}
 get visibleProducts(){return this.products.filter(p=>p.name.toLowerCase().includes(this.search.toLowerCase()));}
 cargarProductos(){this.loading=true;this.productsApi.getAll().subscribe({next:x=>{this.products=x;this.loading=false;},error:e=>{this.loading=false;this.fail(e);}});}
 guardar(){this.form.markAllAsTouched();if(this.form.invalid)return;const data=this.form.getRawValue() as Product;const id=this.editingId;const request=id===null?this.productsApi.create(data):this.productsApi.update(id,data);request.subscribe({next:()=>{this.successMessage=id===null?'Producto creado correctamente.':'Producto actualizado correctamente.';this.errorMessage='';this.cancelarEdicion();this.cargarProductos();},error:e=>this.fail(e)});}
 editar(p:Product){this.editingId=p.id??null;this.form.reset({name:p.name,description:p.description??'',price:Number(p.price),stock:p.stock,categoryId:p.categoryId});}
 cancelarEdicion(){this.editingId=null;this.form.reset({name:'',description:'',price:.01,stock:0,categoryId:0});}
 eliminar(p:Product){if(p.id===undefined||!confirm('¿Eliminar '+p.name+'?'))return;this.productsApi.delete(p.id).subscribe({next:()=>{this.successMessage='Producto eliminado correctamente.';this.errorMessage='';this.cargarProductos();},error:e=>this.fail(e)});}
 private fail(e:HttpErrorResponse){this.errorMessage=e.error?.error||'No se pudo conectar con el servidor.';this.successMessage='';}
}
