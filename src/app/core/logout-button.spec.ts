import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { LogoutButton } from './logout-button';
import { Auth } from './auth';

describe('LogoutButton', () => {
  it('clears the session and goes back to the login screen', () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(LogoutButton);
    const auth = TestBed.inject(Auth);
    const router = TestBed.inject(Router);
    auth.currentUser = { id: 2, name: 'Cajero', username: 'cajero.demo', role: 'employee', permissions: ['stock.adjust'], token: 't' } as never;
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    fixture.componentInstance.logout();

    expect(auth.currentUser).toBeNull();
    expect(auth.getToken()).toBe('');
    expect(navigate).toHaveBeenCalledWith(['/home'], { replaceUrl: true });
  });
});
