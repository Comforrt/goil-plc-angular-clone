import { Component } from '@angular/core';

@Component({
  selector: 'app-who-we-are',
  templateUrl: './who-we-are.component.html',
  styleUrls: ['./who-we-are.component.css']
})
export class WhoWeAreComponent {
  description =
    "GOIL PLC (GOIL) succeeded the marketing outfit of AGIP PETROLI, which was established in Ghana in June 1960. " +
    "In 1974, the Government of Ghana acquired 100 percent shares and changed the Company's name to Ghana Oil Company Limited. " +
    'GOIL was listed on The Ghana Stock Exchange in 2007. The Company\'s name changed to GOIL Company Limited in 2019, ' +
    "and later to GOIL PLC in 2021. This is to reflect GOIL's listed status as well as growth and expansion activities " +
    'in the petroleum and other allied sectors. The Company has a nine-member Board of Directors, and a Management ' +
    'team headed by the Group CEO & Managing Director.';
}
