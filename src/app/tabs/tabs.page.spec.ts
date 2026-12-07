import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { Router, provideRouter } from '@angular/router';
import { vi } from 'vitest';
import { TabsPage } from './tabs.page';
import { Auth } from '../core/auth';

describe('TabsPage', () => {
  let component: TabsPage;
  let fixture: ComponentFixture<TabsPage>;
  let auth: Auth;
  let router: Router;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    fixture = TestBed.createComponent(TabsPage);
    component = fixture.componentInstance;
    auth = TestBed.inject(Auth);
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('logs out: clears the session and goes back to the login screen', () => {
    auth.currentUser = { id: 2, name: 'Cajero', username: 'cajero.demo', role: 'employee', permissions: ['stock.adjust'], token: 't' } as never;
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component.logout();

    expect(auth.currentUser).toBeNull();
    expect(auth.getToken()).toBe('');
    expect(navigate).toHaveBeenCalledWith(['/home'], { replaceUrl: true });
  });
});
