import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Environment } from '../../../shared/environment/environment';
import { Observable } from 'rxjs';
import { jwtDecode } from "jwt-decode";
import { CookieService } from 'ngx-cookie-service';


@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private _HttpClient:HttpClient , private _CookieService:CookieService) {}
msgError!:string
tokenData!:string|null

sendData(authData:object):Observable<any>{
 return this._HttpClient.post(`${Environment.baseUrl}/api/v1/auth/signup`,authData) }

loginData(data:object):Observable<any>{
  return this._HttpClient.post(`${Environment.baseUrl}/api/v1/auth/signin`,data)
}

 tokenDecode(){
    if(this._CookieService.get('token')){
      
     this.tokenData  =  jwtDecode(this._CookieService.get('token') ! )

    }
  
  }

  forgetPassword(email:string):Observable<any>
{
  return this._HttpClient.post(`${Environment.baseUrl}/api/v1/auth/forgotPasswords`,{
    "email":email
})
}
}

