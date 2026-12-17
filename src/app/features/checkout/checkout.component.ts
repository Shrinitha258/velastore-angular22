import { Component, inject, OnInit, DestroyRef } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';
import { ShopService } from '../../core/services/shop.service';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({ 
  selector: 'app-checkout', 
  standalone: true, 
  imports: [ReactiveFormsModule, CurrencyPipe],
  templateUrl: './checkout.component.html', 
  styleUrl: './checkout.component.scss' 
})

export class CheckoutComponent implements OnInit {

  readonly shop = inject(ShopService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  customerDetails: any = {};

  checkoutForm = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    address: new FormControl('', Validators.required),
    city: new FormControl('', Validators.required),
    postcode: new FormControl('', [
      Validators.required,
      Validators.pattern(/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i)
    ])
  });

  ngOnInit(): void {
    this.checkoutForm.valueChanges
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(value => {
        this.customerDetails = value;
      });
  }

  placeOrder(): void {
  if (this.checkoutForm.invalid) {
    this.checkoutForm.markAllAsTouched();
    return;
  }

  this.shop.placeOrder();
  void this.router.navigate(['/orders']);
}

}
