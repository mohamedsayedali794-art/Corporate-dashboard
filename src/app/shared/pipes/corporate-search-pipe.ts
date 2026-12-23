import { Pipe, PipeTransform } from '@angular/core';
import { Allcorporate } from '../../core/services/allcorporate';
import { Allcompanies } from '../../core/models/allcompanies';

@Pipe({
  name: 'corporateSearch',
})
export class CorporateSearchPipe implements PipeTransform {
  transform(arr: Allcompanies[], searchCorporate:string):any[] {
  if(!arr) return[];
    const term = searchCorporate?.toLowerCase().trim();
  if(!term)return arr;


    return arr.filter(item=>
    [item.name,item.code].some((value)=>
    value.toString().toLowerCase().includes(term))
    );
  }
}
