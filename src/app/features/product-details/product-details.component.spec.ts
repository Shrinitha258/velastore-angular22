
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { describe, it, expect, beforeEach, vi } from 'vitest';

import { ProductDetailsComponent } from './product-details.component';
import { ShopService } from '../../core/services/shop.service';
import { Product } from '../../core/models/product.model';

const product: Product = {
  id: 1,
  name: 'Linen Shirt',
  category: 'Clothing',
  price: 30,
  rating: 4.8,
  reviews: 24,
  image: 'linen-shirt.jpg',
  description: 'A comfortable linen shirt.'
};

describe('ProductDetailsComponent', () => {
  let fixture: ComponentFixture<ProductDetailsComponent>;
  let component: ProductDetailsComponent;

  const mockProducts = signal<Product[]>([product]);
  const mockWishlisted = signal(false);
  const addToCartSpy = vi.fn();
  const toggleWishlistSpy = vi.fn();

  beforeEach(async () => {
    mockProducts.set([product]);
    addToCartSpy.mockClear();
    toggleWishlistSpy.mockClear();
    mockWishlisted.set(false);

    await TestBed.configureTestingModule({
      imports: [ProductDetailsComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: convertToParamMap({ id: '1' })
            }
          }
        },
        {
          provide: ShopService,
          useValue: {
            products: mockProducts,
            addToCart: addToCartSpy,
            toggleWishlist: toggleWishlistSpy,
            isWishlisted: () => mockWishlisted()
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the product details component', () => {
    expect(component).toBeTruthy();
  });

  it('should find the product using the route ID', () => {
    expect(component.product()).toEqual(product);
  });

  it('should display the product name', () => {
    expect(fixture.nativeElement.textContent).toContain('Linen Shirt');
  });

  it('should display the product category', () => {
    expect(fixture.nativeElement.textContent).toContain('Clothing');
  });

  it('should display the product image with correct alt text', () => {
    const image: HTMLImageElement =
      fixture.nativeElement.querySelector('img');

    expect(image).toBeTruthy();
    expect(image.src).toContain('linen-shirt.jpg');
    expect(image.alt).toBe('Linen Shirt');
  });

  it('should display the product rating and reviews', () => {
    expect(fixture.nativeElement.textContent).toContain('4.8');
    expect(fixture.nativeElement.textContent).toContain('24 reviews');
  });

  it('should display the product price in GBP', () => {
    expect(fixture.nativeElement.textContent).toContain('£30.00');
  });

  it('should display the product description', () => {
    expect(fixture.nativeElement.textContent).toContain(
      'A comfortable linen shirt.'
    );
  });

  it('should add the product to the cart when Add to bag is clicked', () => {
    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('button:not(.wish)');

    button.click();

    expect(addToCartSpy).toHaveBeenCalledWith(product);
  });

  it('should toggle the wishlist using the product ID', () => {
    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('.wish');

    button.click();

    expect(toggleWishlistSpy).toHaveBeenCalledWith(1);
  });

  it('should display the unsaved wishlist label by default', () => {
    expect(fixture.nativeElement.textContent).toContain(
      '♡ Save to wishlist'
    );
  });

  it('should display the saved wishlist label when the product is wishlisted', () => {
    mockWishlisted.set(true);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('.wish').textContent)
      .toContain('♥ Saved');
  });

  it('should display the back to shop link', () => {
    const link: HTMLAnchorElement =
      fixture.nativeElement.querySelector('a');

    expect(link).toBeTruthy();
    expect(link.getAttribute('href')).toBe('/shop');
  });

  it('should display not found when the product does not exist', () => {
    mockProducts.set([]);
    fixture.detectChanges();

    expect(component.product()).toBeUndefined();
    expect(fixture.nativeElement.textContent).toContain(
      'Product not found.'
    );
  });
});
