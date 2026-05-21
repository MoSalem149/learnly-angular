import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentComponent } from '../student/student';

@Component({
  selector: 'app-home',
  imports: [StudentComponent, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent {}
