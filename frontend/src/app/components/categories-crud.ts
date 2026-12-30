import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';
import { Category } from '../models/category.model';
import { CategoryService } from '../services/category.service';

@Component({selector:'app-categories-crud',standalone:true,imports:[ReactiveFormsModule],templateUrl:'./categories-crud.html',styleUrl:'./crud.css'})
export class CategoriesCrud {
 private fb=inject(FormBuilder); private api=inject(CategoryService);
 categories:Category[]=[];editingId:number|null=null;errorMessage='';successMessage='';loading=false;
 form=this.fb.nonNullable.group({name:['',[Validators.required,Validators.minLength(2)]],description:['']});
 ngOnInit(){this.cargarCategorias();}
 cargarCategorias(){this.loading=true;this.api.getAll().subscribe({next:x=>{this.categories=x;this.loading=false;},error:e=>{this.loading=false;this.fail(e);}});}
 guardar(){this.form.markAllAsTouched();if(this.form.invalid)return;const data=this.form.getRawValue() as Category;const id=this.editingId;const req=id===null?this.api.create(data):this.api.update(id,data);req.subscribe({next:()=>{this.successMessage=id===null?'Categoría creada correctamente.':'Categoría actualizada correctamente.';this.errorMessage='';this.cancelarEdicion();this.cargarCategorias();},error:e=>this.fail(e)});}
 editar(c:Category){this.editingId=c.id??null;this.form.reset({name:c.name,description:c.description??''});}
 cancelarEdicion(){this.editingId=null;this.form.reset({name:'',description:''});}
 eliminar(c:Category){if(c.id===undefined||!confirm('¿Eliminar '+c.name+'?'))return;this.api.delete(c.id).subscribe({next:()=>{this.successMessage='Categoría eliminada correctamente.';this.errorMessage='';this.cargarCategorias();},error:e=>this.fail(e)});}
 private fail(e:HttpErrorResponse){this.errorMessage=e.error?.error||'No se pudo conectar con el servidor.';this.successMessage='';}
}
