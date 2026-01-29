import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-emi-calculator',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './emi-calculator.html',
  styleUrl: './emi-calculator.css',
})
export class EmiCalculator {
  loanAmount!: number;
  interestRate!: number;
  tenure!: number;
  emi!: number;

  calculateEMI() {
    const r = this.interestRate / (12 * 100);
    const n = this.tenure * 12;

    this.emi =
      (this.loanAmount * r * Math.pow(1 + r, n)) /
      (Math.pow(1 + r, n) - 1);
  }
}
