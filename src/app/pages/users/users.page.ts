import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-users',
  templateUrl: './users.page.html',
  styleUrls: ['./users.page.scss'],
  standalone: true,
  imports: [IonicModule ,CommonModule, FormsModule,ReactiveFormsModule]
})
export class UsersPage implements OnInit {

  constructor(private route:Router) { }

  ngOnInit() {
  }
  filter(){
    this.route.navigate(['/pages/filter']);
  }
logout(){
  this.route.navigate(['/pages/login']);
}
}
