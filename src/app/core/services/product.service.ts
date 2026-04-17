import { HttpClient } from '@angular/common/http';
import { inject, Injectable, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProductService {

  private readonly httpClient =inject(HttpClient)

  getAllProduct(pageNum:number=1):Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}/api/v1/products?page=${pageNum}`)
  }
  getBrandProduct(brandId:string):Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}/api/v1/products?brand=${brandId}`)
  }
  getCategProduct(CatgId:string):Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}/api/v1/products?category[in]=${CatgId}`)
  }

  getProductDitailes(productId:string):Observable<any>{
    return this.httpClient.get(`${environment.baseUrl}/api/v1/products/${productId}`)
  }

  
}
