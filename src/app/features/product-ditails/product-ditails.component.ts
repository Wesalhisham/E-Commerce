import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../core/services/product.service';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../core/models/product.interface';
import { type } from 'os';

@Component({
  selector: 'app-product-ditails',
  imports: [],
  templateUrl: './product-ditails.component.html',
  styleUrl: './product-ditails.component.css',
})
export class ProductDitailsComponent implements OnInit{

  private readonly productService=inject(ProductService);
  private readonly activatedRoute=inject(ActivatedRoute);
  product=signal<Product>({} as Product)

  ngOnInit(): void {
   this.activatedRoute.paramMap.subscribe((param)=>{
    
    this.getProductDetailes(param.get('id')!)
   })
    
  }

  getProductDetailes(productId:string):void{
    this.productService.getProductDitailes(productId).subscribe({
      next:(res)=>{
        console.log(res.data)
        this.product.set(res.data)
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

  getStars = computed(()=>{
    
    const rating:number = this.product().ratingsAverage;
    const result:{ type:'full'| 'half' | 'empty'}[]=[]

    for(let i=1 ; i<=5 ; i++){
      if(i<=rating) result.push({type:'full'});
      else if (i-.5<=rating) result.push({type:'half'});
      else result.push({type:'empty'});
    }
    return result;
  })
}
