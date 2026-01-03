import { Component, EventEmitter, Input, Output } from '@angular/core';
import { OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-patient-alert',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './patient-alert.component.html',
  styleUrls: ['./patient-alert.component.css'],
})
export class PatientAlertComponent {
  count: number = 0;
  getCount!: any;
  constructor() {}

  ngOnInit() {
    this.getCount = localStorage.getItem('Count');
  }

  ngOnChanges() {
    this.count = this.getCount ? parseInt(this.getCount) : 0;
  }

  onInit() {
    console.log('You emmit a response on init ...');
    this.count++;
    localStorage.setItem('Count', `${this.count}`);
  }
}
