import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AboutComponent } from './about/about.component';
import { GallaryComponent } from './gallary/gallary.component';
import { ServicesComponent } from './services/services.component';
import { ContactComponent } from './contact/contact.component';
import { AdditionComponent } from './addition/addition.component';
import { StudentComponent } from './student/student.component';
import { AdditionexampleComponent } from './additionexample/additionexample.component';
import { LoginComponent } from './login/login.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { ApipracticeComponent } from './apipractice/apipractice.component';

export const routes: Routes = [
    {path:"",component:HomeComponent},
    {path:"about",component:AboutComponent},
    {path:"contact",component:ContactComponent},
    {path:"services",component:ServicesComponent},
    {path:"gallary",component:GallaryComponent},
    {path:"addition",component:AdditionComponent},
    {path:"student",component:StudentComponent},
    {path:"additionexample",component:AdditionexampleComponent},
    {path:"login",component:LoginComponent},
    {path:"dashboard", component:DashboardComponent},
    {path:"apipractice", component:ApipracticeComponent}
];
