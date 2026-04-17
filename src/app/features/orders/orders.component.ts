import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core';
import { OrdersService } from '../../core/services/orders.service';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../../core/auth/services/auth.service';

@Component({
  selector: 'app-orders',
  imports: [],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.css',
})
export class OrdersComponent {

  private readonly ordersService=inject(OrdersService);
  private readonly authService=inject(AuthService);
  private readonly pLATFORM_ID=inject(PLATFORM_ID);
  userId=signal<string>('')

  // ngOnInit(): void {
  //    this.getUserId()
    
  //     this.getUserOrder(this.userId())
  // }

  // getUserId(){
  //   this.authService.verifyToken().subscribe({
  //     next:(res)=>{
  //       console.log(res)
  //       this.userId.set(res.decoded.id)
  //       console.log(this.userId())
  //     },
  //     error:(err)=>{
  //       console.log(err)
  //     }
  //   })
  // }

  

  // getUserOrder(userId:string){
  //   this.ordersService.getUserOrder(userId).subscribe({
  //     next:(res)=>{
  //       console.log(res)
  //     },
  //     error:(err)=>{
  //       console.log(err)
  //     }
  //   })
  // }
}
