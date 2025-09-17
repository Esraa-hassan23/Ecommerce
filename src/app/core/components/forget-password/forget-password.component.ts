import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth/auth.service';



@Component({
  selector: 'app-forget-password',

  imports: [ReactiveFormsModule],
templateUrl: './forget-password.component.html',
  styleUrl: './forget-password.component.scss'
})
export class ForgetPasswordComponent {
  
userEmail:string='';
private _AuthService=inject(AuthService)
   forgetMyPass:FormGroup=new FormGroup({
    email:new FormControl(null,[Validators.required,Validators.email])
  })
  
  isVerified(){
    if(this.forgetMyPass.valid){
console.log('tmam')
this._AuthService.forgetPassword(this.userEmail).subscribe({
  next:(res)=>{
    console.log(res)
  }
})
    }
  }
  

}
