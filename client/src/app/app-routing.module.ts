import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './guards/auth.guard';
import { AdminGuard } from './guards/admin.guard';

// Public Routes
import { HomeComponent } from './pages/public/home/home.component';
import { CoursesComponent } from './pages/public/courses/courses.component';
import { CourseDetailComponent } from './pages/public/course-detail/course-detail.component';
import { AboutComponent } from './pages/public/about/about.component';
import { ContactComponent } from './pages/public/contact/contact.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';
import { CertificateVerificationComponent } from './pages/certificate-verification/certificate-verification.component';

// Student Routes
import { StudentDashboardComponent } from './pages/student/dashboard/dashboard.component';
import { StudentCoursesComponent } from './pages/student/courses/courses.component';
import { StudentCertificatesComponent } from './pages/student/certificates/certificates.component';

// Admin Routes
import { AdminDashboardComponent } from './pages/admin/dashboard/dashboard.component';
import { AdminCoursesComponent } from './pages/admin/courses/admin-courses.component';
import { AdminStudentsComponent } from './pages/admin/students/admin-students.component';
import { AdminEnrollmentsComponent } from './pages/admin/enrollments/admin-enrollments.component';
import { AdminCertificatesComponent } from './pages/admin/certificates/admin-certificates.component';

const routes: Routes = [
  // Public Routes
  { path: '', component: HomeComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'courses/:id', component: CourseDetailComponent },
  { path: 'about', component: AboutComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'verify-certificate', component: CertificateVerificationComponent },
  
  // Auth Routes
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  
  // Student Routes (Protected)
  {
    path: 'student',
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: StudentDashboardComponent },
      { path: 'courses', component: StudentCoursesComponent },
      { path: 'certificates', component: StudentCertificatesComponent }
    ]
  },
  
  // Admin Routes (Admin Only)
  {
    path: 'admin',
    canActivate: [AuthGuard, AdminGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: AdminDashboardComponent },
      { path: 'courses', component: AdminCoursesComponent },
      { path: 'students', component: AdminStudentsComponent },
      { path: 'enrollments', component: AdminEnrollmentsComponent },
      { path: 'certificates', component: AdminCertificatesComponent }
    ]
  },
  
  // Wildcard Route
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
