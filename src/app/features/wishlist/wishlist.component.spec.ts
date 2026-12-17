
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { WishlistComponent } from './wishlist.component';
import { ShopService } from '../../core/services/shop.service';
import { Product } from '../../core/models/product.model';

const products: Product[] = [
  {
    id: 1,
    name: 'Linen Shirt',
    category: 'Clothing',
    price: 30,
    rating: 4.8,
    reviews: 24,
    image: 'linen-shirt.jpg',
    description: 'A comfortable linen shirt.'
  },
  {
    id: 2,
    name: 'Leather Tote',
    category: 'Bags',
    price: 55,
    rating: 4.7,
    reviews: 18,
    image: 'leather-tote.jpg',
    description: 'A stylish everyday tote.'
  }
];

describe('WishlistComponent', () => {
  let fixture: ComponentFixture<WishlistComponent>;
  let component: WishlistComponent;

  const mockProducts = signal<Product[]>(products);
  const mockWishlist = signal<number[]>([]);
  const addToCartSpy = vi.fn();
  const toggleWishlistSpy = vi.fn();

  beforeEach(async () => {
    mockProducts.set([...products]);
    mockWishlist.set([]);

    addToCartSpy.mockClear();
    toggleWishlistSpy.mockClear();

    await TestBed.configureTestingModule({
      imports: [WishlistComponent],
      providers: [
        provideRouter([]),
        {
          provide: ShopService,
          useValue: {
            products: mockProducts,
            wishlist: mockWishlist,
            addToCart: addToCartSpy,
            toggleWishlist: toggleWishlistSpy
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WishlistComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the wishlist component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the wishlist heading', () => {
    expect(fixture.nativeElement.textContent).toContain('love list');
  });

  it('should display the empty state when no products are saved', () => {
    expect(fixture.nativeElement.textContent).toContain(
      'Nothing saved just yet.'
    );
  });

  it('should display the find favourites link in the empty state', () => {
    const link: HTMLAnchorElement =
      fixture.nativeElement.querySelector('.empty a');

    expect(link).toBeTruthy();
    expect(link.getAttribute('href')).toBe('/shop');
  });

  it('should display only products saved in the wishlist', () => {
    mockWishlist.set([1]);
    fixture.detectChanges();

    expect(component.savedProducts()).toEqual([products[0]]);
    expect(fixture.nativeElement.textContent).toContain('Linen Shirt');
    expect(fixture.nativeElement.textContent).not.toContain('Leather Tote');
  });

  it('should display all saved products', () => {
    mockWishlist.set([1, 2]);
    fixture.detectChanges();

    expect(component.savedProducts()).toHaveLength(2);
    expect(fixture.nativeElement.textContent).toContain('Linen Shirt');
    expect(fixture.nativeElement.textContent).toContain('Leather Tote');
  });

  it('should update saved products when the wishlist changes', () => {
    mockWishlist.set([1]);
    fixture.detectChanges();

    expect(component.savedProducts()).toHaveLength(1);

    mockWishlist.set([1, 2]);
    fixture.detectChanges();

    expect(component.savedProducts()).toHaveLength(2);
  });

  it('should add a product to the cart', () => {
    component.add(products[0]);

    expect(addToCartSpy).toHaveBeenCalledWith(products[0]);
  });

  it('should remove a product from the wishlist using its ID', () => {
    component.toggle(products[0]);

    expect(toggleWishlistSpy).toHaveBeenCalledWith(1);
  });
});
