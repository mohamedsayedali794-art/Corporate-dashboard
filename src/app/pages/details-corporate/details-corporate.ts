import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Allcorporate } from '../../core/services/allcorporate';
import { Allcompanies } from '../../core/models/allcompanies';
import { DatePipe } from '@angular/common';

@Component({
  imports: [RouterLink,DatePipe],
  selector: 'app-details-corporate',
  styleUrl: './details-corporate.css',
  templateUrl: './details-corporate.html',
})
export class DetailsCorporate implements OnInit{
  constructor(private allcorporate:Allcorporate,private activatedroute:ActivatedRoute){}
  corporateId!:string;
  SingalCorporate = signal<Allcompanies|null>(null);
  showModelUpdate =signal<boolean>(false);

  ngOnInit(): void {
    this.activatedroute.paramMap.subscribe((params)=>{
    this.corporateId = params.get('id')!;
    })
    this.getDetailsCorporate();
  }


  getDetailsCorporate(){
    this.allcorporate.getSingleCorporate(this.corporateId).subscribe({
      next:(res:any)=>{
        console.log(res);
        this.SingalCorporate.set(res.content)
        
      },
      error:(err)=>{
        console.log(err);
        
      }
    })
  }

  openUpdateModal(){

  }
}
