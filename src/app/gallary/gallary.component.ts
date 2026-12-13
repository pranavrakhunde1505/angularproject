import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ReversePipe } from '../reverse.pipe';
import { UsdtoinrpipePipe } from '../usdtoinrpipe.pipe';
import { FormsModule} from '@angular/forms';

@Component({
  selector: 'app-gallary',
  imports: [CommonModule, ReversePipe, UsdtoinrpipePipe, FormsModule],
  templateUrl: './gallary.component.html',
  styleUrl: './gallary.component.scss'
})
export class GallaryComponent {
     name:string = 'Welcome to Angular 21';
     today: Date = new Date();
     value: number = 56.78978;

     USDFromUser: number = 0;
}
