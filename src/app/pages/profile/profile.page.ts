import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonicModule ,CommonModule, FormsModule,ReactiveFormsModule]
})
export class ProfilePage implements OnInit {

  ngOnInit() {
  }
 userForm: FormGroup;

  constructor(private fb: FormBuilder, private route:Router) {
    this.userForm = this.fb.group({
      realEstate: [''],
      name: [''],
      phone: [''],
      email: [''],
      address: [''],
      country: [''],
      state: [''],
      city: [''],
    });
  }

  onSubmit() {
    console.log(this.userForm.value);
     this.route.navigate(['/tabs/lead']);
  }
}
