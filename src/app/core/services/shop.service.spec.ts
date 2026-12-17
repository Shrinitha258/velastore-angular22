
import { TestBed } from '@angular/core/testing';
import { ShopService } from './shop.service';
import { Product } from '../models/product.model';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { ProductService } from './product.service';
import { of, Subject, throwError } from 'rxjs';

describe('ShopService', () => {
  let service: ShopService;
  let getProductsSpy!: ReturnType<typeof vi.fn>;

  const mockProduct: Product = {
    id: 1,
    name: 'Classic Shirt',
    category: 'Clothing',
    price: 45,
    rating: 4.5,
    reviews: 20,
    image: 'shirt.jpg',
    description: 'A classic everyday shirt',
    featured: true
  };

    beforeEach(() => {
        vi.stubGlobal('localStorage', {
            getItem: vi.fn(() => null),
            setItem: vi.fn(),
            clear: vi.fn()
        });

        getProductsSpy = vi.fn().mockReturnValue(of([]));

        TestBed.configureTestingModule({
            providers: [
                ShopService,
                {
                    provide: ProductService,
                    useValue: {
                        getProducts: getProductsSpy
                    }
                }
            ]
        });

        service = TestBed.inject(ShopService);
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

  it('should add a product to the cart', () => {
    service.addToCart(mockProduct);

    expect(service.cart()).toHaveLength(1);
    expect(service.cart()[0].product).toEqual(mockProduct);
    expect(service.cart()[0].quantity).toBe(1);
  });

    it('should update the quantity of an existing cart item', () => {
        service.addToCart(mockProduct);
        service.updateQuantity(mockProduct.id, 2);
        expect(service.cart()[0].quantity).toBe(3);
    });

    it('should remove a product from the cart', () => {
        service.addToCart(mockProduct);
        service.removeFromCart(mockProduct.id);
        expect(service.cart()).toHaveLength(0);
    });

    it('should add a product to the wishlist', () => {
        service.toggleWishlist(mockProduct.id);
        expect(service.wishlist()).toContain(mockProduct.id);
    });

    it('should remove a product from the wishlist when toggled again', () => {
        service.toggleWishlist(mockProduct.id);
        service.toggleWishlist(mockProduct.id);
        expect(service.wishlist()).not.toContain(mockProduct.id);
    });

    it('should calculate the cart subtotal correctly', () => {
        service.addToCart(mockProduct);
        service.addToCart(mockProduct);
        expect(service.subtotal()).toBe(90);
    });

    it('should calculate free shipping for orders of £60 or more', () => {
        service.addToCart(mockProduct);
        service.addToCart(mockProduct);
        expect(service.shipping()).toBe(0);
    });

    it('should calculate £4.95 shipping for orders below £60', () => {
        service.addToCart(mockProduct);
        expect(service.shipping()).toBe(4.95);
    });

    it('should calculate the total including shipping', () => {
        service.addToCart(mockProduct);
        expect(service.total()).toBe(49.95);
    });

    it('should place an order and clear the cart', () => {
        service.addToCart(mockProduct);
        const orderId = service.placeOrder();

        expect(orderId).toMatch(/^VELA-/);
        expect(service.orders()).toHaveLength(1);
        expect(service.orders()[0].total).toBe(49.95);
        expect(service.cart()).toHaveLength(0);
    });

    it('should load products successfully', () => {
        getProductsSpy.mockReturnValue(of([mockProduct]));

        service.loadProducts();

        expect(service.products()).toEqual([mockProduct]);
        expect(service.isLoadingProducts()).toBe(false);
        expect(service.productLoadError()).toBe('');
    });

    it('should set loading state while products are being fetched', () => {
        const productsSubject = new Subject<Product[]>();
        getProductsSpy.mockReturnValue(productsSubject);

        service.loadProducts();

        expect(service.isLoadingProducts()).toBe(true);

        productsSubject.next([mockProduct]);
        productsSubject.complete();

        expect(service.isLoadingProducts()).toBe(false);
    });

    it('should handle product loading errors', () => {
        getProductsSpy.mockReturnValue(
            throwError(() => new Error('API failed'))
        );

        service.loadProducts();

        expect(service.products()).toEqual([]);
        expect(service.isLoadingProducts()).toBe(false);
        expect(service.productLoadError()).toBe(
            'We could not load the collection. Please refresh the page.'
        );
    });

    it('should prevent duplicate product requests while loading', () => {
        const productsSubject = new Subject<Product[]>();
        getProductsSpy.mockReturnValue(productsSubject);

        service.loadProducts();
        service.loadProducts();

        expect(getProductsSpy).toHaveBeenCalledTimes(1);

        productsSubject.next([mockProduct]);
        productsSubject.complete();
    });


  it('should increase quantity when the same product is added again', () => {
    service.addToCart(mockProduct);
    service.addToCart(mockProduct);

    expect(service.cart()).toHaveLength(1);
    expect(service.cart()[0].quantity).toBe(2);
  });

  it('should keep other cart items unchanged when updating quantity', () => {
    const secondProduct: Product = {
      ...mockProduct,
      id: 2,
      name: 'Leather Bag',
      price: 55
    };

    service.addToCart(mockProduct);
    service.addToCart(secondProduct);

    service.updateQuantity(mockProduct.id, 2);

    expect(service.cart()).toHaveLength(2);
    expect(service.cart()[0].quantity).toBe(3);
    expect(service.cart()[1].quantity).toBe(1);
  });

  it('should remove a cart item when its quantity becomes zero', () => {
    service.addToCart(mockProduct);
    service.updateQuantity(mockProduct.id, -1);

    expect(service.cart()).toHaveLength(0);
  });

  it('should remove a cart item when its quantity becomes negative', () => {
    service.addToCart(mockProduct);
    service.updateQuantity(mockProduct.id, -2);

    expect(service.cart()).toHaveLength(0);
  });

  it('should return zero shipping for an empty cart', () => {
    expect(service.shipping()).toBe(0);
  });

  it('should return true when a product is wishlisted', () => {
    service.toggleWishlist(mockProduct.id);

    expect(service.isWishlisted(mockProduct.id)).toBe(true);
  });

  it('should return false when a product is not wishlisted', () => {
    expect(service.isWishlisted(mockProduct.id)).toBe(false);
  });

  it('should save cart changes to localStorage', () => {
    service.addToCart(mockProduct);

    expect(localStorage.setItem).toHaveBeenCalledWith(
      'shopease-cart',
      JSON.stringify([{ product: mockProduct, quantity: 1 }])
    );
  });

  it('should save wishlist changes to localStorage', () => {
    service.toggleWishlist(mockProduct.id);

    expect(localStorage.setItem).toHaveBeenCalledWith(
      'shopease-wishlist',
      JSON.stringify([mockProduct.id])
    );
  });

  it('should add a new product to the beginning of the catalogue', () => {
    const secondProduct: Product = {
      ...mockProduct,
      id: 2,
      name: 'Leather Bag'
    };

    service.addProduct(mockProduct);
    service.addProduct(secondProduct);

    expect(service.products()[0]).toEqual(secondProduct);
    expect(service.products()[1]).toEqual(mockProduct);
  });

  it('should delete a product from the catalogue', () => {
    const secondProduct: Product = {
      ...mockProduct,
      id: 2,
      name: 'Leather Bag'
    };

    service.addProduct(mockProduct);
    service.addProduct(secondProduct);

    service.deleteProduct(mockProduct.id);

    expect(service.products()).toEqual([secondProduct]);
  });

  it('should save the updated orders to localStorage when placing an order', () => {
    service.addToCart(mockProduct);
    service.placeOrder();

    expect(localStorage.setItem).toHaveBeenCalledWith(
      'shopease-orders',
      expect.any(String)
    );
  });

  it('should save an empty cart to localStorage after placing an order', () => {
    service.addToCart(mockProduct);
    service.placeOrder();

    expect(localStorage.setItem).toHaveBeenLastCalledWith(
      'shopease-cart',
      JSON.stringify([])
    );
  });

    it('should calculate the total number of cart items correctly', () => {
        service.addToCart(mockProduct);
        service.addToCart(mockProduct);

        expect(service.cartCount()).toBe(2);

        service.updateQuantity(mockProduct.id, 2);

        expect(service.cartCount()).toBe(4);
    });

    it('should keep other cart items unchanged when adding a different product', () => {
        const secondProduct: Product = {
            ...mockProduct,
            id: 2,
            name: 'Leather Bag',
            price: 55
        };

        service.addToCart(mockProduct);
        service.addToCart(secondProduct);
        service.addToCart(mockProduct);

        expect(service.cart()).toHaveLength(2);
        expect(service.cart()[0].quantity).toBe(2);
        expect(service.cart()[1].quantity).toBe(1);
        expect(service.cart()[1].product).toEqual(secondProduct);
    });

    it('should restore cart data from localStorage', () => {
        const savedCart = [
            { product: mockProduct, quantity: 2 }
        ];

        vi.mocked(localStorage.getItem).mockReturnValue(
            JSON.stringify(savedCart)
        );

        TestBed.resetTestingModule();
        const restoredService = TestBed.inject(ShopService);

        expect(restoredService.cart()).toEqual(savedCart);
    });

});
