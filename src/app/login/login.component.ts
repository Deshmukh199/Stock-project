import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginData = {
    userId: '',
    password: ''
  };

  constructor(private router: Router) {}

  onLogin() {
    if (this.loginData.userId === 'user' && this.loginData.password === 'pass@123') {
      console.log('✅ Login successful:', this.loginData);
      // Redirect to dashboard
      this.router.navigate(['/dashboard']);
    } else {
      alert('❌ Invalid username or password');
    }
  }
}
