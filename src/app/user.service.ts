import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private userName: string = 'pranav';
  constructor() { }

  getUserName(): string {
    return this.userName;
  }
  setUserName(name: string): void {
    this.userName = name;
  }
}
