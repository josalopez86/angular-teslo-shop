import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from "@angular/router";
import { AuthService } from '@auth/services/auth.service';

@Component({
  selector: 'app-login-page',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './login-page.html',
})
export class LoginPage {
  private _fb = inject(FormBuilder);
  private _authService = inject(AuthService);
router = inject(Router);

  hasError = signal(false);
  isPosting = signal(false);
  myForm = this._fb.group({
    email:["", [Validators.required, Validators.email]],
    password:["", [Validators.required, Validators.minLength(6)]]
  });

  onSubmit(){
    if(!this.myForm.valid){
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 2000);
      return;
    }
    const{email="", password="" } = this.myForm.value;

    this._authService.login(email!, password!)
    .subscribe((isAuthenticated)=>{
      if(isAuthenticated){
        this.router.navigateByUrl("/");
        return;
      }
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 2000);
    });
  }
}
