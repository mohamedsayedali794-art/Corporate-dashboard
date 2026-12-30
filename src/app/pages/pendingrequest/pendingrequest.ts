import { CommonModule } from '@angular/common';
import { Requestpending } from './../../core/services/requestpending';
import { Component, computed, OnInit, signal } from '@angular/core';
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
  sortdirection = signal<number|null>(null);
  pageIndex = signal<number>(1);
  pageSize = signal<number>(10);
  totalCount = signal<number>(0);
  totalPages = computed(() => Math.ceil(this.totalCount() / this.pageSize()));
  pages = computed(() => Array.from({ length: this.totalPages() }, (_, i) => i + 1));


  ngOnInit(): void {
  const saved = localStorage.getItem('user');
  this.user = saved ? JSON.parse(saved) : null;
  console.log('User:', this.user);
  console.log('Corporate ID:', this.user?.corporateId);
  this.getAllPending();
  }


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
    this.requestpending.getPendingRequest(this.pageIndex(), this.pageSize(),this.sortdirection()).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.formClient.set(res.content.items);
        this.totalCount.set(res.content.totalCount);
        console.log(this.formClient());
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })

  }

  changeAscending(direction:number){
    this.sortdirection.set(direction);
    this.getAllPending();


  }


goToPage(page: number) {
  if (page < 1 || page > this.totalPages() || page === this.pageIndex()) return;
  this.pageIndex.set(page);
  this.getAllPending();
}


}
