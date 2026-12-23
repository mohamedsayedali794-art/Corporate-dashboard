import { Component, OnInit, signal } from '@angular/core';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';
import { Allcorporate } from '../../core/services/allcorporate';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  imports: [RouterLink, ReactiveFormsModule, FormsModule, CommonModule],
  selector: 'app-update-corporate',
  styleUrl: './update-corporate.css',
  templateUrl: './update-corporate.html',
})
export class UpdateCorporate implements OnInit {
  constructor(
    private activatedRoute: ActivatedRoute,
    private allcorporate: Allcorporate,
    private fb: FormBuilder,
    private router: Router,
  ) {}
  corporateId = signal<string>('');
  formUpdate!: FormGroup;
  allCategories = signal<any[]>([]);
  ContractType = signal<any[]>([]);
  selectedIconFile: File | null = null;
  iconPreview = signal<string | null>(null);
  iconFile: File | null = null;

  ngOnInit(): void {
    this.formUpdate = this.fb.group({
      Id: ['', Validators.required],
      Code: ['', Validators.required],
      Name: ['', Validators.required],
      NameAr: ['', Validators.required],
      Address: ['', Validators.required],
      Icon: [null],
      PhoneNumber: ['+2', Validators.required],
      ContractTypeId: [null as string | null, Validators.required],
      ContractStartDate: ['', Validators.required],
      ContractEndDate: ['', Validators.required],
      HrEmployeeName: [''],
      HrEmployeeCode: [''],
      IsContractActive: [false],
      CanManageEmployees: [false],
      SendNewClientRequests: [false],
      CategoryId: [null as string | null, Validators.required],
    });

    this.activatedRoute.paramMap.subscribe((params) => {
      const id = params.get('id');

      if (id) {
        this.corporateId.set(id);
        this.getsingleCorporate();
      }
    });
    this.getAllCategory();
    this.getAllContract();
  }

  getAllCategory() {
    this.allcorporate.getAllCategories().subscribe({
      next: (res: any) => {
        console.log(res);
        this.allCategories.set(res.content);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getAllContract() {
    this.allcorporate.getAllContractTypes().subscribe({
      next: (res: any) => {
        console.log(res);
        this.ContractType.set(res.content);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  getsingleCorporate() {
    this.allcorporate.getSingleCorporate(this.corporateId()).subscribe({
      next: (res: any) => {
        console.log(res);
        const corporate = res.content;
        this.iconPreview.set(corporate.icon);
        this.formUpdate.patchValue({
          Id: corporate.id,
          Code: corporate.code,
          Name: corporate.name,
          NameAr: corporate.nameAr,
          Address: corporate.address,
          PhoneNumber: corporate.phoneNumber,
          ContractTypeId: corporate.contractTypeId,
          CategoryId: corporate.categoryId,
          ContractStartDate: corporate.contractStartDate?.substring(0, 10),
          ContractEndDate: corporate.contractEndDate?.substring(0, 10),
          HrEmployeeName: corporate.hrEmployeeName,
          HrEmployeeCode: corporate.hrEmployeeCode,
          IsContractActive: corporate.isContractActive,
          CanManageEmployees: corporate.canManageEmployees,
          SendNewClientRequests: corporate.sendNewClientRequests,
        });
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  get f() {
    return this.formUpdate.controls;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    this.selectedIconFile = file;
    this.iconFile = file;

    this.formUpdate.patchValue({ Icon: file });

    this.iconPreview.set(URL.createObjectURL(file));
    // const input = event.target as HTMLInputElement;
    // if (input.files && input.files.length > 0) {
    //   this.selectedIconFile = input.files[0];
    //   this.formUpdate.patchValue({ Icon: this.selectedIconFile });
    // }
    // const file = input.files?.[0] ?? null;

    // this.iconFile = file;
    //  this.iconPreview.set(
    //   URL.createObjectURL(this.iconFile)
    // );

    // if (file) {
    //   const reader = new FileReader();
    //   reader.onload = () => this.iconPreview.set(reader.result as string);
    //   reader.readAsDataURL(file);
    // } else {
    //   this.iconPreview.set(null);
    // }
  }

  submit() {
    if (this.formUpdate.invalid) {
      Object.keys(this.formUpdate.controls).forEach((key) => {
        const control = this.formUpdate.get(key);

        if (control?.invalid) {
          console.log(key, control.errors, control.value);
        }
      });
      return this.formUpdate.markAllAsTouched();
    }
    const formData = new FormData();
    const formValue = this.formUpdate.value;
    formData.append('Id', this.corporateId());
    // formData.append('Code', formValue.Code ?? '');
    // formData.append('Name', formValue.Name ?? '');
    // formData.append('NameAr', formValue.NameAr ?? '');
    // formData.append('Address', formValue.Address ?? '');
    // formData.append('PhoneNumber', formValue.PhoneNumber ?? '');
    // formData.append('ContractStartDate', formValue.contractStartDate ?? '');
    // formData.append('ContractEndDate', formValue.contractEndDate ?? '');

    // formData.append('IsContractActive', String(formValue.IsContractActive));
    // formData.append('CanManageEmployees', String(formValue.CanManageEmployees));
    // formData.append('SendNewClientRequests', String(formValue.SendNewClientRequests));

    // formData.append('CategoryId', formValue.CategoryId ?? '');
    // formData.append('ContractTypeId', formValue.ContractTypeId ?? '');

    // formData.append('HrEmployeeCode', formValue.hrEmployeeCode ?? '');
    // formData.append('HrEmployeeName', formValue.hrEmployeeName ?? '');
    const raw = this.formUpdate.getRawValue();
    Object.entries(raw).forEach(([key, value]) => {
      if (key === 'Icon') return;
      if (value === null || value === undefined || value === '') return;
      formData.append(key, String(value));
    });

    if (this.iconFile) {
      formData.append('Icon', this.iconFile, this.iconFile.name);
    }

    formData.forEach((v, k) => console.log(k, '=', v));

    this.allcorporate.UpdateSingleCorporate(formData).subscribe({
      next: (res) => {
        console.log(res);
        this.formUpdate.reset();
        this.router.navigate(['/Companies-Management']);
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
