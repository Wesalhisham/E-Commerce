import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoriesService } from '../../../../core/services/categories.service';
import { Category } from '../../../../core/models/product.interface';
import { RouterLink } from "@angular/router";
import { HeadTagComponent } from '../../../../shared/ui/head-tag/head-tag.component';

@Component({
  selector: 'app-category-home',
  imports: [RouterLink , HeadTagComponent],
  templateUrl: './category-home.component.html',
  styleUrl: './category-home.component.css',
})
export class CategoryHomeComponent implements OnInit{

  private readonly categoriesService= inject(CategoriesService)
  categoryList= signal<Category[]>([])

  ngOnInit(): void {
   this.getAllCategories()
  }

  getAllCategories():void{
    this.categoriesService.getAllCategories().subscribe({
      next:(res)=>{
        console.log('categories', res.data)
        this.categoryList.set(res.data)
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}
