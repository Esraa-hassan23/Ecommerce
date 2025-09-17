import { HttpClient } from '@angular/common/http';
import { Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Environment } from '../../../shared/environment/environment';
import { isPlatformBrowser } from '@angular/common';
import { CookieService } from 'ngx-cookie-service';


@Injectable({
  providedIn: 'root'
})
export class WishlistService {

 
  constructor(private _HttpClient:HttpClient) { }

 
  

  getLoggedUserWishlist():Observable<any>{
    return this._HttpClient.get(`${Environment.baseUrl}/api/v1/wishlist`)
  }
  addProductToWishlist(p_id:string){
    return this._HttpClient.post(`${Environment.baseUrl}/api/v1/wishlist`, {"productId": p_id}
)

  }
removeProductFromWishlist(p_id:string){
    return this._HttpClient.delete(`${Environment.baseUrl}/api/v1/wishlist/${p_id}`)

  }

}
