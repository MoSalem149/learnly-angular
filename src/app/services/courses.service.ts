import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ICourse } from '../models/course.model';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class CoursesService {
  apiUrl = `${environment.baseUrl}/courses`;
  httpClient = inject(HttpClient);

  getAllCourses(): Observable<ICourse[]> {
    return this.httpClient.get<ICourse[]>(this.apiUrl);
  }

  getCoursesByCategoryID(catID: string): Observable<ICourse[]> {
    return this.httpClient.get<ICourse[]>(`${this.apiUrl}?catId=${catID}`);
  }

  getCourseByID(cID: string): Observable<ICourse> {
    return this.httpClient.get<ICourse>(`${this.apiUrl}/${cID}`);
  }

  addCourse(course: ICourse): Observable<ICourse> {
    return this.httpClient.post<ICourse>(this.apiUrl, course);
  }

  updateCourse(courseId: string, course: ICourse): Observable<ICourse> {
    // MockAPI does not support PATCH — use PUT instead
    return this.httpClient.put<ICourse>(`${this.apiUrl}/${courseId}`, course);
  }

  deleteCourse(id: string): Observable<ICourse> {
    return this.httpClient.delete<ICourse>(`${this.apiUrl}/${id}`);
  }
}
