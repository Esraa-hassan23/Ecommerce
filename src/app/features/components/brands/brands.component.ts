import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { BrandsService } from '../../../core/services/brands/brands.service';
import { Ibrands } from '../../../core/interfaces/ibrands.interface';

@Component({
  selector: 'app-brands',
  imports: [],
  templateUrl: './brands.component.html',
  styleUrl: './brands.component.scss'
})
export class BrandsComponent implements OnInit,OnDestroy {
  brandsData!:Ibrands[];
  brandsUnSub!:Subscription;
constructor(private _BrandsService:BrandsService){}

ngOnInit(): void {
  this._BrandsService.getAllBrands().subscribe({
    next:(res)=>
      {this.brandsData=res.data;
        console.log(this.brandsData)}
  })
}
ngOnDestroy(): void {
  this.brandsUnSub.unsubscribe();
}
}
