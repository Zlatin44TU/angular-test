import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HousingService } from '../housing-service';
import { HousinglocationInfo } from '../housinglocation';

@Component({
  imports: [],
  selector: 'app-details',
  styleUrl: './details.css',
  templateUrl: './details.html'
})

export class Details {
  route: ActivatedRoute;
  housingService: HousingService;
  housingLocationId = -1;
  housingLocation: HousinglocationInfo | undefined;

  constructor(activatedRoute: ActivatedRoute, hs: HousingService) {
    this.route = activatedRoute;
    this.housingService = hs;

    this.housingLocationId = Number(this.route.snapshot.params['id']);

    this.housingLocation = this.housingService.getHousingLocationById(this.housingLocationId); 
  }
}
