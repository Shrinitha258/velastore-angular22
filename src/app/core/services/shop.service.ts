import { Injectable, computed, inject, signal } from '@angular/core';
import { CartItem, Order, Product } from '../models/product.model';
import { ProductService } from './product.service';

@Injectable({ providedIn: 'root' })
export class ShopService {
  private readonly productService = inject(ProductService);

  readonly products = signal<Product[]>([]);
  readonly isLoadingProducts = signal(false);
  readonly productLoadError = signal('');

  readonly cart = signal<CartItem[]>(this.readData('shopease-cart', []));
  readonly wishlist = signal<number[]>(this.readData('shopease-wishlist', []));
  readonly orders = signal<Order[]>(this.readData('shopease-orders', []));

  readonly cartCount = computed(() =>
    this.cart().reduce((total, item) => total + item?.quantity, 0)
  );

  readonly subtotal = computed(() =>
    this.cart().reduce((total, item) => total + (item?.product?.price || 0) * (item?.quantity || 0), 0)
  );

  readonly shipping = computed(() => {
    if (this.subtotal() === 0 || this.subtotal() >= 60) return 0;
    return 4.95;
  });

  readonly total = computed(() => this.subtotal() + this.shipping());

  // Load the catalogue through HttpClient. The JSON file acts as a mock API.
  loadProducts(): void {
    if (this.isLoadingProducts()) return;

    this.isLoadingProducts.set(true);
    this.productLoadError.set('');

    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products.set(products);
        this.isLoadingProducts.set(false);
      },
      error: (error) => {
        console.error('Unable to load products', error);
        this.productLoadError.set('We could not load the collection. Please refresh the page.');
        this.isLoadingProducts.set(false);
      }
    });
  }

  private readData(key: string, defaultValue: any): any {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  }

  private saveData(key: string, data: any): void {
    localStorage.setItem(key, JSON.stringify(data));
  }

  addToCart(product: Product): void {
    const currentCart = this.cart();
    const existingItem = currentCart?.find(item => item?.product?.id === product?.id);
    let updatedCart: CartItem[];

    if (existingItem) {
      updatedCart = currentCart?.map(item => {
        if (item?.product?.id === product?.id) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      });
    } else {
      updatedCart = [...currentCart, { product, quantity: 1 }];
    }

    this.cart.set(updatedCart);
    this.saveData('shopease-cart', updatedCart);
  }

  updateQuantity(productId: number, quantity: number): void {
    const updatedCart = this.cart()
      .map(item => {
        if (item?.product?.id === productId) {
          return { ...item, quantity: (item?.quantity || 0) + quantity };
        }
        return item;
      })
      .filter(item => (item?.quantity || 0) > 0);

    this.cart.set(updatedCart);
    this.saveData('shopease-cart', updatedCart);
  }

  removeFromCart(productId: number): void {
    const updatedCart = this.cart().filter(item => item?.product?.id !== productId);
    this.cart.set(updatedCart);
    this.saveData('shopease-cart', updatedCart);
  }

  toggleWishlist(productId: number): void {
    const currentWishlist = this.wishlist();
    let updatedWishlist: number[];

    if (currentWishlist.includes(productId)) {
      updatedWishlist = currentWishlist?.filter(id => id !== productId);
    } else {
      updatedWishlist = [...currentWishlist, productId];
    }

    this.wishlist.set(updatedWishlist);
    this.saveData('shopease-wishlist', updatedWishlist);
  }

  isWishlisted(productId: number): boolean {
    return this.wishlist().includes(productId);
  }

  placeOrder(): string {
    const orderId = `VELA-${Date.now()}`;
    const newOrder: Order = {
      id: orderId,
      date: new Date().toLocaleDateString('en-GB'),
      total: this.total(),
      items: [...this.cart()]
    };

    const updatedOrders = [newOrder, ...this.orders()];
    this.orders.set(updatedOrders);
    this.saveData('shopease-orders', updatedOrders);
    this.cart.set([]);
    this.saveData('shopease-cart', []);
    return orderId;
  }

  addProduct(product: Product): void {
    this.products.update(products => [product, ...products]);
  }

  deleteProduct(productId: number): void {
    this.products.update(products => products?.filter(product => product?.id !== productId));
  }
}
