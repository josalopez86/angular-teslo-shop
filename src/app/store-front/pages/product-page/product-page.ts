import { Component, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '@products/services/products.service';
import { ProductCarrousel } from "@products/components/product-carrousel/product-carrousel";

@Component({
  selector: 'app-product-page',
  imports: [ProductCarrousel],
  templateUrl: './product-page.html',
})
export class ProductPage {

  productService = inject(ProductsService);
  activatedRoute = inject(ActivatedRoute);
  slugParam: string = this.activatedRoute.snapshot.params["slug"]??"";

  productResource = rxResource({
    params:()=>({slug : this.slugParam}),
    stream: ((request)=>{
      return this.productService.getProductBySlug(request.params.slug)
    })
  });
 }
