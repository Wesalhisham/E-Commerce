import { Component } from '@angular/core';
import { SliderComponent } from './componant/slider/slider.component';
import { CategoryHomeComponent } from './componant/category-home/category-home.component';
import { ProductComponent } from './componant/product/product.component';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-home',
  imports: [SliderComponent, CategoryHomeComponent, ProductComponent, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {}
