
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { describe, it, expect, beforeEach } from 'vitest';

import { ProductCardComponent } from './product-card.component';
import { Product } from '../../../core/models/product.model';

const product: Product = {
  id: 1,
  name: 'Test mug',
  category: 'Clothing',
  price: 18,
  rating: 4.8,
  reviews: 12,
  image: 'test.jpg',
  description: 'A test product'
};

describe('ProductCardComponent', () => {
  let fixture: ComponentFixture<ProductCardComponent>;
  let component: ProductCardComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductCardComponent],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(ProductCardComponent);
    component = fixture.componentInstance;

    fixture.componentRef.setInput('product', product);
    fixture.detectChanges();
  });

  it('should create the product card', () => {
    expect(component).toBeTruthy();
  });

  it('should display the product name', () => {
    expect(fixture.nativeElement.textContent).toContain('Test mug');
  });

  it('should display the product category', () => {
    expect(fixture.nativeElement.textContent).toContain('Clothing');
  });

  it('should display the product price in GBP', () => {
    expect(fixture.nativeElement.textContent).toContain('£18.00');
  });

  it('should display the product rating and review count', () => {
    expect(fixture.nativeElement.textContent).toContain('4.8');
    expect(fixture.nativeElement.textContent).toContain('(12)');
  });

  it('should display the product image with the correct alt text', () => {
    const image: HTMLImageElement =
      fixture.nativeElement.querySelector('.product-image img');

    expect(image).toBeTruthy();
    expect(image.src).toContain('test.jpg');
    expect(image.alt).toBe('Test mug');
  });

  it('should display the product badge when provided', () => {
    fixture.componentRef.setInput('product', {
      ...product,
      badge: 'BESTSELLER'
    });

    fixture.detectChanges();

    const badge = fixture.nativeElement.querySelector('.product-badge');

    expect(badge).toBeTruthy();
    expect(badge.textContent).toContain('BESTSELLER');
  });

  it('should not display a badge when one is not provided', () => {
    expect(
      fixture.nativeElement.querySelector('.product-badge')
    ).toBeNull();
  });

  it('should display the image fallback when the image fails to load', () => {
    const image: HTMLImageElement =
      fixture.nativeElement.querySelector('.product-image img');

    image.dispatchEvent(new Event('error'));
    fixture.detectChanges();

    expect(
      fixture.nativeElement.querySelector('.image-fallback')
    ).toBeTruthy();

    expect(fixture.nativeElement.textContent).toContain('IMAGE COMING SOON');
    expect(
      fixture.nativeElement.querySelector('.product-image img')
    ).toBeNull();
  });

  it('should emit the product when Add to Bag is clicked', () => {
    let emittedProduct: Product | undefined;

    component.add.subscribe(value => {
      emittedProduct = value;
    });

    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('.quick-add');

    button.click();

    expect(emittedProduct).toEqual(product);
  });

  it('should emit the product when the wishlist button is clicked', () => {
    let emittedProduct: Product | undefined;

    component.wishlist.subscribe(value => {
      emittedProduct = value;
    });

    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('.wishlist-button');

    button.click();

    expect(emittedProduct).toEqual(product);
  });

  it('should show the unselected wishlist state by default', () => {
    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('.wishlist-button');

    expect(button.getAttribute('aria-pressed')).toBe('false');
    expect(button.classList.contains('is-selected')).toBe(false);
    expect(button.textContent).toContain('♡');
  });

  it('should show the selected wishlist state when wishlisted is true', () => {
    fixture.componentRef.setInput('wishlisted', true);
    fixture.detectChanges();

    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('.wishlist-button');

    expect(button.getAttribute('aria-pressed')).toBe('true');
    expect(button.classList.contains('is-selected')).toBe(true);
    expect(button.textContent).toContain('♥');
  });

  it('should update the wishlist accessibility label', () => {
    fixture.componentRef.setInput('wishlisted', true);
    fixture.detectChanges();

    const button: HTMLButtonElement =
      fixture.nativeElement.querySelector('.wishlist-button');

    expect(button.getAttribute('aria-label')).toBe(
      'Remove Test mug from wishlist'
    );
  });

  it('should provide product navigation links', () => {
    const links: NodeListOf<HTMLAnchorElement> =
      fixture.nativeElement.querySelectorAll('.image-link, .product-info h3 a');

    expect(links.length).toBe(2);
    expect(links[0].getAttribute('href')).toBe('/products/1');
    expect(links[1].getAttribute('href')).toBe('/products/1');
  });
});
