import { Component, input, output, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../../../core/models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {
  readonly product = input.required<Product>();
  readonly wishlisted = input(false);
  readonly add = output<Product>();
  readonly wishlist = output<Product>();
  readonly imageUnavailable = signal(false);

  onImageError(): void {
    this.imageUnavailable.set(true);
  }
}
