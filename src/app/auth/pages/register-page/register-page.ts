import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '@auth/services/auth.service';

@Component({
  selector: 'app-register-page',
  imports: [ReactiveFormsModule],
  templateUrl: './register-page.html',
})
export class RegisterPage {
  private _fb = inject(FormBuilder);
  private _authService = inject(AuthService);
router = inject(Router);

  hasError = signal(false);
  isPosting = signal(false);
  myForm = this._fb.group({
    fullName:["Jose Alberto", [Validators.required, Validators.minLength(5)]],
    email:["test4@google.com", [Validators.required, Validators.email]],
    password:["Abc123", [Validators.required, Validators.minLength(5)]]
  });

  onSubmit(){
    if(!this.myForm.valid){
      this.hasError.set(true);
      setTimeout(() => {
        this.hasError.set(false);
      }, 2000);
      console.log(this.myForm);
      return;
    }
    const{email="", password="", fullName = "" } = this.myForm.value;

    this._authService.register(email!, password!, fullName!)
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
