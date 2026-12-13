import { Component } from '@angular/core';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule,CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  username:string='';
  password:string='';
  errorMessage:string='';

  constructor(private authService: AuthService, private router: Router) { }

  Verifylogin(){
    this.errorMessage = ''; // Clear previous error message

    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        // Handle successful login
        localStorage.setItem('token', response.token);
        this.router.navigate(['/dashboard']);
      },
      error: (error) => {
        // Handle login error
        this.errorMessage = 'Invalid username or password';
      }
    });
  }
}
