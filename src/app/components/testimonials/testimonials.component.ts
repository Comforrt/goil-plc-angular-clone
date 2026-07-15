import { Component } from '@angular/core';

interface Testimonial {
  avatar: string;
  quote: string;
  name: string;
  company: string;
}

@Component({
  selector: 'app-testimonials',
  templateUrl: './testimonials.component.html',
  styleUrls: ['./testimonials.component.css']
})
export class TestimonialsComponent {
  // NOTE: goil.com.gh blocks hotlinking, so its media URLs return broken images
  // on other domains. i.pravatar.cc is a placeholder-avatar service built for
  // exactly this use case. Replace with real headshots in src/assets when available.
  testimonials: Testimonial[] = [
    {
      avatar: 'https://i.pravatar.cc/150?img=47',
      quote:
        'The GOCard helps us to cut down cost because we are a manufacturing company, and also helps us monitor every vehicle, every load, and every usage of all the cards for our drivers.',
      name: 'Rebecca Owusu-Ansah',
      company: 'Graphic'
    },
    {
      avatar: 'https://i.pravatar.cc/150?img=52',
      quote:
        'Our expatriate division has qualified inspectors that inspect the trucks and certify the checklist before endorsing a certificate. This reduces accident rates significantly.',
      name: 'Nii Okpey Moses Mensah',
      company: 'Trust Logistics'
    },
    {
      avatar: 'https://i.pravatar.cc/150?img=13',
      quote:
        'GOIL has supported our operations over the years with excellent fuel supply. They also introduced the GOCard which has improved transparency and reduced fraud.',
      name: 'Nana Akomea',
      company: 'State Transport Company (STC)'
    }
  ];
}
