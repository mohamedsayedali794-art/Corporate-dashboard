import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Employeescorporate } from '../models/employeescorporate';

@Injectable({
  providedIn: 'root',
})
export class Requestpending {
  constructor(private http: HttpClient) {}

  getPendingRequest(pageIndex = 1, pageSize = 10, SortDirection: number | null) {
    let params = new HttpParams().set('PageIndex', pageIndex).set('PageSize', pageSize);
    if (SortDirection !== null) {
      params = params.set('SortDirection', SortDirection);
    }

    return this.http.get(`${environment.baseUrl}CorporatePortal/GetPendingRequests`, { params });
  }

  getpendingRequestDetails(id: string) {
    const params = new HttpParams().set('Id', id);
    return this.http.get(`${environment.baseUrl}CorporatePortal/GetPendingRequestDetails`, {
      params,
    });
  }

  takeAction(data: any) {
    return this.http.post(`${environment.baseUrl}CorporatePortal/TakeAction`, data);
  }

  // GetEmployeesByCompanyId(companyId:string){
  //     return this.http.get(`${environment.baseUrl}CorporatePortal/GetEmployeesByCompanyId${companyId}`)
  // }
  getEmployees(companyId: string, pageIndex: number, pageSize: number) {
    const params = new HttpParams()
      .set('CompanyId', companyId)
      .set('PageIndex', pageIndex)
      .set('PageSize', pageSize);

    return this.http.get<any>(`${environment.baseUrl}CorporatePortal/GetEmployeesByCompanyId`, {
      params,
    });
  }

  getEmployeeDetails(id: string) {
    const params = new HttpParams().set('Id', id);
    return this.http.get(`${environment.baseUrl}CorporatePortal/GetEmployeeById`, { params });
  }

  addEmployee(data: any) {
    return this.http.put(`${environment.baseUrl}CorporatePortal/AddEmployee`, data);
  }

  UpdateEmployee(data: any) {
    return this.http.put(`${environment.baseUrl}CorporatePortal/UpdateEmployee`, data);
  }

  RemoveEmployee(data: any) {
    const token = localStorage.getItem('accessToken');
    return this.http.post(`${environment.baseUrl}CorporatePortal/RemoveClientFromCorporate`, data);
  }
}
