import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { ShopService } from '../../core/services/shop.service';
import { Product } from '../../core/models/product.model';

@Component({ 
  selector: 'app-admin', 
  standalone: true, 
  imports: [FormsModule, CurrencyPipe], 
  templateUrl: './admin.component.html', 
  styleUrl: './admin.component.scss' 
})

export class AdminComponent {
  readonly shop = inject(ShopService);
  name=''; 
  category: Product['category']='Clothing'; 
  price=25;

  addProduct(): void {
    if (!this.name.trim() || this.price <= 0) return;
    this.shop.addProduct(
      { 
        id: Math.max(0,...this.shop.products().map(p=>p.id))+1, 
        name:this.name.trim(), 
        category:this.category, 
        price:Number(this.price), 
        rating:5, 
        reviews:0, 
        image:'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=85', 
        description:'A new piece added to the VelaStore demo collection.' 
      }
    );
    this.name=''; 
    this.price=25;
  }
}
