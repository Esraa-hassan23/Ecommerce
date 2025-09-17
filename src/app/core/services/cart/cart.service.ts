import { HttpClient } from '@angular/common/http';
import { Inject, inject, Injectable, PLATFORM_ID } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Environment } from '../../../shared/environment/environment';
import { isPlatformBrowser } from '@angular/common';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cartItemCount:BehaviorSubject<any> = new BehaviorSubject(0)


  constructor(private _HttpClient:HttpClient, @Inject(PLATFORM_ID) private _PLATFORM_ID:any , private _CookieService:CookieService
) {


}
 GetLoggedUserCart():Observable<any>{
  return this._HttpClient.get(`${Environment.baseUrl}/api/v1/cart`)
 }

 AddProductTocart(p_id:string):Observable<any>{
  return this._HttpClient.post(`${Environment.baseUrl}/api/v1/cart`, {"productId": p_id}  )

 }
 RemoveSpecificCartItem(p_id:string):Observable<any>{
  return this._HttpClient.delete(`${Environment.baseUrl}/api/v1/cart/${p_id}`)
 }

 UpdateCartProductQuantity(p_id:string,count:number):Observable<any>{
  return this._HttpClient.put(`${Environment.baseUrl}/api/v1/cart/${p_id}`,{"count":count})
 }
clearUserCart():Observable<any>{
    return this._HttpClient.delete(`${Environment.baseUrl}/api/v1/cart`)
}



}