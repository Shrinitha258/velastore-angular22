
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { signal } from '@angular/core';
import { CartComponent } from './cart.component';
import { ShopService } from '../../core/services/shop.service';
import { beforeEach, describe, expect, it, vi } from 'vitest';

describe('CartComponent', () => {
  let fixture: ComponentFixture<CartComponent>;

  const mockCart = signal<any[]>([]);
  const mockSubtotal = signal(0);
  const mockShipping = signal(0);
  const mockTotal = signal(0);

  const updateQuantitySpy = vi.fn();
  const removeFromCartSpy = vi.fn();

  beforeEach(async () => {
    mockCart.set([]);
    mockSubtotal.set(0);
    mockShipping.set(0);
    mockTotal.set(0);

    updateQuantitySpy.mockReset();
    removeFromCartSpy.mockReset();

    await TestBed.configureTestingModule({
      imports: [CartComponent],
      providers: [
        provideRouter([]),
        {
          provide: ShopService,
          useValue: {
            cart: mockCart,
            subtotal: mockSubtotal,
            shipping: mockShipping,
            total: mockTotal,
            updateQuantity: updateQuantitySpy,
            removeFromCart: removeFromCartSpy
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CartComponent);
    fixture.detectChanges();
  });

  it('should create the cart component', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should display the empty cart message when cart is empty', () => {
    expect(fixture.nativeElement.textContent).toContain(
      'Your bag is taking a little break.'
    );

    expect(fixture.nativeElement.textContent).toContain(
      'Find something lovely to bring home.'
    );
  });

  it('should display the shop link when cart is empty', () => {
    const shopLink = fixture.nativeElement.querySelector(
      '.empty a'
    ) as HTMLAnchorElement;

    expect(shopLink).not.toBeNull();
    expect(shopLink.getAttribute('href')).toBe('/shop');
  });

  it('should display cart products when cart contains items', () => {
    mockCart.set([
      {
        product: {
          id: 1,
          name: 'Linen Shirt',
          price: 24.99,
          image: '/images/linen-shirt.jpg'
        },
        quantity: 2
      }
    ]);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Linen Shirt');
    expect(fixture.nativeElement.textContent).toContain('2');
    expect(fixture.nativeElement.querySelector('aside')).not.toBeNull();
  });

  it('should display the product image and alt text', () => {
    mockCart.set([
      {
        product: {
          id: 1,
          name: 'Linen Shirt',
          price: 24.99,
          image: '/images/linen-shirt.jpg'
        },
        quantity: 1
      }
    ]);

    fixture.detectChanges();

    const image = fixture.nativeElement.querySelector('article img');

    expect(image.getAttribute('src')).toBe('/images/linen-shirt.jpg');
    expect(image.getAttribute('alt')).toBe('Linen Shirt');
  });

  it('should increase product quantity when plus button is clicked', () => {
    mockCart.set([
      {
        product: {
          id: 1,
          name: 'Linen Shirt',
          price: 24.99,
          image: '/images/linen-shirt.jpg'
        },
        quantity: 1
      }
    ]);

    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      '.quantity button'
    );

    buttons[1].click();

    expect(updateQuantitySpy).toHaveBeenCalledWith(1, 1);
  });

  it('should decrease product quantity when minus button is clicked', () => {
    mockCart.set([
      {
        product: {
          id: 1,
          name: 'Linen Shirt',
          price: 24.99,
          image: '/images/linen-shirt.jpg'
        },
        quantity: 2
      }
    ]);

    fixture.detectChanges();

    const buttons = fixture.nativeElement.querySelectorAll(
      '.quantity button'
    );

    buttons[0].click();

    expect(updateQuantitySpy).toHaveBeenCalledWith(1, -1);
  });

  it('should remove a product when remove button is clicked', () => {
    mockCart.set([
      {
        product: {
          id: 1,
          name: 'Linen Shirt',
          price: 24.99,
          image: '/images/linen-shirt.jpg'
        },
        quantity: 1
      }
    ]);

    fixture.detectChanges();

    const removeButton = fixture.nativeElement.querySelector(
      '.remove'
    ) as HTMLButtonElement;

    removeButton.click();

    expect(removeFromCartSpy).toHaveBeenCalledWith(1);
  });

  it('should display order summary and delivery charges', () => {
    mockCart.set([
      {
        product: {
          id: 1,
          name: 'Linen Shirt',
          price: 24.99,
          image: '/images/linen-shirt.jpg'
        },
        quantity: 2
      }
    ]);

    mockSubtotal.set(49.98);
    mockShipping.set(4.95);
    mockTotal.set(54.93);

    fixture.detectChanges();

    const content = fixture.nativeElement.textContent;

    expect(content).toContain('Order summary');
    expect(content).toContain('Subtotal');
    expect(content).toContain('Delivery');
    expect(content).toContain('Total');
    expect(content).toContain('£4.95');
  });

  it('should display Free delivery when shipping is zero', () => {
    mockCart.set([
      {
        product: {
          id: 1,
          name: 'Linen Shirt',
          price: 65,
          image: '/images/linen-shirt.jpg'
        },
        quantity: 1
      }
    ]);

    mockSubtotal.set(65);
    mockShipping.set(0);
    mockTotal.set(65);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Free');
  });

  it('should display checkout navigation link when cart has items', () => {
    mockCart.set([
      {
        product: {
          id: 1,
          name: 'Linen Shirt',
          price: 24.99,
          image: '/images/linen-shirt.jpg'
        },
        quantity: 1
      }
    ]);

    fixture.detectChanges();

    const checkoutLink = fixture.nativeElement.querySelector(
      '.checkout'
    ) as HTMLAnchorElement;

    expect(checkoutLink).not.toBeNull();
    expect(checkoutLink.getAttribute('href')).toBe('/checkout');
  });
});
