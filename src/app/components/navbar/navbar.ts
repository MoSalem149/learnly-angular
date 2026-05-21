import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class NavbarComponent implements OnInit, OnDestroy {
  private authService = inject(AuthService);
  private router = inject(Router);
  isLoggedIn: boolean = false;
  menuOpen: boolean = false;

  private authSub: Subscription | null = null;

  ngOnInit(): void {
    this.authSub = this.authService.isLoggedIn().subscribe((val) => {
      this.isLoggedIn = val;
    });
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  logout(): void {
    this.authService.logout();
    this.closeMenu();
    this.router.navigate(['/home']);
  }

  ngOnDestroy(): void {
    this.authSub?.unsubscribe();
  }
}
