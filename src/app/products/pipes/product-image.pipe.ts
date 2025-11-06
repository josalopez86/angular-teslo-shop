import { Pipe, PipeTransform } from '@angular/core';
import { environment } from 'src/environments/environment';
const baseURL = environment.BASE_URL;

@Pipe({
  name: 'productImage'
})

export class ProductImagePipe implements PipeTransform {
  transform(value: string|string[]|null): string {
    if(!value || value.length<1)
    {
      return "./assets/images/no-image.jpg";
    }
    if(typeof(value) ==="string")
    {
      if(value.startsWith("blob"))
      {
        return value;
      }
      return `${baseURL}/files/product/${value}`;
    }

    return `${baseURL}/files/product/${value[0]}`;
  }
}
