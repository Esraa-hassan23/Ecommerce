import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Environment } from '../../../shared/environment/environment';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

   
  constructor(private _HttpClient:HttpClient) { }
  getAllProducts():Observable<any>{
    return this._HttpClient.get(`${Environment.baseUrl}/api/v1/products`)
  }

  getSpecificProductDetails(id:string):Observable<any>{
return this._HttpClient.get(`${Environment.baseUrl}/api/v1/products/${id}`)
  }
}
