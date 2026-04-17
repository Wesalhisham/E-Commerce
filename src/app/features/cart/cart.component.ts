import { Component, computed, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { CartService } from '../../core/auth/services/cart.service';
import { CartData } from '../../core/models/cart-data.interface';
import { RouterLink } from "@angular/router";
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit{
  private readonly cartService=inject(CartService);
  private readonly pLATFORM_ID=inject(PLATFORM_ID);
  

  cartData=signal<CartData>({} as CartData)

  ngOnInit(): void {
      if(isPlatformBrowser(this.pLATFORM_ID)){
        this.getAllProduct() // need token
      }
      
  }

  getAllProduct():void{
    this.cartService.getProductCart().subscribe({
      next:(res)=>{
        console.log(res.data) // products , totalprice , cartid
        this.cartData.set(res.data)
      },
      error:(err)=>{
        console.log(err)
      }
    }

    )
  }

  deletProduct(id:string):void{
    this.cartService.deletProductCart(id).subscribe({
      next:(res)=>{
        console.log(res)
        this.cartService.cartCount.set(res.numOfCartItems)
        this.cartData.set(res.data)
      }
    })
  }

  updateCount(id:string , count:number):void{
    this.cartService.updateCart(id , count).subscribe({
      next:(res)=>{
        console.log(res)
         this.cartData.set(res.data)
      }
    })
  }
  
  clearCart():void{
    this.cartService.clearCart().subscribe({
      next:(res)=>{
        console.log(res)
        this.cartService.cartCount.set(res.numOfCartItems)

        this.cartData.set(res.data)
      }
    })
  }



}
