import { CommonModule } from '@angular/common';
import { Requestpending } from './../../core/services/requestpending';
import { Component, OnInit, signal } from '@angular/core';
import { CorporateRequest } from '../../core/models/corporate-request';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SearchPipe } from '../../shared/pipes/search-pipe';
import { RouterLink } from '@angular/router';

@Component({
  imports: [CommonModule, FormsModule, SearchPipe, ReactiveFormsModule, RouterLink],
  selector: 'app-pendingrequest',
  styleUrl: './pendingrequest.css',
  templateUrl: './pendingrequest.html',
})
export class Pendingrequest implements OnInit{
  constructor(private requestpending:Requestpending ,private fb:FormBuilder){}
  showModal = signal<boolean>(false)
  selectedRequestId =signal<string|null>('');
  formClient = signal<CorporateRequest[]>([])
  searchTerm = signal<string>('');
  formAction !:FormGroup;

  ngOnInit(): void {
  this.formAction = this.fb.group({
    requestId : [],
    isApproved:[null],
    maxLimit:[''],
  })
  const saved = localStorage.getItem('user');
  this.user = saved ? JSON.parse(saved) : null;
  console.log('User:', this.user);
console.log('Corporate ID:', this.user?.corporateId);
  this.getAllPending();
  }

  // AddAction(){
  //   if(this.formAction.invalid){
  //     return this.formAction.markAllAsTouched();
  //   }
  //   const payload ={
  //     requestId : this.selectedRequestId(),
  //     ...this.formAction.value
  //   }
  //   this.requestpending.takeAction(payload).subscribe({
  //     next:(res:any)=>{
  //       console.log(res);
  //       this.formAction.reset();
        
  //     },
  //     error:(err)=>{
  //       console.log(err);
        
  //     }
  //   })
  // }

  user: {
  fullName: string;
  corporateName: string;
  icon: string;
  type: string;
  canManageEmployees:boolean;
  categoryName: string;
  corporateId:string;
} | null = null;



  getAllPending(){
    this.requestpending.getPendingRequest().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.formClient.set(res.content.items)
        console.log(this.formClient());
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })

  }

  openModal(id: string) {
  this.selectedRequestId.set(id);
  // this.maxLimit.set(0);
  this.showModal.set(true);
}

closeModel(){
  this.showModal.set(false);
  this.formAction.reset();
}


}
