import { TestBed } from '@angular/core/testing';
import {
  HttpClient,
  HttpErrorResponse,
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';
import {
  provideHttpClientTesting,
  HttpTestingController
} from '@angular/common/http/testing';

import { errorInterceptor } from './error-interceptor';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

describe('errorInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(
          withInterceptors([errorInterceptor])
        ),
        provideHttpClientTesting()
      ]
    });

    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
    vi.spyOn(console, 'error').mockImplementation(() => { });
  });

  afterEach(() => {
    httpMock.verify();
    vi.restoreAllMocks();
  });

  it('should rethrow HTTP errors', () => {
    let receivedError: HttpErrorResponse | undefined;

    http.get('/api/products').subscribe({
      error: error => {
        receivedError = error;
      }
    });

    const request = httpMock.expectOne('/api/products');

    request.flush('Server error', {
      status: 500,
      statusText: 'Internal Server Error'
    });

    expect(receivedError).toBeInstanceOf(HttpErrorResponse);
    expect(receivedError?.status).toBe(500);
  });

  it('should log a network error and rethrow it', () => {
    let receivedError: HttpErrorResponse | undefined;

    http.get('/api/products').subscribe({
      error: error => {
        receivedError = error;
      }
    });

    const request = httpMock.expectOne('/api/products');
    request.error(new ProgressEvent('error'));

    expect(receivedError).toBeInstanceOf(HttpErrorResponse);
    expect(receivedError?.status).toBe(0);

    expect(console.error).toHaveBeenCalledWith(
      'Network error. Please check your connection.'
    );
  });

  it('should log a not found error and rethrow it', () => {
    let receivedError: HttpErrorResponse | undefined;

    http.get('/api/products').subscribe({
      error: error => {
        receivedError = error;
      }
    });

    const request = httpMock.expectOne('/api/products');

    request.flush('Not found', {
      status: 404,
      statusText: 'Not Found'
    });

    expect(receivedError).toBeInstanceOf(HttpErrorResponse);
    expect(receivedError?.status).toBe(404);

    expect(console.error).toHaveBeenCalledWith(
      'Requested resource not found.'
    );
  });

  it('should rethrow a 400 error without logging a specific message', () => {
    let receivedError: HttpErrorResponse | undefined;

    http.get('/api/products').subscribe({
      error: error => {
        receivedError = error;
      }
    });

    const request = httpMock.expectOne('/api/products');

    request.flush('Bad request', {
      status: 400,
      statusText: 'Bad Request'
    });

    expect(receivedError?.status).toBe(400);

    expect(console.error).toHaveBeenCalledTimes(1);
    expect(console.error).toHaveBeenCalledWith(
      'HTTP Error:',
      receivedError
    );
  });
});