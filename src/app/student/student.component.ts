import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-student',
  imports: [FormsModule],
  templateUrl: './student.component.html',
  styleUrl: './student.component.scss'
})
export class StudentComponent {

  //model object to hold student data
  student = {
    name:'',
    gender: 0,
    isActive: false,
    course: '',
    skills: [] as string[]
  };

  result: string = '';

  onSubmit(form: any){
    this.result = `Name: ${this.student.name}, 
    Gender: ${this.student.gender}, 
    Active: ${this.student.isActive},
    Course: ${this.student.course},
    Skills: ${this.student.skills.join(', ')}
    `;
  }
}
