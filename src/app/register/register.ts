import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  user = {
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  };
constructor(private route:Router) {

}
  register() {
    if (this.user.password !== this.user.confirmPassword) {
      alert('Passwords do not match');
 this.route.navigateByUrl('/dashboard')
      return;






    sessionStorage.setItem('user', JSON.stringify(this.user));
    alert('Registration Successful');
  }
}
}
