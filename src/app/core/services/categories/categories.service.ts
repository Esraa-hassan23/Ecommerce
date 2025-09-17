import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Environment } from '../../../shared/environment/environment';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {

  constructor(private _HttpClient:HttpClient) { }
  getAllCategories():Observable<any>{
    return this._HttpClient.get(`${Environment.baseUrl}/api/v1/categories`)
  }


getSpecificCategory(c_id:string){
  return this._HttpClient.get(`${Environment.baseUrl}/api/v1/categories/${c_id}`);
}


}
