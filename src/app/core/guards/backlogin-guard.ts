import { CanActivateFn } from '@angular/router';

export const backloginGuard: CanActivateFn = (route, state) => {
  return true;
};
