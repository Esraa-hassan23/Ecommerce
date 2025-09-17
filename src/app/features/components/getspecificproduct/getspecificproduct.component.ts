import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {CarouselModule, OwlOptions } from 'ngx-owl-carousel-o';
import { CartService } from '../../../core/services/cart/cart.service';
import { Iproduct } from '../../../core/interfaces/iproduct.interface';
import { ProductService } from '../../../core/services/product/product.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-get-specific-products',
  imports: [CarouselModule],
  templateUrl: './getspecificproduct.component.html',
  styleUrl: './getspecificproduct.component.scss'
})

export class GetSpecificProductComponent implements OnInit ,OnDestroy {



  
  specificProductoption: OwlOptions = {
    loop: true,
    mouseDrag: true,
    touchDrag: true,
    pullDrag: false,
    dots: false,
    navSpeed: 700,
    navText: ['', ''],
    responsive: {
      0: {
        items: 1
      },
    },
    nav: true
  }

  
  constructor(private _ActivatedRoute:ActivatedRoute , private _ProductService:ProductService, private _CartService:CartService){}

  specificProductId!:string;
  specificproductData!:Iproduct;
specproductDestroy!:Subscription;

ngOnInit(): void {
  this._ActivatedRoute.paramMap.subscribe({
    next:(param)=>
     this.specificProductId = param.get('p_id') !
    
    }
  )
this._ProductService.getSpecificProductDetails(this.specificProductId).subscribe(

  {
    next:(res)=> {
      this.specificproductData = res.data
    
    }
      
  }
  
)

}
ngOnDestroy(): void {
  this.specproductDestroy.unsubscribe()
}

addToCart(){
  this._CartService.AddProductTocart(this.specificProductId).subscribe(
    {
      next:(res)=>{
        this._CartService.cartItemCount.next(res.numOfCartItems)
      }
    }
  )
}



}
