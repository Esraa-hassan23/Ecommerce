import { Component, OnDestroy, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PaymentService } from '../../../core/services/payment/payment.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-checkout',
  imports: [ReactiveFormsModule],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent implements OnInit  {

  checkoutDestroy!:Subscription;


detailsForm:FormGroup=new FormGroup({
  details:new FormControl(null,[Validators.required,Validators.minLength(3)]),
  phone:new FormControl(null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)]),
  city:new FormControl(null,[Validators.required,Validators.minLength(3)])
})
constructor(private _PaymentService:PaymentService,private _ActivatedRoute:ActivatedRoute ,
  private _Router:Router
){}

cartId!:string;

ngOnInit(): void {
  this._ActivatedRoute.paramMap.subscribe({
    next:(param)=>{
    this.cartId =  param.get('c_id') !
    }
  })


}



detailsSubmit(){
if(this.detailsForm.valid){

  this._PaymentService.CheckoutSession(this.cartId,this.detailsForm.value).subscribe(
    {
      next:(res)=>{
        
        if(res.status == 'success'){
          window.open(res.session.url,'_self')
        }if(res.success_url){
          this._Router.navigate(['/allorders'])
        }else if(res.cancel_url){
          this._Router.navigate(['/cart'])
        }
      }
    }
  )
}
}

  

}
