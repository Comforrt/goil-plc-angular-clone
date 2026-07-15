import { Component } from '@angular/core';

interface Slide {
  image: string;
  kicker: string;
  title: string;
}

@Component({
  selector: 'app-hero-carousel',
  templateUrl: './hero-carousel.component.html',
  styleUrls: ['./hero-carousel.component.css']
})
export class HeroCarouselComponent {
  // NOTE: goil.com.gh has hotlink protection, so its own media URLs won't render
  // on any other domain (e.g. localhost). These placeholders load reliably from
  // anywhere. Swap them for your own images in src/assets when you have real
  // photography to use — see README for instructions.
  slides: Slide[] = [
    {
      image: 'https://picsum.photos/seed/goil-energy/1600/900',
      kicker: 'WELCOME TO',
      title: 'GOOD ENERGY'
    },
    {
      image: 'https://picsum.photos/seed/goil-gocard/1600/900',
      kicker: 'GOCARD',
      title: 'THE FUEL CARD THAT GETS YOU GOING'
    },
    {
      image: 'https://picsum.photos/seed/goil-lubricants/1600/900',
      kicker: 'PERFORMANCE',
      title: 'HIGH PERFORMANCE LUBRICANTS FOR A HEALTHY ENGINE'
    }
  ];
}
