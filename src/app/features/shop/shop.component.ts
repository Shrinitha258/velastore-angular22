import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ShopService } from '../../core/services/shop.service';
import { Product } from '../../core/models/product.model';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';

@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [FormsModule, ProductCardComponent],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.scss'
})
export class ShopComponent {
  readonly shop = inject(ShopService);
  readonly category = signal('All');
  readonly searchTerm = signal('');
  readonly sortBy = signal('featured');

  readonly visibleProducts = computed(() => {
    const query = this.searchTerm().toLowerCase().trim();
    let result = this.shop.products().filter(product => {
      const matchesCategory = this.category() === 'All' || product.category === this.category();
      const matchesSearch = !query ||
        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });

    if (this.sortBy() === 'low') result = [...result].sort((a, b) => a.price - b.price);
    if (this.sortBy() === 'high') result = [...result].sort((a, b) => b.price - a.price);
    if (this.sortBy() === 'rating') result = [...result].sort((a, b) => b.rating - a.rating);
    if (this.sortBy() === 'featured') result = [...result].sort((a, b) => Number(b.featured) - Number(a.featured));

    return result;
  });

  add(product: Product): void {
    this.shop.addToCart(product);
  }

  toggleWishlist(product: Product): void {
    this.shop.toggleWishlist(product.id);
  }
}
