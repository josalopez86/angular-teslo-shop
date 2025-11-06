import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {  Gender, Product, ProductsResponse } from '@products/interfaces/product-interface';
import { forkJoin, map, Observable, of, switchMap, tap, } from 'rxjs';
import { environment } from 'src/environments/environment';
import { User } from '../../auth/interfaces/user.interface';

export interface Options{
  Limit?: number,
  Offset?: number,
  Gender?: string
}

const emptyProduct: Product = {
  id: 'new',
  title: '',
  price: 0,
  description: '',
  slug: '',
  stock: 0,
  sizes: [],
  gender: Gender.Kid,
  tags: [],
  images: [],
  user: {} as User
}

@Injectable({providedIn: 'root'})
export class ProductsService {
  private http = inject(HttpClient);
  private BaseURL= environment.BASE_URL;
  private productsCache = new Map<string, ProductsResponse>();
  private productCache = new Map<string, Product>();

  getProducts(options: Options): Observable<ProductsResponse>{
    const{Limit=9, Offset=0, Gender=""} = options;
    const key = `${Limit}-${Offset}-${Gender}`;
    if(this.productsCache.has(key)){
      return of(this.productsCache.get(key)!);
    }


    return this.http.get<ProductsResponse>(`${this.BaseURL}/products`, {
      params:{
        limit: Limit,
        offset: Offset,
        gender: Gender
      }
    })
    .pipe(
      //tap(resp=> console.log(resp)),
      tap(resp=> this.productsCache.set(key, resp))
    );
  }

  getProductBySlug(slug: string): Observable<Product>{
    const url = `${this.BaseURL}/products/${slug}`;
    if(this.productCache.has(slug))
    {
      return of(this.productCache.get(slug)!);

    }
    return this.http.get<Product>(url, {
      params:{}
    }).pipe(
      //tap((response)=> console.log(response)),
      tap((response)=> this.productCache.set(slug, response))
    )
  }

  getProductById(id: string): Observable<Product>{
    const url = `${this.BaseURL}/products/${id}`;

    //console.log("id: ", id);
    if(id ==="new")
    {
      return of(emptyProduct);
    }

    if(this.productCache.has(id))
    {
      return of(this.productCache.get(id)!);

    }
    return this.http.get<Product>(url, {
      params:{}
    }).pipe(
      //tap((response)=> console.log(response)),
      tap((response)=> this.productCache.set(id, response))
    )
  }

  updateProduct(id: string, product: Partial<Product>, imageFileList?: FileList): Observable<Product>{
    const url = `${this.BaseURL}/products/${id}`;
    const currentImages = product.images ?? [];
    // return this.http.patch<Product>(url, product)
    // .pipe(
    //   tap((response)=>this.updateProductCache(response))
    // );

    return this.uploadImages(imageFileList).pipe(
      map((imageNames)=>({...product, images: [...currentImages, ...imageNames]
      })),
      switchMap((updatedProduct) =>{
        return this.http.patch<Product>(url, updatedProduct)
      }),
      tap((response)=>this.updateProductCache(response))
    )
  }

  updateProductCache(product: Product) {
    const productId = product.id;

    this.productCache.set(productId, product);

    this.productsCache.forEach(productCache => {

      productCache.products = productCache.products.map((currentProduct)=>{
        return currentProduct.id === productId ? product : currentProduct;
      })
    });
  }

  createProduct(product: Partial<Product>, imageFileList?: FileList): Observable<Product>{
    const url = `${this.BaseURL}/products`;
    return this.http.post<Product>(url, product)
    .pipe(
      tap((response)=>this.updateProductCache(response))
    );
  }

  uploadImages(images?: FileList): Observable<string[]>{

    if(!images) return of([]);

    const uploadObservables = Array.from(images!).map((file)=> this.uploadImage(file));

    return forkJoin(uploadObservables)
    .pipe(
      tap((image)=> console.log(image))
    );
  }

  uploadImage(imagesFile?: File): Observable<string>{
    const url = `${this.BaseURL}/files/product`;
    if(!FileList) return of('');
    const formData = new FormData();
    formData.append("file", imagesFile!)
    return this.http.post<{fileName: string}>(url, formData)
    .pipe(
      map((response)=>response.fileName)
    );
  }

}
