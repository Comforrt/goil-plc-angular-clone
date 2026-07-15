import { Component } from '@angular/core';

interface Product {
  icon: string;
  name: string;
  description: string;
}

@Component({
  selector: 'app-lubricants',
  templateUrl: './lubricants.component.html',
  styleUrls: ['./lubricants.component.css']
})
export class LubricantsComponent {
  // NOTE: goil.com.gh blocks hotlinking of its product photos, so real bottle
  // images won't render on another domain. Using Bootstrap Icons here instead —
  // swap `icon` for an `image` path in src/assets once you have real product shots.
  products: Product[] = [
    {
      icon: 'bi-droplet-fill',
      name: 'Super Synthetic 0W/20',
      description: 'A low viscosity engine oil engineered for modern high-efficiency engines.'
    },
    {
      icon: 'bi-droplet-fill',
      name: 'Super Synthetic 0W/30',
      description: 'A cutting-edge synthetic oil built for superior engine protection.'
    },
    {
      icon: 'bi-droplet-half',
      name: 'Super Synthetic 5W/40',
      description: 'Full synthetic technology that exceeds the latest industry specifications.'
    },
    {
      icon: 'bi-droplet-half',
      name: 'Diesel Synthetic SAE 15W/40',
      description: 'Robust engine oil developed to reduce oil consumption in diesel engines.'
    },
    {
      icon: 'bi-gear-fill',
      name: 'Steering Fluid',
      description: 'A power steering fluid dedicated to smooth, reliable steering performance.'
    },
    {
      icon: 'bi-thermometer-half',
      name: 'GOIL Radiator Coolant',
      description: 'Radiator coolant solution specially formulated for optimal engine cooling.'
    },
    {
      icon: 'bi-gear-wide-connected',
      name: 'GOIL ATF III',
      description: 'Automatic transmission fluid blended from high quality base stocks.'
    },
    {
      icon: 'bi-droplet',
      name: 'GOIL Brake Fluid DOT 4',
      description: 'A yellow-coloured liquid expressly formulated for disc and drum brake systems.'
    }
  ];
}
