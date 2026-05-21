import { Component } from '@angular/core';
import { IStudent } from '../../models/student.model';

@Component({
  selector: 'app-student',
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.css',
})
export class StudentComponent {
  students: IStudent[] = [
    {
      id: 1,
      name: 'Ahmed Ali',
      role: 'Angular & Web Dev',
      photoUrl: 'https://randomuser.me/api/portraits/men/32.jpg',
    },
    {
      id: 2,
      name: 'Sara Hassan',
      role: 'UI/UX & Figma',
      photoUrl: 'https://randomuser.me/api/portraits/women/44.jpg',
    },
    {
      id: 3,
      name: 'Youssef Nader',
      role: 'Python & Data Science',
      photoUrl: 'https://randomuser.me/api/portraits/men/65.jpg',
    },
  ];
}
