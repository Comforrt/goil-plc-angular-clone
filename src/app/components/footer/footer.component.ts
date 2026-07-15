import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  productsServices = [
    'GOCard',
    'LPG',
    'Lubricants',
    'Lube Bay',
    'Fuel Retailing',
    'Bunkering',
    'Fuel Coupons',
    'Aviation'
  ];

  aboutLinks = ['About Us', 'Story behind the GOIL logo', 'Board Of Directors', 'Executive Management', 'CSR'];

  downloads = ['Annual Reports', 'Upstream Brochure'];
}
