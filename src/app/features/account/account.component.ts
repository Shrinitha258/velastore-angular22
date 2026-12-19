import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({ 
  selector: 'app-account', 
  standalone: true, 
  imports: [FormsModule], 
  templateUrl: './account.component.html', 
  styleUrl: './account.component.scss' 
})

export class AccountComponent {
  email = ''; password = ''; 
  readonly signedIn = signal(false);

  signIn(): void { 
    this.signedIn.set(true); 
  }

  signOut(): void { 
    this.signedIn.set(false); 
    this.password = ''; 
  }
}
