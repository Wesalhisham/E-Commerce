import { Component, inject, signal } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { Product } from '../../core/models/product.interface';
import { HeadTagComponent } from '../../shared/ui/head-tag/head-tag.component';
import { CardComponent } from '../../shared/ui/card/card.component';
import {NgxPaginationModule} from 'ngx-pagination'; // <-- import the module

@Component({
  selector: 'app-shop',
  imports: [HeadTagComponent , CardComponent , NgxPaginationModule],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent {
  private readonly productService=inject(ProductService)

    
  productList= signal<Product[]>([])
  cp= signal<number>(0)
  pageSize= signal<number>(0)
  total= signal<number>(0)


   ngOnInit(): void {
      this.getAllProduct()
      
    }

   getAllProduct():void{
    this.productService.getAllProduct().subscribe({
      next:(res)=>{
        console.log(res)
        this.productList.set(res.data)
        this.pageSize.set(res.metadata.limit)
        this.cp.set(res.metadata.currentPage)
        this.total.set(res.results)
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

  pageChanged(num:number){
    this.productService.getAllProduct(num).subscribe({
      next:(res)=>{
        console.log(res)
        this.productList.set(res.data)
        this.pageSize.set(res.metadata.limit)
        this.cp.set(res.metadata.currentPage)
        this.total.set(res.results)
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

}
