import { Routes } from '@angular/router';
import { AuthLayoutComponent } from './core/layouts/auth-layout/auth-layout.component';
import { LoginComponent } from './core/components/login/login.component';
import { RegisterComponent } from './core/components/register/register.component';
import { MainLayoutComponent } from './core/layouts/main-layout/main-layout.component';
import { HomeComponent } from './features/components/home/home.component';
import { BrandsComponent } from './features/components/brands/brands.component';
import { CategoriesComponent } from './features/components/categories/categories.component';
import { CartComponent } from './features/components/cart/cart.component';
import { ProductsComponent } from './features/components/products/products.component';
import { NotfoundComponent } from './features/components/notfound/notfound.component';
import { authGuardGuard } from './core/guards/auth-gurad-guard';

export const routes: Routes = [

    {
        path: '', component: AuthLayoutComponent, children: [
            { path: '', redirectTo: 'login', pathMatch: 'full' },
            { path: 'login', component: LoginComponent, title: 'login' },
            { path: 'register', loadComponent: () => import('./core/components/register/register.component').then((c) => c.RegisterComponent), title: 'register' },
            { path: 'forget-password', loadComponent: () => import('./core/components/forget-password/forget-password.component').then((c) => c.ForgetPasswordComponent), title: 'forget-Password' },

        ],
    },

    {
        path: '', component: MainLayoutComponent, canActivate: [authGuardGuard], children: [
            { path: 'home', component: HomeComponent, title: 'home' },
            { path: 'products', loadComponent: () => import('./features/components/products/products.component').then((c) => c.ProductsComponent), title: 'products' },
            { path: 'productsdetails/:p_id', loadComponent: () => import('./features/components/getspecificproduct/getspecificproduct.component').then((c) => c.GetSpecificProductComponent), title: 'products-details' },
            { path: 'brands', loadComponent: () => import('./features/components/brands/brands.component').then((c) => c.BrandsComponent), title: 'Brands' },
            { path: 'allorders', loadComponent: () => import('./features/components/allorders/allorders.component').then((c) => c.AllordersComponent), title: 'allorders' },
            { path: 'cart', loadComponent: () => import('./features/components/cart/cart.component').then((c) => c.CartComponent), title: 'Cart' },
            { path: 'checkout/:c_id', loadComponent: () => import('./features/components/checkout/checkout.component').then((c) => c.CheckoutComponent), title: 'Check Out' },
            { path: 'categories', loadComponent: () => import('./features/components/categories/categories.component').then((c) => c.CategoriesComponent), title: 'Categories' },
            { path: 'checkout', loadComponent: () => import('./features/components/checkout/checkout.component').then((c) => c.CheckoutComponent), title: 'CheckOut' },
            { path: 'wishlist', loadComponent: () => import('./features/components/wishlist/wishlist.component').then((c) => c.WishlistComponent), title: 'WishList' },


            { path: '**', component: NotfoundComponent, title: 'error 404' },

        ],
    },


];
