import { Component , computed, inject, OnInit, PLATFORM_ID, signal, Signal} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FlowbiteService } from '../../core/services/flowbite.service';
import { initFlowbite } from 'flowbite';
import { FormsModule, ɵInternalFormsSharedModule } from "@angular/forms";
import { SearchPipe } from '../../shared/pipes/search-pipe';
import { AuthService } from '../../core/auth/services/auth.service';
import { isPlatformBrowser } from '@angular/common';
import { CartService } from '../../core/auth/services/cart.service';
@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive,  FormsModule ],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css',
})
export class NavbarComponent implements OnInit {

  private readonly authService=inject(AuthService)
  private readonly pLATFORM_ID=inject(PLATFORM_ID)
  private readonly cartService=inject(CartService)

  islogged = computed(()=>this.authService.logged())
  productSearch=signal<string>("")

  cartCnt=computed(()=>this.cartService.cartCount())
  

  constructor(private flowbiteService: FlowbiteService) {}

  ngOnInit(): void {

    this.flowbiteService.loadFlowbite((flowbite) => {
      initFlowbite()
    });

    if(isPlatformBrowser(this.pLATFORM_ID)){
      if(localStorage.getItem('freshToken')){
      this.authService.logged.set(true)

      this.getCartCount()
    }
    };

  }

  signOut():void{
    this.authService.signOut();
  }

  getCartCount(){
    this.cartService.getProductCart().subscribe({
      next:(res)=>{
        console.log(res.numOfCartItems)
        this.cartService.cartCount.set(res.numOfCartItems)
      }
    })
  }
}
