import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth-guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component').then(c => c.HomeComponent),
    title: 'Home'
  },
  {
    path: 'shop',
    loadComponent: () =>
      import('./features/shop/shop.component').then(c => c.ShopComponent),
    title: 'Shop'
  },
  {
    path: 'brand',
    loadComponent: () =>
      import('./features/brand/brand.component').then(c => c.BrandComponent),
    title: 'Brands'
  },
  {
    path: 'brand-Products/:id/:name/:image',
    loadComponent: () =>
      import('./features/brand/brand-products/brand-products.component').then(c => c.BrandProductsComponent),
    title: 'Products `s Brand'
  },
  {
    path: 'cart',
    loadComponent: () =>
      import('./features/cart/cart.component').then(c => c.CartComponent),
    title: 'Cart',
    canActivate:[authGuard]
  },
  {
    path: 'categories',
    loadComponent: () =>
      import('./features/categories/categories.component').then(c => c.CategoriesComponent),
    title: 'Categories'
  },
    {path: 'categoryDetailes/:id/:slug',
    loadComponent: () =>
      import('./features/category-detailes/category-detailes.component').then(c=>c.CategoryDetailesComponent),
    title: 'Category Detailes'
  },
    {path: 'categoryProduct/:id',
    loadComponent: () =>
      import('./features/category-detailes/catg-products/catg-products.component').then(c=>c.CatgProductsComponent),
    title: 'Category Products'
  },
  {
    path: 'checkout/:id',
    loadComponent: () =>
      import('./features/checkout/checkout.component').then(c => c.CheckoutComponent),
    title: 'Checkout',
    canActivate:[authGuard]

  },
  {
    path: 'forget',
    loadComponent: () =>
      import('./features/forget/forget.component').then(c => c.ForgetComponent),
    title: 'Forget Password'
  },
  {
    path: 'login',
    loadComponent: () =>
      import('./features/login/login.component').then(c => c.LoginComponent),
    title: 'Login'
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/register/register.component').then(c => c.RegisterComponent),
    title: 'Register'
  },
  {
    path: 'allorders',
    loadComponent: () =>
      import('./features/orders/orders.component').then(c => c.OrdersComponent),
    title: 'My Orders',
    canActivate:[authGuard]
  },
  {
    path: 'detailes/:id/:slug',
    loadComponent: () =>
      import('./features/product-ditails/product-ditails.component').then(c => c.ProductDitailsComponent),
    title: 'Product Details'
  },
  {
    path: 'wishList',
    loadComponent: () =>
      import('./features/wish-list/wish-list.component').then(c => c.WishListComponent),
    title: 'Wishlist',
    canActivate:[authGuard]
  },
  {
    path: '**',
    loadComponent: () =>
      import('./features/not-found/not-found.component').then(c => c.NotFoundComponent),
    title: 'Page Not Found'
  }
];