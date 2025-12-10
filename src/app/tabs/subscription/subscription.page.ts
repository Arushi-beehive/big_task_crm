import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-subscription',
  templateUrl: './subscription.page.html',
  styleUrls: ['./subscription.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class SubscriptionPage {

  constructor(private route:Router) { }

 user(){
    this.route.navigate(['/pages/users']);
  }
  filter(){
    this.route.navigate(['/pages/filter']);
  }
  logout(){
  this.route.navigate(['/pages/login']);
}
}
