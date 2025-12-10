import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';


@Component({
  selector: 'app-display',
  templateUrl: './display.page.html',
  styleUrls: ['./display.page.scss'],
  standalone: true,
  imports: [IonicModule ,CommonModule, FormsModule,ReactiveFormsModule]
})
export class DisplayPage implements OnInit {

  constructor(private route:Router) { }

  ngOnInit() {
  }

  back(){

  }
}
