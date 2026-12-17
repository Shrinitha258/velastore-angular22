import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app.component';
import { ShopService } from './core/services/shop.service';
import { vi, beforeEach, describe, expect, it } from 'vitest';
import { signal } from '@angular/core';

describe('AppComponent', () => {
  let fixture: ComponentFixture<AppComponent>;
  let loadProductsSpy: ReturnType<typeof vi.fn>;

  beforeEach(async () => {
    loadProductsSpy = vi.fn();

    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [
        provideRouter([]),
        {
          provide: ShopService,
          useValue: {
            loadProducts: loadProductsSpy,
            cartCount: signal(0)
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
  });

  it('should create the application shell', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should load products when the application starts', () => {
    expect(loadProductsSpy).toHaveBeenCalledTimes(1);
  });
});