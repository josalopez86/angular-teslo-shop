import { inject } from '@angular/core';
import { CanMatchFn, Route, Router, UrlSegment } from '@angular/router';
import { AuthService } from '@auth/services/auth.service';
import { firstValueFrom } from 'rxjs';
import { User } from '../interfaces/user.interface';

export const IsAdminGuard: CanMatchFn = async (
  route: Route,
  segments: UrlSegment[]
) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  await firstValueFrom( authService.checkStatus());

  if(authService.isAdmin())
  {
    return true;
  }

  router.navigateByUrl("/");
  return false;
}
