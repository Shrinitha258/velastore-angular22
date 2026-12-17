
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { beforeEach, describe, expect, it } from 'vitest';

import { OrdersComponent } from './orders.component';
import { ShopService } from '../../core/services/shop.service';

describe('OrdersComponent', () => {
  let fixture: ComponentFixture<OrdersComponent>;
  let component: OrdersComponent;

  const mockOrders = signal<any[]>([]);

  const sampleOrder = {
    id: 'ORD-001',
    date: '17 December 2026',
    items: [
      { id: 1, name: 'Linen Shirt', quantity: 1 },
      { id: 2, name: 'Leather Tote', quantity: 1 }
    ],
    total: 85
  };

  beforeEach(async () => {
    mockOrders.set([]);

    await TestBed.configureTestingModule({
      imports: [OrdersComponent],
      providers: [
        {
          provide: ShopService,
          useValue: {
            orders: mockOrders
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(OrdersComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the orders component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the orders heading', () => {
    expect(fixture.nativeElement.textContent).toContain('orders');
  });

  it('should display the empty state when there are no orders', () => {
    expect(fixture.nativeElement.textContent).toContain('No orders yet.');
  });

  it('should not display order articles when the order list is empty', () => {
    expect(fixture.nativeElement.querySelectorAll('article').length)
      .toBe(0);
  });

  it('should display an order when orders are available', () => {
    mockOrders.set([sampleOrder]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('article').length)
      .toBe(1);
    expect(fixture.nativeElement.textContent).toContain('ORD-001');
    expect(fixture.nativeElement.textContent)
      .toContain('17 December 2026');
  });

  it('should display the number of product lines', () => {
    mockOrders.set([sampleOrder]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent)
      .toContain('2 product line(s)');
  });

  it('should display the order total in GBP', () => {
    mockOrders.set([sampleOrder]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('£85.00');
  });

  it('should display the placed status', () => {
    mockOrders.set([sampleOrder]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('✓ Placed');
  });

  it('should display multiple orders', () => {
    mockOrders.set([
      sampleOrder,
      { ...sampleOrder, id: 'ORD-002', total: 120 }
    ]);
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('article').length)
      .toBe(2);
    expect(fixture.nativeElement.textContent).toContain('ORD-001');
    expect(fixture.nativeElement.textContent).toContain('ORD-002');
  });

  it('should update the view when orders change', () => {
    expect(fixture.nativeElement.textContent).toContain('No orders yet.');

    mockOrders.set([sampleOrder]);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain('ORD-001');
    expect(fixture.nativeElement.textContent).not.toContain('No orders yet.');
  });
});
