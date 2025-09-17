import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CookieService } from 'ngx-cookie-service';
import { AuthService } from '../../services/auth/auth.service';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {

  private readonly _AuthService = inject(AuthService)
  private readonly _Router = inject(Router)
  private readonly _CookieService = inject(CookieService)

  loginForm: FormGroup = new FormGroup({
    email: new FormControl(null, [Validators.required, Validators.email]),
    password: new FormControl(null, [Validators.required, Validators.pattern(/^[a-z]{6,}[0-9]{3,}$/)]),
  })
  spin = false;
  msgError!: string

  login() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched()
    }
    else {
      this.spin = true
      // console.log(this.loginForm)
      this._AuthService.loginData(this.loginForm.value).subscribe(
        {
          next: (res) => {
            // console.log(res)
            this.spin = false;
            this._Router.navigate(['/home'])
            //save token
            this._CookieService.set('token', res.token)

            //decode token
            this._AuthService.tokenDecode()
          }
          ,
          error: (err) => {
           
            this.msgError = err.error.message;
            this.spin = false;
          }
        }
      )
    }
  }

  forgetMypass() {
    this._Router.navigate(['/forget-password']);
    console.log('ff')
  }

}
