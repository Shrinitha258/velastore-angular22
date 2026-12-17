
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { signal } from '@angular/core';
import { CheckoutComponent } from './checkout.component';
import { ShopService } from '../../core/services/shop.service';
import {
  beforeEach,
  describe,
  expect,
  it,
  vi
} from 'vitest';

describe('CheckoutComponent', () => {
  let fixture: ComponentFixture<CheckoutComponent>;
  let component: CheckoutComponent;
  let shop: ShopService;
  let router: Router;

  const mockCart = signal<any[]>([]);
  const mockTotal = signal(0);
  const placeOrderSpy = vi.fn();

  beforeEach(async () => {
    mockCart.set([]);
    mockTotal.set(0);
    placeOrderSpy.mockReset();

    await TestBed.configureTestingModule({
      imports: [CheckoutComponent],
      providers: [
        provideRouter([]),
        {
          provide: ShopService,
          useValue: {
            cart: mockCart,
            total: mockTotal,
            placeOrder: placeOrderSpy
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(CheckoutComponent);
    component = fixture.componentInstance;
    shop = TestBed.inject(ShopService);
    router = TestBed.inject(Router);

    fixture.detectChanges();
  });

  it('should create the checkout page', () => {
    expect(component).toBeTruthy();
  });

  it('should mark the form as invalid when required fields are empty', () => {
    expect(component.checkoutForm.invalid).toBe(true);
  });

  it('should reject an invalid email address', () => {
    component.checkoutForm.controls.email.setValue('invalid-email');

    expect(component.checkoutForm.controls.email.invalid).toBe(true);
  });

  it('should reject an invalid UK postcode', () => {
    component.checkoutForm.controls.postcode.setValue('12345');

    expect(component.checkoutForm.controls.postcode.invalid).toBe(true);
  });

  it('should mark all fields as touched when submitting an invalid form', () => {
    component.placeOrder();

    expect(component.checkoutForm.controls.firstName.touched).toBe(true);
    expect(component.checkoutForm.controls.email.touched).toBe(true);
  });

  it('should place an order and navigate when the form is valid', () => {
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    component.checkoutForm.setValue({
      firstName: 'John',
      lastName: 'Smith',
      email: 'john@example.com',
      address: '10 High Street',
      city: 'Gloucester',
      postcode: 'GL1 1AA'
    });

    component.placeOrder();

    expect(placeOrderSpy).toHaveBeenCalledTimes(1);
    expect(navigateSpy).toHaveBeenCalledWith(['/orders']);
  });

  it('should display the empty bag message when the cart is empty', () => {
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Your bag is empty');
    expect(fixture.nativeElement.querySelector('form')).toBeNull();
  });

  it('should display the checkout form when the cart contains products', () => {
    mockCart.set([
      {
        product: { id: 1, name: 'Linen Shirt', price: 24.99 },
        quantity: 2
      }
    ]);

    fixture.detectChanges();

    expect(fixture.nativeElement.querySelector('form')).not.toBeNull();
    expect(fixture.nativeElement.textContent).toContain('Delivery details');
    expect(fixture.nativeElement.textContent).toContain('Linen Shirt');
  });

  it('should display validation message when first name is touched and empty', () => {
    mockCart.set([
      {
        product: { id: 1, name: 'Linen Shirt', price: 24.99 },
        quantity: 1
      }
    ]);

    fixture.detectChanges();

    component.checkoutForm.controls.firstName.markAsTouched();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'First name is required.'
    );
  });

  it('should display email validation message for an invalid email', () => {
    mockCart.set([
      {
        product: { id: 1, name: 'Linen Shirt', price: 24.99 },
        quantity: 1
      }
    ]);

    fixture.detectChanges();

    component.checkoutForm.controls.email.setValue('invalid-email');
    component.checkoutForm.controls.email.markAsTouched();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Please enter a valid email address.'
    );
  });

  it('should update delivery preview when form values change', () => {
    mockCart.set([
      {
        product: { id: 1, name: 'Linen Shirt', price: 24.99 },
        quantity: 1
      }
    ]);

    fixture.detectChanges();

    component.checkoutForm.patchValue({
      firstName: 'John',
      lastName: 'Smith',
      email: 'john@example.com',
      address: '10 High Street',
      city: 'Gloucester',
      postcode: 'GL1 1AA'
    });

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('John Smith');
    expect(fixture.nativeElement.textContent).toContain('john@example.com');
    expect(fixture.nativeElement.textContent).toContain('Gloucester');
    expect(fixture.nativeElement.textContent).toContain('GL1 1AA');
  });

  it('should display the order total', () => {
    mockCart.set([
      {
        product: { id: 1, name: 'Linen Shirt', price: 24.99 },
        quantity: 2
      }
    ]);
    mockTotal.set(49.98);

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('Your order');
    expect(fixture.nativeElement.textContent).toContain('Total');
  });


it('should display last name required message', () => {
  mockCart.set([{ product: { id: 1, name: 'Linen Shirt', price: 24.99 }, quantity: 1 }]);
  fixture.detectChanges();

  component.checkoutForm.controls.lastName.markAsTouched();
  fixture.detectChanges();

  expect(fixture.nativeElement.textContent).toContain('Last name is required.');
});

it('should display address required message', () => {
  mockCart.set([{ product: { id: 1, name: 'Linen Shirt', price: 24.99 }, quantity: 1 }]);
  fixture.detectChanges();

  component.checkoutForm.controls.address.markAsTouched();
  fixture.detectChanges();

  expect(fixture.nativeElement.textContent).toContain('Address is required.');
});

it('should display city required message', () => {
  mockCart.set([{ product: { id: 1, name: 'Linen Shirt', price: 24.99 }, quantity: 1 }]);
  fixture.detectChanges();

  component.checkoutForm.controls.city.markAsTouched();
  fixture.detectChanges();

  expect(fixture.nativeElement.textContent).toContain('Town / City is required.');
});

it('should display postcode required message', () => {
  mockCart.set([{ product: { id: 1, name: 'Linen Shirt', price: 24.99 }, quantity: 1 }]);
  fixture.detectChanges();

  component.checkoutForm.controls.postcode.markAsTouched();
  fixture.detectChanges();

  expect(fixture.nativeElement.textContent).toContain('Postcode is required.');
});

  it('should display invalid postcode message', () => {
    mockCart.set([{ product: { id: 1, name: 'Linen Shirt', price: 24.99 }, quantity: 1 }]);
    fixture.detectChanges();

    component.checkoutForm.controls.postcode.setValue('12345');
    component.checkoutForm.controls.postcode.markAsTouched();
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Please enter a valid UK postcode.'
    );
  });

  it('should display email required message when email is empty', () => {
    mockCart.set([
      {
        product: { id: 1, name: 'Linen Shirt', price: 24.99 },
        quantity: 1
      }
    ]);

    fixture.detectChanges();

    component.checkoutForm.controls.email.setValue('');
    component.checkoutForm.controls.email.markAsTouched();

    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Email address is required.'
    );
  });

});
