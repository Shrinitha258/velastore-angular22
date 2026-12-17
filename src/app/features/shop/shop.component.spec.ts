
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { signal } from '@angular/core';
import { ShopComponent } from './shop.component';
import { ShopService } from '../../core/services/shop.service';
import { ProductCardComponent } from '../../shared/components/product-card/product-card.component';
import { Product } from '../../core/models/product.model';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { provideRouter } from '@angular/router';

describe('ShopComponent', () => {
  let fixture: ComponentFixture<ShopComponent>;
  let component: ShopComponent;

  const mockProducts = signal<Product[]>([]);
  const mockLoading = signal(false);
  const mockError = signal('');

  const addToCartSpy = vi.fn();
  const toggleWishlistSpy = vi.fn();
  const loadProductsSpy = vi.fn();
  const isWishlistedSpy = vi.fn().mockReturnValue(false);
  const mockWishlisted = signal(false);

  const products: Product[] = [
    {
      id: 1,
      name: 'Linen Shirt',
      category: 'Clothing',
      price: 30,
      rating: 4.5,
      reviews: 20,
      image: '/images/linen-shirt.jpg',
      description: 'A comfortable linen shirt.',
      featured: true
    },
    {
      id: 2,
      name: 'Leather Tote',
      category: 'Bags',
      price: 60,
      rating: 4.8,
      reviews: 35,
      image: '/images/leather-tote.jpg',
      description: 'A classic everyday tote.',
      featured: false
    },
    {
      id: 3,
      name: 'Gold Earrings',
      category: 'Accessories',
      price: 20,
      rating: 4.9,
      reviews: 15,
      image: '/images/gold-earrings.jpg',
      description: 'Minimal gold earrings.',
      featured: true
    },
    {
      id: 4,
      name: 'Cotton Dress',
      category: 'Clothing',
      price: 45,
      rating: 4.2,
      reviews: 12,
      image: '/images/cotton-dress.jpg',
      description: 'A relaxed cotton dress.',
      featured: false
    }
  ];

  beforeEach(async () => {
    mockProducts.set([...products]);
    mockLoading.set(false);
    mockError.set('');

    addToCartSpy.mockReset();
    toggleWishlistSpy.mockReset();
    loadProductsSpy.mockReset();
    isWishlistedSpy.mockReset();
    isWishlistedSpy.mockReturnValue(false);
    mockWishlisted.set(false);

    await TestBed.configureTestingModule({
      imports: [ShopComponent],
      providers: [
         provideRouter([]),
        {
          provide: ShopService,
          useValue: {
            products: mockProducts,
            isLoadingProducts: mockLoading,
            productLoadError: mockError,
            addToCart: addToCartSpy,
            toggleWishlist: toggleWishlistSpy,
            loadProducts: loadProductsSpy,
            isWishlisted: () => mockWishlisted()
          }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(ShopComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the shop component', () => {
    expect(component).toBeTruthy();
  });

  it('should display the shop introduction', () => {
    expect(fixture.nativeElement.textContent).toContain('Find your');
    expect(fixture.nativeElement.textContent).toContain(
      'THE VELA COLLECTION'
    );
  });

  it('should display all products initially', () => {
    expect(component.visibleProducts()).toHaveLength(4);
    expect(fixture.nativeElement.textContent).toContain('Linen Shirt');
    expect(fixture.nativeElement.textContent).toContain('Leather Tote');
  });

  it('should filter products by category', () => {
    component.category.set('Clothing');

    expect(component.visibleProducts()).toHaveLength(2);
    expect(
      component.visibleProducts().every(
        product => product.category === 'Clothing'
      )
    ).toBe(true);
  });

  it('should display all products when All category is selected', () => {
    component.category.set('Clothing');
    component.category.set('All');

    expect(component.visibleProducts()).toHaveLength(4);
  });

  it('should filter products by product name', () => {
    component.searchTerm.set('linen');

    expect(component.visibleProducts()).toHaveLength(1);
    expect(component.visibleProducts()[0].name).toBe('Linen Shirt');
  });

  it('should filter products by category name in search', () => {
    component.searchTerm.set('bags');

    expect(component.visibleProducts()).toHaveLength(1);
    expect(component.visibleProducts()[0].name).toBe('Leather Tote');
  });

  it('should ignore uppercase and surrounding spaces in search', () => {
    component.searchTerm.set('  LINEN  ');

    expect(component.visibleProducts()).toHaveLength(1);
    expect(component.visibleProducts()[0].name).toBe('Linen Shirt');
  });

  it('should return no products when search has no matches', () => {
    component.searchTerm.set('shoes');

    expect(component.visibleProducts()).toHaveLength(0);
  });

  it('should combine category and search filters', () => {
    component.category.set('Clothing');
    component.searchTerm.set('dress');

    expect(component.visibleProducts()).toHaveLength(1);
    expect(component.visibleProducts()[0].name).toBe('Cotton Dress');
  });

  it('should sort products by price from low to high', () => {
    component.sortBy.set('low');

    expect(
      component.visibleProducts().map(product => product.price)
    ).toEqual([20, 30, 45, 60]);
  });

  it('should sort products by price from high to low', () => {
    component.sortBy.set('high');

    expect(
      component.visibleProducts().map(product => product.price)
    ).toEqual([60, 45, 30, 20]);
  });

  it('should sort products by highest rating', () => {
    component.sortBy.set('rating');

    expect(
      component.visibleProducts().map(product => product.rating)
    ).toEqual([4.9, 4.8, 4.5, 4.2]);
  });

  it('should sort featured products first', () => {
    component.sortBy.set('featured');

    expect(
      component.visibleProducts().map(product => product.id)
    ).toEqual([1, 3, 2, 4]);
  });

  it('should display loading message while products are loading', () => {
    mockLoading.set(true);
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Loading the collection...'
    );
  });

  it('should display error message when product loading fails', () => {
    mockError.set('Unable to load products.');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Unable to load products.'
    );
    expect(fixture.nativeElement.textContent).toContain('Try again');
  });

  it('should retry loading products when Try again is clicked', () => {
    mockError.set('Unable to load products.');
    fixture.detectChanges();

    const retryButton = fixture.nativeElement.querySelector(
      '.empty button'
    ) as HTMLButtonElement;

    retryButton.click();

    expect(loadProductsSpy).toHaveBeenCalledTimes(1);
  });

  it('should display empty message when no products match the search', () => {
    component.searchTerm.set('shoes');
    fixture.detectChanges();

    expect(fixture.nativeElement.textContent).toContain(
      'Nothing found just yet.'
    );
  });

  it('should add a product to cart when add is called', () => {
    component.add(products[0]);

    expect(addToCartSpy).toHaveBeenCalledWith(products[0]);
  });

  it('should toggle wishlist using the product ID', () => {
    component.toggleWishlist(products[0]);

    expect(toggleWishlistSpy).toHaveBeenCalledWith(products[0].id);
  });

  it('should handle add event emitted by product card', () => {
    const productCard = fixture.debugElement.query(
      By.directive(ProductCardComponent)
    );

    productCard.componentInstance.add.emit(products[0]);

    expect(addToCartSpy).toHaveBeenCalledWith(products[0]);
  });

  it('should handle wishlist event emitted by product card', () => {
    const productCard = fixture.debugElement.query(
      By.directive(ProductCardComponent)
    );

    productCard.componentInstance.wishlist.emit(products[0]);

    expect(toggleWishlistSpy).toHaveBeenCalledWith(products[0].id);
  });

  it('should pass the wishlist state to the product card', () => {
    const productCard = fixture.debugElement.query(
      By.directive(ProductCardComponent)
    );

    expect(productCard.componentInstance.wishlisted()).toBe(false);
  });
});
