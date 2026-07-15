import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppComponent } from './app.component';
import { NavbarComponent } from './components/navbar/navbar.component';
import { HeroCarouselComponent } from './components/hero-carousel/hero-carousel.component';
import { WhoWeAreComponent } from './components/who-we-are/who-we-are.component';
import { ServicesComponent } from './components/services/services.component';
import { LubricantsComponent } from './components/lubricants/lubricants.component';
import { TestimonialsComponent } from './components/testimonials/testimonials.component';
import { NewsComponent } from './components/news/news.component';
import { FooterComponent } from './components/footer/footer.component';

@NgModule({
  declarations: [
    AppComponent,
    NavbarComponent,
    HeroCarouselComponent,
    WhoWeAreComponent,
    ServicesComponent,
    LubricantsComponent,
    TestimonialsComponent,
    NewsComponent,
    FooterComponent
  ],
  imports: [BrowserModule, FormsModule],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
