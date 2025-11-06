import { Component, inject, linkedSignal } from '@angular/core';
import { ProductsService } from '../../../products/services/products.service';
import { ActivatedRoute } from '@angular/router';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { ProductCard } from '@products/components/product-card/product-card';
import { Gender } from '../../../products/interfaces/product-interface';
import { __param } from 'tslib';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { Pagination } from '@shared/components/pagination/pagination';

@Component({
  selector: 'app-gender-page',
  imports: [ProductCard, Pagination],
  templateUrl: './gender-page.html',
})
export class GenderPage {

  productService = inject(ProductsService);
  activatedRoute = inject(ActivatedRoute);
  paginationService = inject(PaginationService);

  gender = toSignal<string>(
    this.activatedRoute.params.pipe(
      //map(({gender})=> gender)
      map((params)=> params['gender'])
    )
  );

  currentPage = linkedSignal(this.paginationService.currentPage);

  productResource = rxResource({
    params:()=>({gender: this.gender(), offset: (this.currentPage()-1)*9}),
    stream: ((request)=>{
      return this.productService.getProducts({
        Gender: request.params.gender,
        Offset: request.params.offset
      })
    })
  });


 }
