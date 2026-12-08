import { Component, inject } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { HousinglocationInfo } from '../housinglocation';
import { HousingService } from '../housing-service';

@Component({
  imports: [HousingLocation],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  housingLocationList: HousinglocationInfo[] = [];
  housingService: HousingService; // inject(HousingService);

  constructor(hs: HousingService) {
    this.housingService = hs;
    this.housingLocationList = this.housingService.getAllHousingLocations();
  }
}
