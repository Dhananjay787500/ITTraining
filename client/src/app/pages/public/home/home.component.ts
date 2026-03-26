import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CourseService } from '../../../services/course.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  featuredCourses: any[] = [];
  domains: string[] = [];
  isLoading = true;

  constructor(
    private courseService: CourseService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadFeaturedCourses();
    this.loadDomains();
  }

  loadFeaturedCourses(): void {
    this.courseService.getFeaturedCourses().subscribe({
      next: (response) => {
        this.featuredCourses = response.courses;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading featured courses:', error);
        this.isLoading = false;
      }
    });
  }

  loadDomains(): void {
    this.courseService.getDomains().subscribe({
      next: (response) => {
        this.domains = response.domains;
      },
      error: (error) => {
        console.error('Error loading domains:', error);
      }
    });
  }

  viewCourseDetails(courseId: string): void {
    this.router.navigate(['/courses', courseId]);
  }

  viewAllCourses(): void {
    this.router.navigate(['/courses']);
  }

  navigateToRegister(): void {
    this.router.navigate(['/register']);
  }

  navigateToCertificateVerification(): void {
    this.router.navigate(['/verify-certificate']);
  }
}
