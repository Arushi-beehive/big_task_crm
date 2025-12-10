import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule,ReactiveFormsModule]
})
export class LoginPage implements OnInit {
 ngOnInit() {}
 loginForm = this.fb.group({
    mobileNumber: [
      '',
      [
        Validators.required,
        Validators.pattern(/^[0-9]{10}$/), // Only 10 digits allowed
      ],
    ],
  });

  constructor(private fb: FormBuilder,private route : Router) {}

  // Getter for easy access in HTML
  get mobileNumber() {
    return this.loginForm.get('mobileNumber');
  }

  // Clear the input
  clearNumber() {
    this.mobileNumber?.setValue('');
  }

  // Handle Send OTP
  sendOtp() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const number = this.mobileNumber?.value;
    alert(`✅ OTP sent to WhatsApp: +91 ${number}`);
    this.route.navigate(['/pages/otp']);
  }
}
