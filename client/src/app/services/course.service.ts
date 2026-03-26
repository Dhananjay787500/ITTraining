import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Course {
  _id: string;
  title: string;
  description: string;
  domain: string;
  type: string;
  duration: {
    value: number;
    unit: string;
  };
  price: number;
  curriculum: Array<{
    module: string;
    topics: string[];
    duration: string;
  }>;
  outcomes: string[];
  prerequisites: string[];
  mode: string;
  maxStudents: number;
  currentEnrollments: number;
  thumbnail: string;
  isActive: boolean;
  rating: {
    average: number;
    count: number;
  };
  instructor?: {
    name: string;
    bio: string;
    experience: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CourseFilter {
  domain?: string;
  type?: string;
  mode?: string;
  search?: string;
  page?: number;
  limit?: number;
}

@Injectable({
  providedIn: 'root'
})
export class CourseService {
  private apiUrl = 'http://localhost:5000/api/courses';

  constructor(private http: HttpClient) {}

  getAllCourses(filter?: CourseFilter): Observable<{ courses: Course[], pagination: any }> {
    const params = this.buildQueryParams(filter);
    return this.http.get<{ courses: Course[], pagination: any }>(`${this.apiUrl}`, { params });
  }

  getCourseById(id: string): Observable<{ course: Course }> {
    return this.http.get<{ course: Course }>(`${this.apiUrl}/${id}`);
  }

  getFeaturedCourses(): Observable<{ courses: Course[] }> {
    return this.http.get<{ courses: Course[] }>(`${this.apiUrl}/featured/list`);
  }

  getDomains(): Observable<{ domains: string[] }> {
    return this.http.get<{ domains: string[] }>(`${this.apiUrl}/domains/list`);
  }

  createCourse(courseData: Partial<Course>): Observable<{ course: Course; message: string }> {
    const headers = this.getAuthHeaders();
    return this.http.post<{ course: Course; message: string }>(`${this.apiUrl}`, courseData, { headers });
  }

  updateCourse(id: string, courseData: Partial<Course>): Observable<{ course: Course; message: string }> {
    const headers = this.getAuthHeaders();
    return this.http.put<{ course: Course; message: string }>(`${this.apiUrl}/${id}`, courseData, { headers });
  }

  deleteCourse(id: string): Observable<{ message: string }> {
    const headers = this.getAuthHeaders();
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${id}`, { headers });
  }

  private buildQueryParams(filter?: CourseFilter): any {
    const params: any = {};
    if (filter) {
      Object.keys(filter).forEach(key => {
        if (filter[key as keyof CourseFilter] !== undefined && filter[key as keyof CourseFilter] !== '') {
          params[key] = filter[key as keyof CourseFilter];
        }
      });
    }
    return params;
  }

  private getAuthHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }
}
