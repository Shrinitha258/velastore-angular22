
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AdminComponent } from './admin.component';
import { ShopService } from '../../core/services/shop.service';
import { Product } from '../../core/models/product.model';

describe('AdminComponent', () => {
  let fixture: ComponentFixture<AdminComponent>;
  let component: AdminComponent;

  const mockProducts = signal<Product[]>([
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
  ]);

  const mockOrders = signal<any[]>([]);
  const mockWishlist = signal<number[]>([]);

  const addProductSpy = vi.fn();
  const deleteProductSpy = vi.fn();

  beforeEach(async () => {
    mockProducts.set([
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
    ]);

    mockOrders.set([]);
    mockWishlist.set([]);

    addProductSpy.mockClear();
    deleteProductSpy.mockClear();

    await TestBed.configureTestingModule({
      imports: [AdminComponent],
      providers: [
        {
          provide: ShopService,
          useValue: {
            products: mockProducts,
            orders: mockOrders,
            wishlist: mockWishlist,
            addProduct: addProductSpy,
            deleteProduct: deleteProductSpy
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AdminComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the admin component', () => {
    expect(component).toBeTruthy();
  });

  it('should render the admin dashboard heading', () => {
    expect(fixture.nativeElement.textContent).toContain('VelaStore');
    expect(fixture.nativeElement.textContent).toContain('studio.');
  });

  it('should display the product count', () => {
    expect(fixture.nativeElement.textContent).toContain('Products');
    expect(fixture.nativeElement.textContent).toContain('2');
  });

  it('should display the order and wishlist counts', () => {
    mockOrders.set([{}, {}]);
    mockWishlist.set([1, 2, 3]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Orders');
    expect(fixture.nativeElement.textContent).toContain('Wishlist saves');
    expect(component.shop.orders().length).toBe(2);
    expect(component.shop.wishlist().length).toBe(3);
  });

  it('should display products in the catalogue', () => {
    expect(fixture.nativeElement.textContent).toContain('Linen Shirt');
    expect(fixture.nativeElement.textContent).toContain('Leather Tote');
  });

  it('should display product prices in GBP', () => {
    expect(fixture.nativeElement.textContent).toContain('£30.00');
    expect(fixture.nativeElement.textContent).toContain('£55.00');
  });

  it('should call deleteProduct with the selected product ID', () => {
    const removeButtons: HTMLButtonElement[] =
      Array.from(fixture.nativeElement.querySelectorAll('.product button'));

    removeButtons[0].click();

    expect(deleteProductSpy).toHaveBeenCalledWith(1);
  });

  it('should add a valid product to the catalogue', () => {
    component.name = 'Cotton Dress';
    component.category = 'Clothing';
    component.price = 45;

    component.addProduct();

    expect(addProductSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        id: 3,
        name: 'Cotton Dress',
        category: 'Clothing',
        price: 45,
        rating: 5,
        reviews: 0
      })
    );
  });

  it('should trim whitespace from the product name', () => {
    component.name = '  Summer Dress  ';
    component.addProduct();

    expect(addProductSpy).toHaveBeenCalledWith(
      expect.objectContaining({
        name: 'Summer Dress'
      })
    );
  });

  it('should not add a product when the name is empty', () => {
    component.name = '   ';
    component.addProduct();

    expect(addProductSpy).not.toHaveBeenCalled();
  });

  it('should not add a product when the price is zero or negative', () => {
    component.name = 'Test Product';
    component.price = 0;

    component.addProduct();

    expect(addProductSpy).not.toHaveBeenCalled();

    component.price = -10;
    component.addProduct();

    expect(addProductSpy).not.toHaveBeenCalled();
  });

  it('should reset the name and price after adding a product', () => {
    component.name = 'Cotton Dress';
    component.price = 45;

    component.addProduct();

    expect(component.name).toBe('');
    expect(component.price).toBe(25);
  });
});
