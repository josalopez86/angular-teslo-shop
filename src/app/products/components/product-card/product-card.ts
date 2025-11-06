import { SlicePipe } from '@angular/common';
import { Component, computed, inject, input } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from "@angular/router";
import { Product } from '@products/interfaces/product-interface';
import { ProductImagePipe } from '@products/pipes/product-image.pipe';
import { ProductsService } from '@products/services/products.service';

@Component({
  selector: 'product-card',
  imports: [RouterLink, SlicePipe, ProductImagePipe],
  templateUrl: './product-card.html',
})
export class ProductCard {
  productCard = input.required<Product>({});
  productService = inject(ProductsService);

  // imageResource = rxResource({
  //   params:()=>({}),
  //   stream: (()=>{
  //     return this.productService.getProductImage(this.productCard().images[0]);
  //   })
  // });

 }
