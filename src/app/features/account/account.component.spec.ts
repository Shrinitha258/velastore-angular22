
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { beforeEach, describe, expect, it } from 'vitest';

import { AccountComponent } from './account.component';

describe('AccountComponent', () => {
  let fixture: ComponentFixture<AccountComponent>;
  let component: AccountComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccountComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(AccountComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the account component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the account heading when signed out', () => {
    expect(fixture.nativeElement.textContent).toContain('Good to see you.');
  });

  it('should display the sign-in form when signed out', () => {
    expect(fixture.nativeElement.querySelector('form')).toBeTruthy();
  });

  it('should display email and password inputs', () => {
    expect(fixture.nativeElement.querySelector('input[type="email"]'))
      .toBeTruthy();

    expect(fixture.nativeElement.querySelector('input[type="password"]'))
      .toBeTruthy();
  });

  it('should display the demo account hint', () => {
    expect(fixture.nativeElement.textContent)
      .toContain('Demo only');
  });

  it('should sign in when signIn is called', () => {
    component.email = 'test@example.com';
    component.password = 'test1234';

    component.signIn();
    fixture.detectChanges();

    expect(component.signedIn()).toBe(true);
  });

  it('should display the welcome heading after signing in', () => {
    component.email = 'test@example.com';
    component.signIn();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Welcome back.');
  });

  it('should display the signed-in email', () => {
    component.email = 'test@example.com';
    component.signIn();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent)
      .toContain('Signed in as test@example.com.');
  });

  it('should hide the sign-in form after signing in', () => {
    component.signIn();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('form')).toBeNull();
  });

  it('should sign out and clear the password', () => {
    component.email = 'test@example.com';
    component.password = 'test1234';
    component.signIn();

    component.signOut();
    fixture.detectChanges();

    expect(component.signedIn()).toBe(false);
    expect(component.password).toBe('');
  });

  it('should display the sign-in form again after signing out', () => {
    component.signIn();
    fixture.detectChanges();

    component.signOut();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('form')).toBeTruthy();
    expect(fixture.nativeElement.textContent).toContain('Good to see you.');
  });

  it('should sign in when the form is submitted', () => {
    component.email = 'test@example.com';
    component.password = 'test1234';
    fixture.detectChanges();

    const form: HTMLFormElement =
      fixture.nativeElement.querySelector('form');

    form.dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true })
    );

    fixture.detectChanges();

    expect(component.signedIn()).toBe(true);
    expect(fixture.nativeElement.textContent)
      .toContain('Welcome back.');
  });

  it('should sign out when the sign-out button is clicked', () => {
    component.email = 'test@example.com';
    component.password = 'test1234';
    component.signIn();
    fixture.detectChanges();

    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('button');

    button.click();
    fixture.detectChanges();

    expect(component.signedIn()).toBe(false);
    expect(component.password).toBe('');
    expect(fixture.nativeElement.textContent)
      .toContain('Good to see you.');
  });
});
