import { Component, computed, input, linkedSignal } from '@angular/core';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-pagination',
  imports: [RouterLink],
  templateUrl: './pagination.html',
})
export class Pagination {

  currentPage = input<number>(1);
  pages = input<number>(0);
  activatePage = linkedSignal(this.currentPage);

  getPagesList = computed(()=> {
    return Array.from({length: this.pages()}, (_, i)=> i+1);
  });

}
