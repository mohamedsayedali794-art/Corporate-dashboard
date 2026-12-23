import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth';
import { FormBuilder, FormGroup, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [RouterLink, ReactiveFormsModule],
  selector: 'app-changepassword',
  styleUrl: './changepassword.css',
  templateUrl: './changepassword.html',
})
export class Changepassword implements OnInit{
  constructor(private auth:Auth,private fb:FormBuilder,private router:Router){}
  formChangePassword !:FormGroup
  submitted =signal<boolean>(false)



  ngOnInit(): void {
    this.formChangePassword = this.fb.group({
    oldPassword:['',[Validators.required,Validators.min(6)]],
    newPassword:['',[Validators.required,Validators.min(6)]]

    })
    
  }

  get f(){
  return this.formChangePassword.controls;
  }


  submit(){
    if(this.formChangePassword.invalid){
      return this.formChangePassword.markAllAsTouched();
    }
        this.submitted.set(false)
    

    this.auth.Changepassword(this.formChangePassword.value).subscribe({
      next:(res:any)=>{
        console.log(res);
        // this.router.navigate(['./pendingRequest'])
        this.submitted.set(true);
        this.formChangePassword.reset();
        
      },
      error:(err)=>{
        console.log(err);
        this.submitted.set(false)
        
      }
    })
  }
}
