import { Component, inject, OnInit, signal } from '@angular/core';
import { CategoriesService } from '../../core/services/categories.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Category, Subcategory } from '../../core/models/product.interface';

@Component({
  selector: 'app-category-detailes',
  imports: [RouterLink],
  templateUrl: './category-detailes.component.html',
  styleUrl: './category-detailes.component.css',
})
export class CategoryDetailesComponent implements OnInit {

  private readonly categoriesService=inject(CategoriesService);
  private readonly activatedRoute=inject(ActivatedRoute);
  categ=signal<Category>({} as Category)
  subCategs=signal<Subcategory[]>([])

  ngOnInit(): void {
   this.activatedRoute.paramMap.subscribe((param)=>{
    
    this.getCategory(param.get('id')!)
   })

   this.getSubCategory()

  }

  getCategory(categoryId:string):void{
    this.categoriesService.getCategoriesDetailes(categoryId).subscribe({
      next:(res)=>{
        console.log('catg',res)
        this.categ.set(res.data)

      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

  getSubCategory():void{
    this.categoriesService.getSubCategories().subscribe({
      next:(res)=>{
        console.log('subcatg',res)
        this.subCategs.set(res.data)

      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}
