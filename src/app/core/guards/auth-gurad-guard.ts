import { CanActivateFn } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router'; 


export const authGuardGuard: CanActivateFn = (route, state) => {
  let _CookieService=inject(CookieService)
  let _Router = inject(Router)
  let _PLATFORM_ID = inject(PLATFORM_ID)
  if (isPlatformBrowser(_PLATFORM_ID)) {
    if (_CookieService.get('token')) {
      return true;
    } else {
     
      return _Router.parseUrl('login')
    }
  }
  else { return true; }
};