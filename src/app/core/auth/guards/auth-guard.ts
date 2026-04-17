import { isPlatformBrowser } from '@angular/common';
import { inject, PLATFORM_ID } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import e from 'express';

export const authGuard: CanActivateFn = (route, state) => {
   const router=inject(Router)
   const pLATFORM_ID=inject(PLATFORM_ID)
  // orders - wishlist - cart - checkout
 
 if(isPlatformBrowser(pLATFORM_ID)){
   if(localStorage.getItem('freshToken')){
    return true
  }
  else{
    return router.parseUrl('/login')
  }
 }

  return true;
};
