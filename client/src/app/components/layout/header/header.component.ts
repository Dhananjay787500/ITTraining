import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  isLoggedIn = false;
  currentUser: any;
  isMenuOpen = false;

  constructor(
    private authService: AuthService,
    private router: Router
  ) {
    this.authService.currentUser$.subscribe(user => {
      this.currentUser = user;
      this.isLoggedIn = !!user;
    });
  }

  ngOnInit(): void {}

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  closeMenu(): void {
    this.isMenuOpen = false;
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/']);
    this.closeMenu();
  }

  isAdmin(): boolean {
    return this.currentUser?.role === 'admin';
  }

  isStudent(): boolean {
    return this.currentUser?.role === 'student';
  }

  navigateToDashboard(): void {
    if (this.isAdmin()) {
      this.router.navigate(['/admin/dashboard']);
    } else if (this.isStudent()) {
      this.router.navigate(['/student/dashboard']);
    }
    this.closeMenu();
  }
}
