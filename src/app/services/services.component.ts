import { Component } from '@angular/core';
import { UserService } from '../user.service';
import { ProductService } from './product.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-services',
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.scss'
})
export class ServicesComponent {
   name:string ='';
   products: any[] = [];
   constructor(private userService: UserService, private productService: ProductService) { 
    this.name = this.userService.getUserName();
    
    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });
   }

   changeUserName() {
    this.userService.setUserName('mauli');
    this.name = this.userService.getUserName();
   }
}
