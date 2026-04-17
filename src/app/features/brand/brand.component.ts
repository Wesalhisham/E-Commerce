import { Component, inject, OnInit, signal } from '@angular/core';
import { BrandService } from '../../core/services/brand.service';
import { Brand } from '../../core/models/product.interface';
import { RouterLink } from "@angular/router";
import {NgxPaginationModule} from 'ngx-pagination'; // <-- import the module

@Component({
  selector: 'app-brand',
  imports: [RouterLink , NgxPaginationModule],
  templateUrl: './brand.component.html',
  styleUrl: './brand.component.css',
})
export class BrandComponent implements OnInit{

  private readonly brandService=inject(BrandService);
  brandList=signal<Brand[]>([])
  cp= signal<number>(0)
  pageSize= signal<number>(0)
  total= signal<number>(0)

  ngOnInit(): void {
      this.getAllBrands()
  }

  getAllBrands():void{
    this.brandService.getAllBrends().subscribe({
      next:(res)=>{
        console.log(res.data)
        this.pageSize.set(res.metadata.limit)
        this.cp.set(res.metadata.currentPage)
        this.total.set(res.results)
        
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }

   pageChanged(num:number){
    this.brandService.getAllBrends(num).subscribe({
      next:(res)=>{
        console.log(res)
        this.brandList.set(res.data)
        this.pageSize.set(res.metadata.limit)
        this.cp.set(res.metadata.currentPage)
        this.total.set(res.results)
      },
      error:(err)=>{
        console.log(err)
      }
    })
  }
}
