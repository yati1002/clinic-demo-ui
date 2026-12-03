import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface VisitRequest {
  patientId: string | null | undefined;
  visitType: string | null | undefined;
  planCode: string | null | undefined;
}

@Injectable({ providedIn: 'root' })
export class VisitService {
  constructor(private http: HttpClient) {}

  createVisit(request: VisitRequest): Observable<void> {
    return this.http.post<void>('/api/visits', request);
  }
}
