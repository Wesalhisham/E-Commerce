import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../../core/services/product.service';
import { Category, Product } from '../../../core/models/product.interface';
import { CardComponent } from "../../../shared/ui/card/card.component";
import { CategoriesService } from '../../../core/services/categories.service';

@Component({
  selector: 'app-catg-products',
  imports: [RouterLink, CardComponent],
  templateUrl: './catg-products.component.html',
  styleUrl: './catg-products.component.css',
})
export class CatgProductsComponent {
  private readonly productService=inject(ProductService);
  private readonly categoriesService=inject(CategoriesService);
  private readonly activatedRoute=inject(ActivatedRoute);

  productList = signal<Product[]>([]);
  catgList = signal<Category[]>([]);
  CatgId=signal<string>('')

ngOnInit(): void {
  this.activatedRoute.paramMap.subscribe((param) => {
    this.CatgId.set( param.get('id')!)
    this.getAllProduct(this.CatgId());
  });
  this.getAllCatg()
}

getAllProduct(Id: string): void {
  this.productService.getCategProduct(Id).subscribe({
    next: (res) => {
      this.productList.set(res.data);
    },
    error: (err) => {
      console.log(err);
    }
  });
}

getAllCatg(){
  this.categoriesService.getAllCategories().subscribe({
    next: (res) => {
      this.catgList.set(res.data);
    },
    error: (err) => {
      console.log(err);
    }
  });

}
}
