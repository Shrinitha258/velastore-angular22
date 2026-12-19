import { HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {

  return next(req).pipe(
    catchError(error => {

      console.error('HTTP Error:', error);

      if (error?.status === 0) {
        console.error('Network error. Please check your connection.');
      } else if (error?.status === 404) {
        console.error('Requested resource not found.');
      } else if (error?.status >= 500) {
        console.error('Server error. Please try again later.');
      }

      return throwError(() => error);
    })
  );
};