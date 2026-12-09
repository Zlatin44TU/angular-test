import { inject, Service } from '@angular/core';
import { HousinglocationInfo } from './housinglocation';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, Observable, throwError } from 'rxjs';

@Service()
export class HousingService {
  private http: HttpClient = inject(HttpClient);
  private readonly serverUrl = "http://localhost:3000";

  getAllHousingLocations(): Observable<HousinglocationInfo[]> {
    return this.http.get<HousinglocationInfo[]>(this.serverUrl + "/locations")
      .pipe(
        catchError((error: HttpErrorResponse) => {
          console.error(error.message);
          return throwError(() => error);
        })
      );
  }

  getHousingLocationById(id: number): Observable<HousinglocationInfo> {
    return this.http.request<HousinglocationInfo>('GET', `${this.serverUrl}/locations/${id}`);
  }

  submitApplication(firstName: string, lastName: string, email: string) {
    console.log(
      `Homes application received: firstName: ${firstName}, lastName: ${lastName}, email: ${email}.`,
    );
  }
}
