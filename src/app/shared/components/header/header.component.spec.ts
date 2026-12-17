import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HeaderComponent } from './header.component';
import { beforeEach, describe, expect, it } from 'vitest';
import { ProductCardComponent } from '../product-card/product-card.component';
import { provideRouter } from '@angular/router';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCardComponent],
      providers: [provideRouter([])]
    }).compileComponents();
    fixture = TestBed.createComponent(HeaderComponent);
    fixture.componentRef.setInput('cartCount', 3);
    fixture.detectChanges();
  });
  
  it('renders the cart count', () => {
    expect(fixture.nativeElement.textContent).toContain('3');
  });
});
