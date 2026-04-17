import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../../../core/services/product.service';
import { Product } from '../../../../core/models/product.interface';
import { RouterLink } from "@angular/router";
import { CurrencyPipe, DatePipe, SlicePipe } from '@angular/common';
import { HeadTagComponent } from '../../../../shared/ui/head-tag/head-tag.component';
import { SearchPipe } from '../../../../shared/pipes/search-pipe';

import { CardComponent } from '../../../../shared/ui/card/card.component';

@Component({
  selector: 'app-product',
  imports: [RouterLink , CurrencyPipe  , DatePipe , HeadTagComponent , SearchPipe , CardComponent],
  templateUrl: './product.component.html',
  styleUrl: './product.component.css',
})
export class ProductComponent implements OnInit {

  private readonly productService = inject(ProductService);
  productList= signal<Product[]>([])
  product=signal<Product>({} as Product)


  ngOnInit(): void {
      this.getAllProduct()
      
    }

  getAllProduct():void{
    this.productService.getAllProduct().subscribe({
      next:(res)=>{
        console.log(res.data)
        this.productList.set(res.data)
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

  



 

}
