import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../../core/services/product.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.interface';
import { CardComponent } from "../../../shared/ui/card/card.component";

@Component({
  selector: 'app-brand-products',
  imports: [CardComponent, RouterLink],
  templateUrl: './brand-products.component.html',
  styleUrl: './brand-products.component.css',
})
export class BrandProductsComponent implements OnInit {

  private readonly productService=inject(ProductService)
  private readonly activatedRoute=inject(ActivatedRoute)
  
  brandId=signal<string>('')
  brandName=signal<string>('')
  brandImge=signal<string>('')
  productList= signal<Product[]>([])
  
  ngOnInit(): void {
      this.getbrandId()
      this.getProductOfBrand()
  }

   getbrandId(){
    this.activatedRoute.paramMap.subscribe((param)=>{
      this.brandId.set(param.get('id')!)
      this.brandName.set(param.get('name')!)
      this.brandImge.set(param.get('image')!)
    })
  }

  getProductOfBrand():void{
    this.productService.getBrandProduct(this.brandId()).subscribe({
      next:(res)=>{
        console.log(res)
        this.productList.set(res.data)
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}
