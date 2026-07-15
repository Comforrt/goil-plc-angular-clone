import { Component } from '@angular/core';

interface NavLink {
  label: string;
  link: string;
  children?: { label: string; link: string }[];
}

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  navLinks: NavLink[] = [
    { label: 'Home', link: '#' },
    {
      label: 'About Us',
      link: '#',
      children: [
        { label: 'Our Story', link: '#' },
        { label: 'Story behind the GOIL logo', link: '#' },
        { label: 'Board Of Directors', link: '#' },
        { label: 'Executive Management', link: '#' },
        { label: 'CSR', link: '#' }
      ]
    },
    {
      label: 'Products & Services',
      link: '#',
      children: [
        { label: 'GOCard', link: '#' },
        { label: 'LPG', link: '#' },
        { label: 'Lubricants', link: '#' },
        { label: 'Fuels', link: '#' },
        { label: 'Lube Bay', link: '#' },
        { label: 'Fuel Retailing', link: '#' },
        { label: 'Bunkering', link: '#' },
        { label: 'Fuel Coupons', link: '#' },
        { label: 'Aviation', link: '#' },
        { label: 'Non-Fuels & Retail', link: '#' }
      ]
    },
    {
      label: 'Investor Relations',
      link: '#',
      children: [
        { label: 'Annual Reports', link: '#' },
        { label: 'Our Share Price', link: '#' },
        { label: 'Investor and Government Relations', link: '#' }
      ]
    },
    {
      label: 'Media Center',
      link: '#',
      children: [
        { label: 'News', link: '#' },
        { label: 'Gallery', link: '#' },
        { label: 'Video', link: '#' }
      ]
    },
    {
      label: 'HSSEQ',
      link: '#',
      children: [
        { label: 'HSSEQ Profile', link: '#' },
        { label: 'HSSEQ Policy', link: '#' },
        { label: 'HSSEQ Vision', link: '#' }
      ]
    },
    {
      label: 'Contact Us',
      link: '#',
      children: [
        { label: 'How to contact us', link: '#' },
        { label: 'Zonal Offices', link: '#' }
      ]
    },
    {
      label: 'Subsidiaries',
      link: '#',
      children: [
        { label: 'GOIL Upstream', link: '#' },
        { label: 'GOBitumen', link: '#' },
        { label: 'GOEnergy', link: '#' }
      ]
    }
  ];

  audience: 'individual' | 'corporate' = 'individual';

  setAudience(value: 'individual' | 'corporate'): void {
    this.audience = value;
  }
}
