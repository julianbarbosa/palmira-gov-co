import { Component, OnInit } from '@angular/core';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-header-sm',
  templateUrl: './header-sm.component.html',
  styleUrls: ['./header-sm.component.scss']
})
export class HeaderSmComponent implements OnInit {

  constructor(public authService: AuthService) { }

  ngOnInit(): void {
  }
  
  logout() {
    this.authService.logout();
}

}
