import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyFormatter',
  standalone: false
})
export class CurrencyFormatterPipe implements PipeTransform {

  transform(value: any): any {
    if (typeof value === "undefined" || value === null) {
      value = 0;
    }
    value = Number(value).toFixed(2).toString().replace(/,/g, '');
    return "₱" + value.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
}
