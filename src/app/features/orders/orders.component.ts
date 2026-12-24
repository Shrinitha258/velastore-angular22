import { Component, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ShopService } from '../../core/services/shop.service';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CurrencyPipe],
  templateUrl: './orders.component.html',
  styleUrl: './orders.component.scss'
})
export class OrdersComponent {
  readonly shop = inject(ShopService);
  readonly expandedOrderId = signal<string | null>(null);

  toggleOrder(orderId: string): void {
    this.expandedOrderId.update(current =>
      current === orderId ? null : orderId
    );
  }
}