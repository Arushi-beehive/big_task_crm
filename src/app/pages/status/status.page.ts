import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

@Component({
  selector: 'app-status',
  templateUrl: './status.page.html',
  styleUrls: ['./status.page.scss'],
  standalone: true,
  imports: [IonicModule ,CommonModule, FormsModule,ReactiveFormsModule]
})
export class StatusPage implements OnInit {

  constructor(private route:Router) { }

  ngOnInit() {
  }
back(){
this.route.navigate(['/tabs/lead-detail']);
}
}
