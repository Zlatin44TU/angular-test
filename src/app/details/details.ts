import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { HousingService } from '../housing-service';
import { HousinglocationInfo } from '../housinglocation';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-details',
  styleUrl: './details.css',
  templateUrl: './details.html'
})

export class Details implements OnInit{
  route: ActivatedRoute;
  private housingService: HousingService = inject(HousingService);
  housingLocationId = -1;
  housingLocation: HousinglocationInfo | undefined;

  applyForm = new FormGroup({
    firstName: new FormControl(''),
    lastName: new FormControl(''),
    email: new FormControl(''),
  });

  constructor(activatedRoute: ActivatedRoute,) {
    this.route = activatedRoute;

    this.housingLocationId = Number(this.route.snapshot.params['id']);
  } 

  ngOnInit(): void {
    this.housingService.getHousingLocationById(this.housingLocationId)
      .subscribe({
        next: (response: HousinglocationInfo) => {
          this.housingLocation = response;
        },
        error: (error: HttpErrorResponse) => {
          console.log(error.message);
        }
    });
  }

  submitApplication() {
    this.housingService.submitApplication(
      this.applyForm.value.firstName ?? '',
      this.applyForm.value.lastName ?? '',
      this.applyForm.value.email ?? ''
    );
  }
}
