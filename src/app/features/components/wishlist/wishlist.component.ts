import { Component, OnDestroy, OnInit } from '@angular/core';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';
import { CartService } from '../../../core/services/cart/cart.service';
import { ToastrService } from 'ngx-toastr';
import { Iwishlist } from '../../../core/interfaces/iwishlist.interface';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-wishlist',
  imports: [],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.scss'
})
export class WishlistComponent implements OnInit ,OnDestroy {
constructor(private _WishlistService:WishlistService ,private _CartService:CartService , private toastr: ToastrService){}

  wishlistData!:Iwishlist[];
    wishlistDestroy!:Subscription;
  

  ngOnInit(){
    this._WishlistService.getLoggedUserWishlist().subscribe({
      next:(res)=>{
        this.wishlistData=res.data;
        
      }
    })
  }

  ngOnDestroy(): void {
    this.wishlistDestroy.unsubscribe()
  }

  removeFromWishList(p_id:string){
    this._WishlistService.removeProductFromWishlist(p_id).subscribe({
      next:(res)=>{
        this._WishlistService.getLoggedUserWishlist().subscribe({
      next:(res)=>{
        this.wishlistData=res.data;
      }
    })
      }
    })
  }

   addToCart(p_id: string) {
    this._CartService.AddProductTocart(p_id).subscribe(
      {
        next: (res) => {
        

          this._CartService.cartItemCount.next(res.numOfCartItems);
          this.toastr.success(res.message, 'Fresh Mart', {
            closeButton: true,
            timeOut: 3000,
            positionClass: 'hamo',
          });
        }
      }
    )

  }

   
}
