import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { environment } from '../../../environments/environment';


@Injectable({
  providedIn: 'root'
})
export class Allcorporate {
    constructor(private http:HttpClient){}

    getAllcorporate(pageIndex = 1, pageSize = 10, contractTypeId: string | null = null,CategoryId:string|null,SortDirection:number|null){
         let params = new HttpParams()
    .set('PageIndex', pageIndex)
    .set('PageSize', pageSize);

      if (contractTypeId!==null) {
      params = params.set('ContractTypeId', contractTypeId); 
     }
     if(CategoryId!==null){
        params = params.set('CategoryId',CategoryId)
     }
     if(SortDirection!==null){
        params = params.set('SortDirection',SortDirection)
     }
        return this.http.get(`${environment.baseUrl}CorporatePortal/GetAllCorporates`,{params})
    }


    getAllContractTypes(){
        return this.http.get(`${environment.baseUrl}CorporatePortal/GetAllContractTypes`)
    }

    getAllCategories(){
        return this.http.get(`${environment.baseUrl}CorporatePortal/GetAllCategories`)
    }


    getSingleCorporate(id:string){
        const params = new HttpParams().set('Id',id);
        return this.http.get(`${environment.baseUrl}CorporatePortal/GetCorporateDetails`,{params})
    }


    deleteCorporate(data:any){
        return this.http.post(`${environment.baseUrl}CorporatePortal/DeleteCorporate`,data)
    }


    addCorporate(data:FormData){
        return this.http.post(`${environment.baseUrl}CorporatePortal/AddCorporate`,data)
    }

    UpdateSingleCorporate(data:FormData){
        return this.http.put(`${environment.baseUrl}CorporatePortal/UpdateCorporate`,data)
    }


}
