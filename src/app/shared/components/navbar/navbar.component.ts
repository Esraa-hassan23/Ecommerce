import { AfterViewChecked, AfterViewInit, Component, inject, OnDestroy, OnInit, viewChild } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { Subscription } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from '../../../core/services/auth/auth.service';
import { CartService } from '../../../core/services/cart/cart.service';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink,RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss'
})
export class NavbarComponent implements OnInit , OnDestroy ,AfterViewChecked {

  private readonly _Router=inject(Router)
  private readonly _AuthService=inject(AuthService)
  private readonly _CookieService=inject(CookieService)
cartCount!:any;
cartCountDestroy!:Subscription;
isLoggedin:boolean=false; 


  
constructor(private _CartService:CartService){}
  ngOnInit(): void {

    this._CartService.GetLoggedUserCart().subscribe({
      next:(res)=>{
        this.cartCount = res.numOfCartItems
      }
    })

   this.cartCountDestroy = this._CartService.cartItemCount.subscribe({
      next:(value)=>{
this.cartCount=value;
      }
    })





  }
  ngOnDestroy(): void {
    this.cartCountDestroy.unsubscribe()
  }

ngAfterViewChecked(): void {
  if(this._CookieService.get('token')){
  this.isLoggedin=true;
}else{this.isLoggedin=false}
console.log("logged in",this.isLoggedin ,this._CookieService.get('token'));

}
logOut(){
   this._CookieService.delete('token');
    this._Router.navigate(["/login"])
this._AuthService.tokenData = null;
  }


}
