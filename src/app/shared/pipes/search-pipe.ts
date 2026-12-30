import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search',
})
export class SearchPipe implements PipeTransform {
  transform(arr: any[], searchTerm: string): any[]  {
    if (!arr) return [];
    const term = searchTerm?.toLowerCase().trim();
    if (!term) return arr;


    return arr.filter(item => 
     [item.clientName,item.clientNI,item.mobileNumber].some(value => 
        value.toString().toLowerCase().includes(term)
      ))
  
  }
}
