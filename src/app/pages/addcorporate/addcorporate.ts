import { Content } from './../../core/models/employeescorporate';
import { CommonModule } from '@angular/common';
import { Allcorporate } from './../../core/services/allcorporate';
import { Component, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, NgModel, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink,ReactiveFormsModule,CommonModule,FormsModule],
  selector: 'app-addcorporate',
  styleUrl: './addcorporate.css',
  templateUrl: './addcorporate.html',
})
export class Addcorporate implements OnInit{
  constructor(private allcorporate:Allcorporate,private fb:FormBuilder,private router:Router){}

  formAddCorporate !:FormGroup;
  selectedIconFile: File | null = null;
  iconPreview = signal<string | null>(null);
  contractTypes =signal<any[]>([]);
  selectedContractType = signal<string|null>(null);
  categories = signal<any[]>([]);
  selectedcategories = signal<string|null>(null);
  iconFile: File | null = null;


  ngOnInit(): void {
    this.getCategory();
    this.getcontract();
    this.formAddCorporate = this.fb.group({
      Code:['',Validators.required],
      Name:['',Validators.required],
      NameAr:['',Validators.required],
      Address:['',Validators.required],
      Icon:[null],
      PhoneNumber:['',Validators.required],
      ContractTypeId:[null as string | null, Validators.required],
      ContractStartDate:['',Validators.required],
      ContractEndDate:['',Validators.required],
      HrEmployeeName:[''],
      HrEmployeeCode:[''],
      IsContractActive:[false],
      CanManageEmployees:[false],
      SendNewClientRequests:[false],
      CategoryId:[null as string | null, Validators.required],
    })
  //    this.formAddCorporate.get('CategoryId')?.valueChanges.subscribe(id => {
  //   console.log('category:', id);
  // });

  // this.formAddCorporate.get('ContractTypeId')?.valueChanges.subscribe(id => {
  //   console.log('contract:', id);
  // });
  }


  get f(){
    return this.formAddCorporate.controls;
  }

  getCategory(){
    this.allcorporate.getAllCategories().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.categories.set(res.content)
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  getcontract(){
    this.allcorporate.getAllContractTypes().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.contractTypes.set(res.content) 
      },
      error:(err)=>{
        console.log(err);
      }
    })
  }

  onFileSelected(event:Event):void{
    const input = event.target as HTMLInputElement;
    if(input.files && input.files.length > 0){
      this.selectedIconFile = input.files[0];
      this.formAddCorporate.patchValue({Icon:this.selectedIconFile})
    }
    const file = input.files?.[0] ?? null;

  this.iconFile = file;

  if (file) {
    const reader = new FileReader();
    reader.onload = () => this.iconPreview.set(reader.result as string);
    reader.readAsDataURL(file);
  } else {
    this.iconPreview.set(null);
  }
  //    if (input) {
  //   const reader = new FileReader();
  //   reader.onload = () => this.iconPreview.set(reader.result as string);
  //   reader.readAsDataURL(file);
  // } else {
  //   this.iconPreview.set(null);
  // }
  //   if (input.files?.length) {
  //   this.formAddCorporate.patchValue({
  //     icon: input.files[0]
  //   });
  // }
  }

  changeContract(id:string|null){
    this.selectedContractType.set(id);
    this.formAddCorporate.patchValue({ContractTypeId:id})
  }

  changecategories(id:string|null){
    this.selectedcategories.set(id);
    this.formAddCorporate.patchValue({CategoryId:id})

  }

  submit(){
    if(this.formAddCorporate.invalid){
      return this.formAddCorporate.markAllAsTouched();
    }
//     const data = {
//   Code: this.formAddCorporate.value.code,
//   Name: this.formAddCorporate.value.name,
//   NameAr: this.formAddCorporate.value.nameAr,
//   Address: this.formAddCorporate.value.address,
//   PhoneNumber: this.formAddCorporate.value.phoneNumber,
//   ContractStartDate: this.formAddCorporate.value.contractStartDate,
//   ContractEndDate: this.formAddCorporate.value.contractEndDate,
//   IsContractActive: this.formAddCorporate.value.isContractActive,
//   CanManageEmployees: this.formAddCorporate.value.canManageEmployees,
//   SendNewClientRequests: this.formAddCorporate.value.sendNewClientRequests,
//   CategoryId: this.selectedcategories(),
//   ContractTypeId: this.selectedContractType(),
//   HrEmployeeCode: this.formAddCorporate.value.hrEmployeeCode,
//   HrEmployeeName: this.formAddCorporate.value.hrEmployeeName
// };


 const formData = new FormData();

const formValue = this.formAddCorporate.value;

// formData.append('Code', formValue.code ?? '');
// formData.append('Name', formValue.Name ?? '');
// formData.append('NameAr', formValue.nameAr ?? '');
// formData.append('Address', formValue.address ?? '');
// formData.append('PhoneNumber', formValue.phoneNumber ?? '');
// formData.append('IsContractActive', this.IsContractActive);       // property مش موجودة
// formData.append('IsContractActive', this.formAddCorporate.value.isContractActive); 

// if (formValue.Icon instanceof File) {
//   formData.append('Icon', formValue.Icon);
// }

// formData.append('ContractStartDate', formValue.contractStartDate ?? '');
// formData.append('ContractEndDate', formValue.contractEndDate ?? '');

// formData.append('IsContractActive', String(formValue.IsContractActive));
// formData.append('CanManageEmployees', String(formValue.CanManageEmployees));
// formData.append('SendNewClientRequests', String(formValue.SendNewClientRequests));

// formData.append('CategoryId', formValue.CategoryId ?? '');
// formData.append('ContractTypeId', formValue.ContractTypeId ?? '');

// formData.append('HrEmployeeCode', formValue.hrEmployeeCode ?? '');
// formData.append('HrEmployeeName', formValue.hrEmployeeName ?? '');
const raw = this.formAddCorporate.getRawValue();
 Object.entries(raw).forEach(([key, value]) => {
    if (key === 'Icon') return;
    if (value === null || value === undefined || value === '') return;
    formData.append(key, String(value));
  });

  if (this.iconFile) {
    formData.append('Icon', this.iconFile, this.iconFile.name);
  }

  formData.forEach((v, k) => console.log(k, '=', v));



    
    this.allcorporate.addCorporate(formData).subscribe({
      next:(res)=>{
        console.log(res);
        this.formAddCorporate.reset();
        this.router.navigate(['/Companies-Management']);
        

        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }


}
