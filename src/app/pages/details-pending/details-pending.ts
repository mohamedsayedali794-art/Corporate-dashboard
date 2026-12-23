import { ActivatedRoute, RouterLink } from '@angular/router';
import { Component, OnInit, signal } from '@angular/core';
import { Requestpending } from '../../core/services/requestpending';
import { CorporateRequest } from '../../core/models/corporate-request';
import { CommonModule, DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  imports: [RouterLink, DatePipe, FormsModule, CommonModule, ReactiveFormsModule],
  selector: 'app-details-pending',
  styleUrl: './details-pending.css',
  templateUrl: './details-pending.html',
})
export class DetailsPending implements OnInit{
  constructor(private activatedRoute:ActivatedRoute,private requestpending:Requestpending,private fb:FormBuilder){}
  itemId!:string;
  detailsPending = signal<CorporateRequest|null>(null);
   selectedRequestId =signal<string|null>('');
   formAction !:FormGroup;
  showModal = signal<boolean>(false)
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params)=>{
      this.itemId = params.get('id')!;
      this.getPendingDetails();

    })

    this.formAction = this.fb.group({
    requestId : [''],
    isApproved:[null],
    maxLimit:[''],
    salary:[''],
  })
    
  }

  getPendingDetails(){
    this.requestpending.getpendingRequestDetails(this.itemId).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.detailsPending.set(res.content)
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

  openModal(id: string) {
  this.selectedRequestId.set(id);
   this.formAction.patchValue({
    requestId: id
  });
  this.showModal.set(true);
}

closeModel(){
  this.showModal.set(false);
  this.formAction.reset();
}

 AddAction(){
    if(this.formAction.invalid){
      return this.formAction.markAllAsTouched();
    }
    const payload =
    {
      command :{
        requestId : this.selectedRequestId(),
      ...this.formAction.value
      }
    }
  // const formValue = this.formAction.getRawValue();

  // const payload = {
  //   command: {
  //     requestId: formValue.requestId,
  //     isApproved: formValue.isApproved,
  //     ...(formValue.isApproved
  //       ? {
  //           maxLimit: Number(formValue.maxLimit),
  //           salary: Number(formValue.salary)
  //         }
  //       : {})
  //   }
  // };
    this.requestpending.takeAction(payload).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.formAction.reset();
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }
}
