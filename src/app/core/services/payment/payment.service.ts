import { HttpClient } from '@angular/common/http';
import { Inject, Injectable, PLATFORM_ID } from '@angular/core';
import { Environment } from '../../../shared/environment/environment';
import { isPlatformBrowser } from '@angular/common';
import { Observable } from 'rxjs';
import { CookieService } from 'ngx-cookie-service';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
userToken!:string


  constructor(private _HttpClient:HttpClient, @Inject(PLATFORM_ID) private _PLATFORM_ID:any , private _CookieService:CookieService) {

    if(isPlatformBrowser(_PLATFORM_ID)){
      this.userToken = this._CookieService.get('token')!
    }
  }
  CheckoutSession(c_id:string,form:object):Observable<any>{
   return this._HttpClient.post(`${Environment.baseUrl}/api/v1/orders/checkout-session/${c_id}?url=${Environment.domain}`
      ,{"shippingAddress":form })
  }
}
