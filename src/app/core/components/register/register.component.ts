import { Component } from '@angular/core';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-register',
  imports: [ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  signupForm: FormGroup = new FormGroup({
    name: new FormControl(null,[Validators.required,Validators.minLength(3),Validators.maxLength(15)]),
    email: new FormControl(null,[Validators.required,Validators.email]),
    password: new FormControl(null,[Validators.required,Validators.pattern(/^[a-z]{6,}[0-9]{3,}$/)]),
    rePassword: new FormControl(null,Validators.required),
    phone: new FormControl(null,[Validators.required,Validators.pattern(/^01[0125][0-9]{8}$/)])

  },this.compare)

  compare(fGroup:AbstractControl){

    if(fGroup.get('password')?.value === fGroup.get('rePassword')?.value){
return null;
  }else{return {misMatch:true};}
}
msgError!:string;
spin:boolean= false;
constructor(private _AuthService:AuthService , 
  private _Router:Router
){}
  signup():void{

    if(this.signupForm.invalid){
      this.signupForm.setErrors({misMatch:true});
this.signupForm.markAllAsTouched();
    }
    else{
    this.spin=true
this._AuthService.sendData(this.signupForm.value).subscribe(
  {next:(res)=>  
    {this.spin=false
this._Router.navigate(['/login'])
    } ,
    error:(err)=> {this.msgError = err.error.message;
      this.spin=false

    } 
    
  }
)

    }
  }
}
