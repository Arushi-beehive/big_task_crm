import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-lead-detail',
  templateUrl: './lead-detail.page.html',
  styleUrls: ['./lead-detail.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, ReactiveFormsModule]
})
export class LeadDetailPage {

  constructor(private route:Router) { }
leads = [
  {
    title: 'Lead ID # 740',
    color: 'purple',
    status: 'Follow up',
    customer: 'Sanjeev Negi',
    for: 'Sale'
  },
  {
    title: 'Lead ID # 741',
    color: 'limegreen',
    status: 'New',
    customer: 'Chittaranjan Dasgupta',
    for: 'Rent'
  },
  {
    title: 'Lead ID # 742',
    color: 'limegreen',
    status: 'Converted',
    customer: 'Chittaranjan Dasgupta',
    for: 'Rent'
  }
];
user(){
    this.route.navigate(['/pages/users']);
  }
  filter(){
    this.route.navigate(['/pages/filter']);
  }
  logout(){
  this.route.navigate(['/pages/login']);
}
back(){
  this.route.navigate(['/tabs/dashboard']);
}
status(){
  this.route.navigate(['/pages/status']);
}
}
