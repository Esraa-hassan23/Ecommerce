import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { FormsModule } from '@angular/forms';
import { SearchPipe } from '../../../shared/pipes/search/search-pipe';
import { ProductService } from '../../../core/services/product/product.service';
import { CartService } from '../../../core/services/cart/cart.service';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';
import { Iproduct } from '../../../core/interfaces/iproduct.interface';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-products',
  imports: [FormsModule , SearchPipe,RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent implements OnInit, OnDestroy {
  constructor(private _ProductService: ProductService, private _CartService: CartService, private toastr: ToastrService,
    private _WishlistService: WishlistService
  ) { }
  productsData!: Iproduct[];
  productsUnSub!: Subscription;
  searchValue = '';
  wishlistId: string[] = [''];
  wishlistData!: any;



  ngOnInit(): void {
    
    this.productsUnSub = this._ProductService.getAllProducts().subscribe({
      next: (res) => {
        this.productsData = res.data;
        console.log(this.productsData)
      }
    })

    this._WishlistService.getLoggedUserWishlist().subscribe({
      next: (res) => {
        this.wishlistData = res.data;
        for (let i = 0; i < this.wishlistData.length; i++) {
          this.wishlistId.push(this.wishlistData[i].id);
          console.log(this.wishlistId)
        }

      }
    })


  }

  ngOnDestroy(): void {
    this.productsUnSub.unsubscribe();
  }


  addToCart(p_id: string) {
    this._CartService.AddProductTocart(p_id).subscribe(
      {
        next: (res) => {
          console.log(res);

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

  addToWishlist(p_id: string) {
    this._WishlistService.addProductToWishlist(p_id).subscribe({
      next: (res) => {
        console.log(res);
        this.wishlistData = res;

        this.wishlistId = this.wishlistData.data


        this.toastr.success(this.wishlistData.message, 'Fresh Mart', {
          closeButton: true,
          timeOut: 3000,
          positionClass: 'hamo'
        })
      }
    })


  }

  removeFromWishList(p_id: string) {
    this._WishlistService.removeProductFromWishlist(p_id).subscribe({
      next: (res) => {
        this.wishlistData = res;

        console.log(this.wishlistData);
        this.wishlistId = this.wishlistData.data


        this.toastr.success(this.wishlistData.message, 'Fresh Mart', {
          closeButton: true,
          timeOut: 3000,
          positionClass: 'hamo'
        })

      }
    })
  }




}
