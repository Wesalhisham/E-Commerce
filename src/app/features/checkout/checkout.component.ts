import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/auth/services/cart.service';

@Component({
  selector: 'app-checkout',
  imports: [RouterLink , ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.css',
})
export class CheckoutComponent implements OnInit {

  private readonly activatedRoute=inject(ActivatedRoute)
  private readonly fb=inject(FormBuilder)
  private readonly cartService=inject(CartService)
  private router =inject(Router)

  cartId=signal<string>('')
  flag=signal<string>('cash')

  checkOutForm:FormGroup = this.fb.group({
    shippingAddress:this.fb.group({
      details: ["", Validators.required ],
      phone:["", [Validators.required , Validators.pattern(/^01[0125][0-9]{8}$/)]],
      city:["", Validators.required ]
    })
  })


  ngOnInit(): void {
      this.getCartId()
  }

  getCartId(){
    this.activatedRoute.paramMap.subscribe((param)=>{
      this.cartId.set(param.get('id')!)
    })
  }
  changflag(ref:HTMLInputElement){
    this.flag.set(ref.value)
  }
  submitCheckout(){
    if(this.checkOutForm.valid){
      
      if(this.flag()==='cash'){
        this.cartService.creatCashOrder(this.cartId(), this.checkOutForm.value).subscribe({
          next:(res)=>{
            console.log(res)
            if(res.status==='success'){
              this.router.navigate(['/allorders'])
            }
          },
          error:(err)=>{
            console.log(err)
          }
        })
      }else{
        this.cartService.creatVisaOrder(this.cartId(), this.checkOutForm.value).subscribe({
          next:(res)=>{
            console.log(res)
             if(res.status==='success'){
              window.open(res.session.url, '_self')
            }
          },
          error:(err)=>{
            console.log(err)
          }
        })
      }

    }else{
      this.checkOutForm.markAllAsTouched()
    }
  }
}
