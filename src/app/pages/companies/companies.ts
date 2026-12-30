
import { Component, computed, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Allcorporate } from '../../core/services/allcorporate';
import { Allcompanies } from '../../core/models/allcompanies';
import { CommonModule, DatePipe } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { CorporateSearchPipe } from '../../shared/pipes/corporate-search-pipe';

@Component({
  imports: [DatePipe, RouterLink, CommonModule, FormsModule, CorporateSearchPipe, ReactiveFormsModule],
  selector: 'app-companies',
  styleUrl: './companies.css',
  templateUrl: './companies.html',
})
export class Companies implements OnInit{
  constructor(private allcorporate:Allcorporate,private fb:FormBuilder){}
  corporate = signal<Allcompanies[]>([]);
  AllContract = signal<any[]>([]);
  AllCategories = signal<any[]>([]);
  selectedContractType = signal<string | null>(null);
  selectedCategories = signal<string | null>(null);
  pageIndex = signal<number>(1);
  pageSize = signal<number>(10);
  searchCorporate = signal<string>('');
  sortdirection = signal<number|null>(null);
  showDeleteModal = signal<boolean>(false)
  selectedCompany = signal<Allcompanies| null>(null);
  formdelete !:FormGroup;
  totalCount = signal<number>(0);
  totalPages = computed(() => Math.ceil(this.totalCount() / this.pageSize()));
  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));

  ngOnInit(): void {
    this.getAllCompanies();
    this.getcontract();
    this.getCategories();

    this.formdelete = this.fb.group({
      id:['',Validators.required],
      deletionReason:['']
    })
  }


  getAllCompanies(){
    this.allcorporate.getAllcorporate(this.pageIndex(), this.pageSize(), this.selectedContractType(),this.selectedCategories(),this.sortdirection()).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.corporate.set(res.content.items);
        this.totalCount.set(res.content.totalCount);
        console.log(this.corporate());
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

  goToPage(page: number) {
  if (page < 1 || page > this.totalPages() || page === this.pageIndex()) return;
  this.pageIndex.set(page);
  this.getAllCompanies();
}

  getcontract(){
    this.allcorporate.getAllContractTypes().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.AllContract.set(res.content)
      },
      error:(err)=>{
        console.log(err);       
      }
    })
  }

  changeContract(id:string|null){
    this.selectedContractType.set(id);
    this.getAllCompanies();
  }

  getCategories(){
    this.allcorporate.getAllCategories().subscribe({
      next:(res:any)=>{
        console.log(res);
        this.AllCategories.set(res.content)  
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

  changeCategories(id:string|null){
    this.selectedCategories.set(id);
    this.getAllCompanies();
  }

  changeAscending(direction:number){
    this.sortdirection.set(direction);
    this.getAllCompanies();

  }

  openModelDelete(id:string){
    const company = this.corporate().find(c=>c.id === id)
    if(!company)return;
    this.selectedCompany.set(company)
    this.showDeleteModal.set(true)
    this.formdelete.patchValue({
      id:id
    })
  }
  closeDeleteModal(){
    this.showDeleteModal.set(false)
    this.selectedCompany.set(null)

  }

 ConfirmDeletecorporate(){

    // if(this.formdelete.invalid){
    //   return this.formdelete.markAllAsTouched();
    // }
    this.allcorporate.deleteCorporate(this.formdelete.value).subscribe({
      next:(res)=>{
        console.log(res);
        this.formdelete.reset();
        this.closeDeleteModal();
        this.getAllCompanies();
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }
}
