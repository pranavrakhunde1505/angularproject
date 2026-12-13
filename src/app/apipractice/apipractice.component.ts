import { CommonModule } from '@angular/common';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-apipractice',
  imports: [FormsModule,CommonModule],
  templateUrl: './apipractice.component.html',
  styleUrl: './apipractice.component.scss'
})
export class ApipracticeComponent {
  apiUrl = 'http://localhost:3000/posts';
  token = '';
  responseData: any[]=[];

  id: number=0;
  name: string='';
  email: string='';
  address: string='';
  result: string='';

  constructor(private http: HttpClient, private cd: ChangeDetectorRef) {}
  
  getHeaders(){
    return new HttpHeaders({
      'Content-Type': 'application/json',
    });
  }

  //Get
  createProduct()
   {
    this.http.post(this.apiUrl, {
      "id": this.id,
      "name": this.name,
      "email": this.email,
      "address": this.address
    }, { headers: this.getHeaders() })
      .subscribe(res => {this.result = 'record addedd successfully';
         this.getUserDetails();
      });
      
   }

  // 
  findProduct(id: number) {
  this.http.get<any>(`${this.apiUrl}/${id}`).subscribe({
    next: (res) => {
   

      this.id = res.id;
      this.name = res.name;
      this.email = res.email;
      this.address = res.address;

      this.cd.detectChanges();   // force UI update
    },
    error: (err) => console.error(err)
  });
  }
  
   updateProduct()
   {
    this.http.put(`${this.apiUrl}/${this.id}`,{
    name: this.name,
    email: this.email,
    address: this.address
  },{headers: this.getHeaders()}).subscribe(res => { this.result = 'record modified successfully';
    this.getUserDetails();
   });
   }

   deleteProduct(id:number)
   {
    const confirmDelete = confirm(`Are you sure you want to delete record with ID ${id}?`);
    if(confirmDelete)
    {
    this.http.delete(`${this.apiUrl}/${id}`).subscribe(rres => {this.result = 'record deleted successfully';
      this.getUserDetails();
      this.cd.detectChanges();
    });
    }
   }

   getUserDetails() {
    this.http.get<any[]>(this.apiUrl)
    .subscribe({
      next: (res) => {
        this.responseData = res;
        this.cd.detectChanges();
      },
      error: (err) => console.error(err)
    });
  }


}
 