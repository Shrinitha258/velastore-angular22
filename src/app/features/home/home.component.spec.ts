import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HomeComponent } from './home.component';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Product } from '../../core/models/product.model';

describe('HomeComponent', () => {
  let fixture: ComponentFixture<HomeComponent>;
  const mockProduct: Product = {
  id: 1,
  name: 'Classic Shirt',
  category: 'Clothing',
  price: 45,
  rating: 4.5,
  reviews: 20,
  image: 'shirt.jpg',
  description: 'A classic everyday shirt',
  featured: true
};

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [HomeComponent], providers: [provideRouter([])] }).compileComponents();
    fixture = TestBed.createComponent(HomeComponent);
    fixture.detectChanges();
  });

  it('renders the hero heading', () => {
    expect(fixture.nativeElement.textContent).toContain('A different kind of everyday.');
  });

  it('should add a product to the cart', () => {
    const addSpy = vi.spyOn(fixture.componentInstance.shop, 'addToCart');

    fixture.componentInstance.add(mockProduct);

    expect(addSpy).toHaveBeenCalledWith(mockProduct);
  });

  it('should toggle wishlist for a product', () => {
    const wishlistSpy = vi.spyOn(
      fixture.componentInstance.shop,
      'toggleWishlist'
    );

    fixture.componentInstance.toggleWishlist(mockProduct);

    expect(wishlistSpy).toHaveBeenCalledWith(mockProduct.id);
  });
});
