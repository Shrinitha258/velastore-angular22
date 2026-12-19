import { Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Product } from '../../core/models/product.model';

@Component({ 
  selector: 'app-wishlist', 
  standalone: true, 
  imports: [RouterLink, ProductCardComponent], 
  templateUrl: './wishlist.component.html', 
  styleUrl: './wishlist.component.scss' 
})

export class WishlistComponent {
  readonly shop = inject(ShopService);
  readonly savedProducts = computed(() => 
    this.shop.products().filter(p => this.shop.wishlist().includes(p.id))
);

  add(product: Product): void { 
    this.shop.addToCart(product); 
  }

  toggle(product: Product): void { 
    this.shop.toggleWishlist(product.id); 
  }
}
