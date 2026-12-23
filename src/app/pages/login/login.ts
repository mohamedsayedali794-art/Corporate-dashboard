import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../core/services/auth';
import { Router } from '@angular/router';
import { AccountType } from '../../shared/models/client-from-corporate';
@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login implements OnInit{
  constructor(private auth:Auth,private router:Router,private fb:FormBuilder){}
  corporateIcon = signal<string>('');
  formlogin!:FormGroup
  submitted =signal<boolean>(false);
  accountType = AccountType

   ngOnInit(): void {
    this.formlogin = this.fb.group({
      userName:['',[Validators.required]],
      password:['',[Validators.required]],
      accountType:[null as AccountType | null, Validators.required]
    })
     
   }

   get f(){
    return this.formlogin.controls
   }

   submit(){
    if(this.formlogin.invalid){
      return this.formlogin.markAllAsTouched();
    }
    this.submitted.set(true);

    this.auth.signIn(this.formlogin.value).subscribe({
      next:(res:any)=>{
        const c = res.content;
        console.log(res);
        this.corporateIcon.set(res.content.icon)
        localStorage.setItem('accessToken',res.content.accessToken)
        localStorage.setItem('refreshToken', c.refreshToken);
        localStorage.setItem('user', JSON.stringify({
        fullName: c.fullName,
        corporateName: c.corporateName,
        corporateId:c.corporateId,
        icon: c.icon,
        type: c.type,
        canManageEmployees:c.canManageEmployees,
        categoryName: c.categoryName
    }));
      console.log('type:', res.content.type);
      console.log('user saved:', localStorage.getItem('user'));
      const selected = Number(this.formlogin.value.accountType)
       if(selected ===this.accountType.Wayak){
      this.router.navigate(['/Companies-Management'])

        }
    
        this.submitted.set(false);
        if(selected ===this.accountType.Corporate){
          this.router.navigate(['/pendingRequest'])
        }
      },
      error:(err)=>{
        console.log(err);
        this.submitted.set(false);
        
      }
    })
   }


   

}
