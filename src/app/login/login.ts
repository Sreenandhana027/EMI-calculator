import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email = '';
  password = '';

  constructor(private router: Router) {}

  login() {
    const storedUser = sessionStorage.getItem('user');

    if (!storedUser) {
      alert('Please register first');
      return;
    }

    const user = JSON.parse(storedUser);

    if (this.email === user.email && this.password === user.password) {
      alert('Login Successful');
      this.router.navigate(['/emi']);
    } else {
      alert('Invalid credentials');
    }

  }
}
