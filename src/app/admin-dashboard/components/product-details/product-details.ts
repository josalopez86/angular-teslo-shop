import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { Product } from '../../../products/interfaces/product-interface';
import { ProductCarrousel } from '@products/components/product-carrousel/product-carrousel';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { FormUtils } from '@utils/form-utils';
import { FormErrorLabel } from "@shared/components/form-error-label/form-error-label";
import { firstValueFrom, map } from 'rxjs';
import { ProductsService } from '@products/services/products.service';
import { Router } from '@angular/router';

@Component({
  selector: 'product-details',
  imports: [ProductCarrousel, ReactiveFormsModule, FormErrorLabel],
  templateUrl: './product-details.html',
})
export class ProductDetails implements OnInit {
  product = input.required<Product>();
  fb = inject(FormBuilder);
  productService = inject(ProductsService);
  router = inject(Router);

  wasSaved = signal(false);
  tempImages = signal<string[]>([]);

  imageFileList: FileList | undefined = undefined;

  imagesToCarrousel = computed(()=>
    {
      const currentProductImages = [...this.product().images, ...this.tempImages()]

      return currentProductImages
    });

  myForm = this.fb.group({
    title:['', Validators.required],
    description:['', Validators.required],
    slug:['', [Validators.required, Validators.pattern(FormUtils.slugPattern)]],
    price:[0, [Validators.required, Validators.min(0)]],
    stock:[0, [Validators.required, Validators.min(1)]],
    sizes:[['']],
    tags:[''],
    images:[[]],
    gender:['men', [Validators.required, Validators.pattern(/men|women|kid|unisex/)]],
    //description:['', Validators.required]
  });

  sizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  async onSubmit() {
    if(!this.myForm.valid)
    {
      alert("Error");
      this.myForm.markAllAsTouched();
      return;
    }
    const formValue = this.myForm.value;
    const productLike: Partial<Product> = {
      ...(formValue as any),
      tags: formValue.tags?.toLowerCase()
      .split(",").map(tag => tag.trim()) ?? []
    };

    if(this.product().id ==="new"){

      const product = await firstValueFrom(this.productService.createProduct(productLike, this.imageFileList));
      this.router.navigate(["admin/product", product.id]);

    }
    else{
      await firstValueFrom(this.productService.updateProduct(this.product().id, productLike, this.imageFileList));
    }

    this.wasSaved.set(true);

    setTimeout(() => {
      this.wasSaved.set(false);
    }, 3000);
  }

  ngOnInit(): void {
    this.setFormValue(this.product());
  }

  setFormValue(formLike: Partial<Product>){
    this.myForm.patchValue(formLike as any);
    this.myForm.patchValue({tags: formLike.tags?.join(", ")});
  }

  onSizeClicked(size: string){
    const currentSizes = this.myForm.value.sizes ?? [];

    if(currentSizes.includes(size)){
      currentSizes.splice(currentSizes.indexOf(size), 1);
    } else{
      currentSizes.push(size);
    }

    this.myForm.patchValue({sizes: currentSizes});
  }

  onFilesChanged(event: Event) {
    this.imageFileList = (event.target as HTMLInputElement).files ?? undefined;
    //this.tempImages.set([]);
    const imagesUrls = Array.from(this.imageFileList ?? []).map(file=> URL.createObjectURL(file));
    console.log(imagesUrls);
    this.tempImages.set(imagesUrls);

    //this.productService.uploadImages(this.imageFileList);

  }
}
