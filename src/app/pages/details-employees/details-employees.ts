import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Requestpending } from './../../core/services/requestpending';
import { Component, OnInit, signal } from '@angular/core';
import { Item } from '../../core/models/employeescorporate';
import { SearchPipe } from '../../shared/pipes/search-pipe';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule, CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink, FormsModule, DatePipe, CurrencyPipe, CommonModule, ReactiveFormsModule],
  selector: 'app-details-employees',
  styleUrl: './details-employees.css',
  templateUrl: './details-employees.html',
})
export class DetailsEmployees implements OnInit {
  constructor(
    private requestpending: Requestpending,
    private activatedRoute: ActivatedRoute,
    private fb: FormBuilder,
    private router:Router
  ) {}
  companyId!: string;
  employees = signal<Item | null>(null);
  searchTerm = signal<string>('');
  idEmployee = signal<string>('');
  showAddAprove = signal<boolean>(false);
  showUpdateModal = signal<boolean>(false);
  showRemoveModel = signal<boolean>(false);
  formUpdate!: FormGroup;
  clientNI = signal<string>('')

  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((params) => {
      this.companyId = params.get('id')!;
      this.getDetailsEmployee();

    });

    this.formUpdate = this.fb.group({
      id: [''],
      clientName: ['', Validators.required],
      maxLimit: ['', Validators.required],
      salary: ['', Validators.required],
      hrName: ['', Validators.required],
    });
  }
  get f() {
    return this.formUpdate.controls;
  }

  getDetailsEmployee() {
    this.requestpending.getEmployeeDetails(this.companyId).subscribe({
      next: (res: any) => {
        console.log(res);
        this.employees.set(res.content);
        // const employee = res.content.items.find((emp: Item) => emp.id === this.companyId);

        // this.employees.set(employee ?? null);
        this.idEmployee.set(res.content.companyId);
        this.clientNI.set(res.content.clientNI)

      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  openUpdateModal() {
    this.showUpdateModal.set(true);
  }
  closeUpdateModal() {
    this.showUpdateModal.set(false);
  }

  UpdateEmployee() {
    if (this.formUpdate.invalid) {
      return this.formUpdate.markAllAsTouched();
    }

    const payload = {
      ...this.formUpdate.value,
      id: this.companyId,
    };
    this.requestpending.UpdateEmployee(payload).subscribe({
      next: (res) => {
        console.log(res);
        this.formUpdate.reset();
        this.closeUpdateModal();
        this.getDetailsEmployee();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  openRemoveModal(){
    this.showRemoveModel.set(true);
  }

  closeRemoveModal(){
    this.showRemoveModel.set(false);
  }

  RemoveEmployee(){
    const payload = {
    companyId: this.idEmployee(),
    clientNI: this.clientNI()
  };
  this.requestpending.RemoveEmployee(payload).subscribe({
    next:(res:any)=>{
      console.log(res);
      if(res.isSuccess){
        this.closeRemoveModal();
      this.router.navigate(['/employeesBycompany', this.idEmployee()])
      }
    },
    error:(err)=>{
      console.log(err);
      
    }
  })




  }
}
