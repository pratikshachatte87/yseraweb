import { CanActivateFn } from '@angular/router';
import { LoaderService } from './loader.service';
import { Router } from '@angular/router';

export const loginGuard: CanActivateFn = (route, state) => {
  let ls = new LoaderService;
  let r = new Router;
  if (ls.isLogin == "yes") {
    return true;
  }
  else {
    r.navigate(['/Login']);
    return false;
  }
};
