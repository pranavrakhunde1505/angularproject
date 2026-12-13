import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'usdtoinrpipe'
})
export class UsdtoinrpipePipe implements PipeTransform {

  transform(value: number | null | undefined, rate: 92.9805): number | null {
    if(value == null || value == undefined)
    return null;
    return value * rate;
  }

}
