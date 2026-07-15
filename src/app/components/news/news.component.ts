import { Component } from '@angular/core';

interface NewsItem {
  day: string;
  month: string;
  title: string;
  excerpt: string;
  link: string;
}

@Component({
  selector: 'app-news',
  templateUrl: './news.component.html',
  styleUrls: ['./news.component.css']
})
export class NewsComponent {
  newsItems: NewsItem[] = [
    {
      day: '01',
      month: 'Jul',
      title: 'New Fuel Prices',
      excerpt:
        'New fuel prices effective Wednesday, 1st July 2026 at 6am prompt. Super XP - GHC 12.79, Diesel XP - GHC \u2026',
      link: '#'
    },
    {
      day: '12',
      month: 'Jun',
      title: 'GOIL Posts Strong 2025 Performance, Sets Stage for Bigger Growth',
      excerpt:
        'GOIL PLC has held its 57th Annual General Meeting (AGM), with Board Chairman, Nana Philip Archer, highlighting the Company\u2019s resilient \u2026',
      link: '#'
    },
    {
      day: '10',
      month: 'Jun',
      title: 'GOIL\u2019s Resurgence in Ghana\u2019s Competitive Downstream Market',
      excerpt:
        'The petroleum downstream sector in Ghana is undergoing one of the most dynamic transformations in its recent history, characterised by \u2026',
      link: '#'
    }
  ];

  email = '';

  subscribe(): void {
    if (this.email) {
      alert('Thanks for subscribing, ' + this.email + '!');
      this.email = '';
    }
  }
}
