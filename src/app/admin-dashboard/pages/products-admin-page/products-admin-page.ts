import { Component, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { ProductTable } from "@products/components/product-table/product-table";
import { ProductsService } from '@products/services/products.service';
import { Pagination } from '@shared/components/pagination/pagination';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'products-admin-page',
  imports: [ProductTable, Pagination, RouterLink],
  templateUrl: './products-admin-page.html',
})
export class ProductsAdminPage {

  paginationService = inject(PaginationService);
  productService = inject(ProductsService);
  productsPerPage = signal(10);


  productResource = rxResource({
    params:()=>({page: +this.paginationService.currentPage()-1, limit:this.productsPerPage()}),
    stream: (( params)=>{
      return this.productService.getProducts({
        Limit: params.params.limit,
        Offset: params.params.page*params.params.limit
      })
    })
  });
}

