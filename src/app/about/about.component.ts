import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss'
})
export class AboutComponent {
    isLoggedIn: boolean = true;
    role = 'admin';

    courses = ['Angular', 'React', 'Vue', 'Node.js'];
    toggleLoginStatus(){
      this.isLoggedIn = !this.isLoggedIn;
    }

    changeRole(r:string){
      this.role = r;
    }
}
