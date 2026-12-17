import { TestBed } from '@angular/core/testing';
import {
  provideHttpClient
} from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import { ProductService } from './product.service';
import { Product } from '../models/product.model';
import { beforeEach, afterEach, describe, expect, it } from 'vitest';

describe('ProductService', () => {
  let service: ProductService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        ProductService,
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });

    service = TestBed.inject(ProductService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch products from the API', () => {
    const mockProducts: Product[] = [
      {
        id: 1,
        name: 'Classic Shirt',
        category: 'Clothing',
        price: 45,
        rating: 4.5,
        reviews: 20,
        image: 'shirt.jpg',
        description: 'A classic everyday shirt',
        featured: true
      }
    ];

    service.getProducts().subscribe(products => {
      expect(products).toEqual(mockProducts);
    });

    const request = httpMock.expectOne('/data/products.json');

    expect(request.request.method).toBe('GET');

    request.flush(mockProducts);
  });

  it('should handle API errors', () => {
    let errorResponse: unknown;

    service.getProducts().subscribe({
      error: error => {
        errorResponse = error;
      }
    });

    const request = httpMock.expectOne('/data/products.json');

    request.flush('Server error', {
      status: 500,
      statusText: 'Internal Server Error'
    });

    expect(errorResponse).toBeTruthy();
  });
});