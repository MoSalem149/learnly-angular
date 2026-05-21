import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private loginStatus = new BehaviorSubject<boolean>(
    !!localStorage.getItem('token')
  );

  login(username: string, password: string): void {
    localStorage.setItem('token', 'learnly-token-xyz');
    this.loginStatus.next(true);
  }

  logout(): void {
    localStorage.removeItem('token');
    this.loginStatus.next(false);
  }

  isLoggedIn(): BehaviorSubject<boolean> {
    // Always sync with localStorage so page refreshes don't lose auth state
    const hasToken = !!localStorage.getItem('token');
    if (this.loginStatus.getValue() !== hasToken) {
      this.loginStatus.next(hasToken);
    }
    return this.loginStatus;
  }
}
