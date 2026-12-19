import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ShopService } from '../../core/services/shop.service';

@Component({ 
  selector: 'app-product-details', 
  standalone: true, 
  imports: [CurrencyPipe, RouterLink], 
  templateUrl: './product-details.component.html', 
  styleUrl: './product-details.component.scss' 
})

export class ProductDetailsComponent {
  private readonly route = inject(ActivatedRoute);
  readonly shop = inject(ShopService);
  readonly product = computed(() => 
    this.shop.products().find(p => 
      p.id === Number(this.route.snapshot.paramMap.get('id'))
    )
  );
}
