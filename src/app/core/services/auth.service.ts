import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { UserData } from 'src/app/features/chat/interfaces/UserData';
import { environment } from 'src/environments/environment';
import { JwtDTO } from '../interfaces/JwtDto';
import { LoginUser } from '../interfaces/LoginUser';
import { NewUser } from '../interfaces/NewUser';
import { Provider } from '../interfaces/Provider';

export interface ConfirmationResponse {
  providerId: number;
  success: boolean;
  status: number;
  message: string;
}

@Injectable({
  providedIn: 'root'
})

export class AuthService {

  authURL = environment.authURL;

  constructor(
    private httpClient: HttpClient
  ){}

  public register(newUser: NewUser): Observable<any>{
    return this.httpClient.post<any>(this.authURL + 'new', newUser);
  }

  public login(loginUser: LoginUser): Observable<JwtDTO>{
    
    return this.httpClient.post<JwtDTO>(this.authURL + "", {...loginUser, user: loginUser.userName, password: loginUser.password});
  }

  public registreUserData(userData: UserData){
    return this.httpClient.post<any>('http://localhost:8092/auth/create', userData);
  }

  public registerProvider(provider: Provider){
    return this.httpClient.post<ConfirmationResponse>('https://localhost:7057/api/v1/Provider/create', provider);
  }
}
