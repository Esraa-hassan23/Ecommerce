import { Component, ElementRef, inject, OnDestroy, OnInit, ViewChild, viewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';
import { CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { FormsModule } from '@angular/forms'
import { UpperCasePipe } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { Iproduct } from '../../../core/interfaces/iproduct.interface';
import { Icategories } from '../../../core/interfaces/icategories.interface';
import { AuthService } from '../../../core/services/auth/auth.service';
import { ProductService } from '../../../core/services/product/product.service';
import { CategoryService } from '../../../core/services/categories/categories.service';
import { CartService } from '../../../core/services/cart/cart.service';
import { WishlistService } from '../../../core/services/wishlist/wishlist.service';
import { SearchPipe } from '../../../shared/pipes/search/search-pipe';



@Component({
  selector: 'app-home',
  imports: [CarouselModule, SearchPipe, FormsModule, UpperCasePipe, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',

})
export class HomeComponent implements OnInit, OnDestroy {


  searchValue: string = '';

  categoryStaticSlider
    : OwlOptions = {
      loop: true,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      dots: true,
      autoplay: true,
      autoplaySpeed: 1000,
      autoplayHoverPause: true,

      navSpeed: 700,
      responsive: {
        0: {
          items: 1
        }
      },
    }


  categorySliderOptions
    : OwlOptions = {
      loop: true,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: false,
      dots: false,
      autoplay: false,
      autoplaySpeed: 1000,
      autoplayHoverPause: true,

      navSpeed: 700,
      navText: ['prev', 'next'],
      responsive: {
        0: {
          items: 1
        },
        400: {
          items: 2
        },
        740: {
          items: 3
        },
        940: {
          items: 4
        }
      },
      nav: true
    }

  productsId!: Subscription;
  categoryId!: Subscription;
  productsData!: Iproduct[];
  categoryData!: Icategories[];
  wishlistData!: any;
  wishlistId: string[]=[''];



  private readonly _AuthService = inject(AuthService)
  constructor(private _ProductService: ProductService, private _CategoryService: CategoryService,
    private toastr: ToastrService, private _CartService: CartService, private _WishlistService: WishlistService) { }
  ngOnInit(): void {



    this.categoryId = this._CategoryService.getAllCategories().subscribe({
      next: (res) => {
        this.categoryData = res.data;


      }
    }
    )


    this.productsId = this._ProductService.getAllProducts().subscribe(
      {
        next: (res) => {
          this.productsData = res.data;

        }
      }
    )

    this._WishlistService.getLoggedUserWishlist().subscribe({
      next:(res)=>{
        this.wishlistData=res.data;
       for(let i =0 ;i<this.wishlistData.length;i++){
      this.wishlistId.push(this.wishlistData[i].id);

    }
        
      }
    })

    



  }
  ngOnDestroy(): void {
    this.productsId.unsubscribe();
    this.categoryId.unsubscribe();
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