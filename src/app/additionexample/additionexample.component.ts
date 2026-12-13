import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-additionexample',
  imports: [ReactiveFormsModule],
  templateUrl: './additionexample.component.html',
  styleUrl: './additionexample.component.scss'
})
export class AdditionexampleComponent {
  
  result: number = 0;
  form = new FormGroup({
    num1: new FormControl('',Validators.required),
    num2: new FormControl('',Validators.required)
  });

  calculate(){
    this.result = Number(this.form.value.num1) + Number(this.form.value.num2);
  }
}
