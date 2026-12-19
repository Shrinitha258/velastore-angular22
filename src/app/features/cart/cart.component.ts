import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';

@Component({ 
    selector: 'app-cart', 
    standalone: true, 
    imports: [CurrencyPipe, RouterLink], 
    templateUrl: './cart.component.html', 
    styleUrl: './cart.component.scss' 
})

export class CartComponent { 
    readonly shop = inject(ShopService); 
}
