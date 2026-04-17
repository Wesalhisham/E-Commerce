import { Component, inject, input, PLATFORM_ID } from '@angular/core';
import { Product } from '../../../core/models/product.interface';
import { RouterLink } from '@angular/router';
import { isPlatformBrowser, SlicePipe } from '@angular/common';
import { CartService } from '../../../core/auth/services/cart.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-card',
  imports: [RouterLink , SlicePipe],
  templateUrl: './card.component.html',
  styleUrl: './card.component.css',
})
export class CardComponent {

  product=input.required<Product>()
  private readonly cartService=inject(CartService)
  private readonly toastrService=inject(ToastrService)
  private readonly platformId=inject(PLATFORM_ID)


  getStars (rating:number):any{
    const result:{ type:'full'| 'half' | 'empty'}[]=[]

    for(let i=1 ; i<=5 ; i++){
      if(i<=rating) result.push({type:'full'});
      else if (i-.5<=rating) result.push({type:'half'});
      else result.push({type:'empty'});
    }
    return result;
  }

  addToCart(pId:string):void{
    if(localStorage.getItem('freshToken')){
      this.cartService.addProductCart(pId).subscribe({
      next:(res)=>{
        console.log(res)
        this.cartService.cartCount.set(res.numOfCartItems)
        if (isPlatformBrowser(this.platformId)) {
        this.toastrService.success(res.message , 'FreshCart' , {progressBar:true , closeButton:true})
  }
      }
    })
    }else{
       if (isPlatformBrowser(this.platformId)) {
      this.toastrService.warning('Please Login First' , 'FreshCart' , {progressBar:true , closeButton:true})
      
    }
    }
  }
}
