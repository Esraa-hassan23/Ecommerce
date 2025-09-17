import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { CategoryService } from '../../../core/services/categories/categories.service';
import { Icategories } from '../../../core/interfaces/icategories.interface';

@Component({
  selector: 'app-categories',
  imports: [],
  templateUrl: './categories.component.html',
  styleUrl: './categories.component.scss'
})
export class CategoriesComponent implements OnInit , OnDestroy {
constructor(private _CategoryService:CategoryService){}
CategoryData!:Icategories[];
categoryUnSub!:Subscription

ngOnInit(){
 this.categoryUnSub = this._CategoryService.getAllCategories().subscribe(
    {
      next:(res)=>{
        this.CategoryData=res.data
      }
    }
  )
}

ngOnDestroy(){
this.categoryUnSub.unsubscribe();
}

getCategory(c_id:string){
  this._CategoryService.getSpecificCategory(c_id).subscribe(
    {
      next:(res)=>{
      }
        }
  )
}


}
