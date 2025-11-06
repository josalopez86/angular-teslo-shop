import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { AuthResponse } from '@auth/interfaces/auth-response.interface';
import { User } from '@auth/interfaces/user.interface';
import { tap, Observable, catchError, of, map } from 'rxjs';
import { environment } from 'src/environments/environment';
import { rxResource } from '@angular/core/rxjs-interop';


type AuthStatus = 'checking'|'authenticated'|"not-authenticated";
const baseUrl = environment.BASE_URL;
const tokenKey = "LOGIN-TOKEN";

@Injectable({providedIn: 'root'})
export class AuthService {
  private _authStatus = signal<AuthStatus>("checking");
  private _user = signal<User|null>(null);
  private _token = signal<string|null>(localStorage.getItem(tokenKey));

  private http = inject(HttpClient);

  checkStatusResource = rxResource({
    stream:()=> this.checkStatus()
  });


  authStatus = computed<AuthStatus>(() => {
      if(this._authStatus() ==="checking") return "checking";

      if(this._user()) return "authenticated";

      console.log("not-authenticated");
      return "not-authenticated";
    });

    user = computed<User|null>(()=> this._user());
    token = computed<string|null>(()=> this._token());
    isAdmin =  computed(()=>{
      return this._user()?.roles.includes("admin") ?? false;
    });

  login(email: string, password:string): Observable<boolean>{
      const url = `${baseUrl}/auth/login`;

      return this.http.post<AuthResponse>(url, {
        email: email,
        password: password
      })
      .pipe(
        map((resp) =>this.handleAuthSuccess(resp)),
        catchError((error) => this.handleAuthError(error))
        );
  }

  checkStatus(): Observable<boolean>{
    const url = `${baseUrl}/auth/check-status`;
    const token = localStorage.getItem(tokenKey);

    if(!token) {
      this.logout();
      return of(false);
    }

    return this.http.get<AuthResponse>(url, {
      // headers:{
      //   Authorization: `Bearer ${token}`
      // }

    })
    .pipe(
        map((resp) => this.handleAuthSuccess(resp)),
        catchError((error) => this.handleAuthError(error))
        );
  }

  logout(){
    this._authStatus.set("not-authenticated");
    this._user.set(null);
    this._token.set(null);

    localStorage.removeItem(tokenKey);
  }

  register(email: string, password:string, fullName: string): Observable<boolean>{
      const url = `${baseUrl}/auth/register`;

      return this.http.post<AuthResponse>(url, {
        email: email,
        password: password,
        fullName: fullName
      })
      .pipe(
        map((resp) =>this.handleAuthSuccess(resp)),
        catchError((error) => this.handleAuthError(error))
        );
  }

  private handleAuthSuccess( {token, user}: AuthResponse){
    this._authStatus.set("authenticated");
    this._user.set(user);
    this._token.set(token);
    localStorage.setItem(tokenKey, token);
    return true;
  }

  private handleAuthError(error: any){
    this.logout();
    return of(false);
  }

}
