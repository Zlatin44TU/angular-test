import { Component, inject, OnInit } from '@angular/core';
import { HousingLocation } from '../housing-location/housing-location';
import { HousinglocationInfo } from '../housinglocation';
import { HousingService } from '../housing-service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [HousingLocation],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})

export class Home implements OnInit {
  private housingService: HousingService = inject(HousingService);
  errorMsg = '';
  housingLocationList: HousinglocationInfo[] = [];
  filteredLocationList: HousinglocationInfo[] = [];

  ngOnInit(): void {
    this.housingService.getAllHousingLocations().subscribe({
      next: (response: HousinglocationInfo[]) => {
        console.log(response);
        this.housingLocationList = response;
        this.filteredLocationList = response;
      },
      error: (error: HttpErrorResponse) => {
        console.log(error.message);
        this.errorMsg = error.message;
      }
    })
  }

  filterResults(text: string) {
    if (!text) {
      this.filteredLocationList = this.housingLocationList;
      return;
    }

    this.filteredLocationList = this.housingLocationList.filter((housingLocation) =>
      housingLocation?.city.toLowerCase().includes(text.toLowerCase()),
    );
  }
}
