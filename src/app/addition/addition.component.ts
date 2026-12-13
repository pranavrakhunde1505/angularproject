import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-addition',
  imports: [FormsModule],
  templateUrl: './addition.component.html',
  styleUrl: './addition.component.scss'
})
export class AdditionComponent {
  num1: number = 0;
  num2: number = 0;
  result: number = 0;

  addNumbers(){
    this.result = this.num1 + this.num2;
  }

  subtractNumbers(){
    this.result = this.num1 - this.num2;
  }

  multiplyNumbers(){
    this.result = this.num1 * this.num2;
  }

  divideNumbers(){
    if(this.num2 !== 0){
      this.result = this.num1 / this.num2;
    } else {
      alert("Cannot divide by zero");
    }
  }
}
