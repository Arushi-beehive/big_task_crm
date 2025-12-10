import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-otp',
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule],
  templateUrl: './otp.page.html',
  styleUrls: ['./otp.page.scss']
})
export class OtpPage {
  otp: string[] = ['', '', '', '', '', ''];
  timer: number = 30;
  interval: any;
  isResendEnabled: boolean = false;

  constructor(private toastCtrl: ToastController,private route:Router) {}

  ngOnInit() {
    this.startTimer();
  }

  // move focus automatically
 
  async verifyOtp() {
    // const enteredOtp = this.otp.join('');
    // if (enteredOtp.length !== 6) {
    //   const toast = await this.toastCtrl.create({
    //     message: 'Please enter all 6 digits.',
    //     duration: 2000,
    //     color: 'danger'
    //   });
    //   toast.present();
    //   return;
    // }

    // const toast = await this.toastCtrl.create({
    //   message: 'OTP verified successfully 🎉',
    //   duration: 2000,
    //   color: 'success'
    // });
    // toast.present();
       this.route.navigate(['/pages/profile']);
  }

  resendOtp() {
    this.otp = ['', '', '', '', '', ''];
    this.isResendEnabled = false;
    this.timer = 30;
    this.startTimer();
  }

  startTimer() {
    this.interval = setInterval(() => {
      if (this.timer > 0) {
        this.timer--;
      } else {
        this.isResendEnabled = true;
        clearInterval(this.interval);
      }
    }, 1000);
  }
}
