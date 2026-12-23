import { Changepassword } from './../../pages/changepassword/changepassword';
import { HttpClient } from '@angular/common/http';
import { Injectable} from '@angular/core';
import { environment } from '../../../environments/environment';
  
@Injectable({
  providedIn: 'root'
})

export class Auth {
  constructor(private http: HttpClient){}

    signIn(data:any){
      return this.http.post(`${environment.baseUrl}CorporateAuth/login`,data)
    }

    Changepassword(data:any){
      return this.http.post(`${environment.baseUrl}CorporateAuth/change-password`,data)
    }

   
    logout(){
       return this.http.post(`${environment.baseUrl}CorporateAuth/Logout`,{})
    }




}
