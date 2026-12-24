import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { supabase } from "../supabase";

export const authGuard: CanActivateFn = async () => {
  const router = inject(Router);
  const { data, error } = await supabase.auth.getSession();

  if (error || !data.session) {
    return router.createUrlTree(['/login']);
  }

  return true;
}
