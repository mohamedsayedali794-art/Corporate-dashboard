import { CommonModule } from '@angular/common';
import { Requestpending } from './../../core/services/requestpending';
import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink, RouterLinkActive } from '@angular/router';
import { Employeescorporate, Item } from '../../core/models/employeescorporate';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { SearchPipe } from '../../shared/pipes/search-pipe';

@Component({
  imports: [CommonModule,RouterLink,FormsModule,SearchPipe,ReactiveFormsModule],
  selector: 'app-employees-by-company',
  styleUrl: './employees-by-company.css',
  templateUrl: './employees-by-company.html',
})
export class EmployeesByCompany implements OnInit{
  constructor(private requestpending:Requestpending,private activatedRoute:ActivatedRoute,private fb:FormBuilder){}
  employees =signal<Item[]>([]);
  companyId !:string
  PageIndex = signal(1);
  PageSize =10;
  searchTerm = signal<string>('')
  showAddModal = signal<boolean>(false);
  formAddEmployee!:FormGroup

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((param)=>{
      this.companyId = param.get('id')!;
      this.getEmployees();
    })

    this.formAddEmployee = this.fb.group({
      clientNI:['',Validators.required],
      clientName:['',Validators.required],
      maxLimit:['',Validators.required],
      salary:['',Validators.required],
    })
    
  }
  get f(){
    return this.formAddEmployee.controls;
  }

  getEmployees(){
    this.requestpending.getEmployees(this.companyId,this.PageIndex(),this.PageSize).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.employees.set(res.content.items)
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

  closeAddModal(){
    this.showAddModal.set(false)
  }
  openAddModal(){
    this.showAddModal.set(true)
  }
  AddEmployee(){
    if(this.formAddEmployee.invalid){
      return this.formAddEmployee.markAllAsTouched();
    }

    this.requestpending.addEmployee(this.formAddEmployee.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.formAddEmployee.reset();
        this.closeAddModal()
        this.getEmployees()
      },
      error:(err)=>{
        console.log(err);
        
      }
    })

  }
}
