import { AfterViewInit, Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Dropdown, initFlowbite } from 'flowbite';
import { Auth } from '../../../core/services/auth';

@Component({
  imports: [RouterLink],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar implements AfterViewInit{
  constructor(private auth:Auth ,private router:Router){}
  ngAfterViewInit(): void {
    initFlowbite();
  }

  logout(){
    this.auth.logout().subscribe({
      next: () => this.clearSession(),
      error: () => this.clearSession(), 
    })
  }


  

private clearSession(): void {
  localStorage.removeItem('accessToken');
  this.router.navigate(['./login']);
   localStorage.removeItem('refreshToken');
   localStorage.removeItem('user')
}


}
