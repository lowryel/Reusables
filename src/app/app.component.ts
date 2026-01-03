import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormBuilder, FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, FormsModule, ReactiveFormsModule, RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css'],
})
export class AppComponent {
  @Output() onNavigate = new EventEmitter<string>();
  @Input() title: string = 'Patient Alert';

  name = new FormControl('');

  ngOnInit() {
    this.setupTestform();
  }

  setupTestform() {}
}
