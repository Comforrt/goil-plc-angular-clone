import { Component } from '@angular/core';

interface ServiceCard {
  icon: string;
  title: string;
  description: string;
  link: string;
}

@Component({
  selector: 'app-services',
  templateUrl: './services.component.html',
  styleUrls: ['./services.component.css']
})
export class ServicesComponent {
  services: ServiceCard[] = [
    {
      icon: 'bi-airplane',
      title: 'Aviation',
      description:
        'GOIL is one of the leading suppliers of Jet fuel into wing at the Kotoka International Airport, Takoradi Airforce Base and Kumasi Airport.',
      link: '#'
    },
    {
      icon: 'bi-tsunami',
      title: 'Bunkering',
      description:
        'GOIL PLC has attained the enviable Integrated Management System (Quality, Health, Safety and Environment) certified ISO 9001:2015, ISO 14001:2015.',
      link: '#'
    },
    {
      icon: 'bi-credit-card-2-front',
      title: 'GOCard',
      description:
        'An electronic card system providing prepaid services. It allows monitoring of fuel consumption and eliminates the need to carry cash.',
      link: '#'
    },
    {
      icon: 'bi-tools',
      title: 'Lube Bay',
      description:
        'GOIL has over 181 lube bays spread across all the regions and the company\u2019s eight demarcated zones in the country.',
      link: '#'
    }
  ];
}
