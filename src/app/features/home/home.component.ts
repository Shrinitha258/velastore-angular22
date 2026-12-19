import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Product } from '../../core/models/product.model';

@Component({ 
  selector: 'app-home', 
  standalone: true, 
  imports: [RouterLink, ProductCardComponent], 
  templateUrl: './home.component.html', 
  styleUrl: './home.component.scss' 
})

export class HomeComponent {

  readonly shop = inject(ShopService);

  get featured() { 
    return this.shop.products().filter(product => product.featured); 
  }

  add(product: Product): void { 
    this.shop.addToCart(product); 
  }

  toggleWishlist(product: Product): void { 
    this.shop.toggleWishlist(product.id); 
  }
}
