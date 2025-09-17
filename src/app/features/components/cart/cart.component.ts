import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService } from '../../../core/services/cart/cart.service';
import { Icart } from '../../../core/interfaces/icart.interface';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe,RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent implements OnInit  {
  constructor(){}

  private readonly _CartService = inject(CartService);
  cartData!:Icart
  cartDestroy!:Subscription;
  
ngOnInit(): void {



  this._CartService.GetLoggedUserCart().subscribe({
    next:(res)=> {
      this.cartData = res.data 
    }
  })
}



removeFromCart(p_id:string){
  this._CartService.RemoveSpecificCartItem(p_id).subscribe(
    {
      next:(res)=>{
        this._CartService.cartItemCount.next(res.numOfCartItems) 
        this.cartData = res.data 
      }
    }
  )
  }

  updateCartCount(P_id:string,count:number){
    this._CartService.UpdateCartProductQuantity(P_id,count).subscribe(
      {
        next:(res)=>{
          this.cartData = res.data 
        }
      }
    )
  }

  clearCart(){

    this._CartService.clearUserCart().subscribe(
      {
        next:(res)=>{
          this.cartData =res
        
        }
      
    })
    
  }

  
}
