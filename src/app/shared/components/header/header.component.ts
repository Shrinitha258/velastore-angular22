import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-header', 
  standalone: true, 
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html', 
  styleUrl: './header.component.scss'
})

export class HeaderComponent { 
  cartCount = input(0); 
}
