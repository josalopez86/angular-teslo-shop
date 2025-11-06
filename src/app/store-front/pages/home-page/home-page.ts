import { Component, computed, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { ProductCard } from '@products/components/product-card/product-card';
import { ProductsService } from '@products/services/products.service';
import { Pagination } from '@shared/components/pagination/pagination';
import { PaginationService } from '@shared/components/pagination/pagination.service';
import { map, tap } from 'rxjs';

@Component({
  selector: 'app-home-page',
  imports: [ProductCard, Pagination],
  templateUrl: './home-page.html',
})
export class HomePage {
  productService = inject(ProductsService);
  paginationService = inject(PaginationService);
  // activatedRoute = inject(ActivatedRoute);

  // page = toSignal(
  //   this.activatedRoute.queryParamMap.pipe(
  //     map(params=>( params.get('page') ? +params.get('page')! : 1)),
  //     map(page=> (isNaN(page) ? 1 : page ))
  //   ), {initialValue:1}
  // );
  // currentPage = computed<number>(()=> this.page() ?? 1);

  pages = signal<number>(0);


  // countryResource = rxResource({
  //   params: () => ({region: this.selectedRegion() }),
  //   stream: ({params}) => {
  //     if(!params.region) return of([]);
  //     this.router.navigate(['/country/by-region'],{
  //       queryParams:{query: params.region }
  //     });
  //     return this.countryService.searchContriesByRegion(params.region as Region)
  //   }
  // });

  productResource = rxResource({
    params:()=>({page: +this.paginationService.currentPage()-1}),
    stream: (( params)=>{
      return this.productService.getProducts({
        Limit:9,
        Offset: params.params.page*9
      })
    })
  });
}
