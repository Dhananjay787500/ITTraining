import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

// Components
import { HeaderComponent } from './components/layout/header/header.component';
import { FooterComponent } from './components/layout/footer/footer.component';
import { SidebarComponent } from './components/layout/sidebar/sidebar.component';
import { NavbarComponent } from './components/layout/navbar/navbar.component';

// Public Components
import { HomeComponent } from './pages/public/home/home.component';
import { CoursesComponent } from './pages/public/courses/courses.component';
import { CourseDetailComponent } from './pages/public/course-detail/course-detail.component';
import { AboutComponent } from './pages/public/about/about.component';
import { ContactComponent } from './pages/public/contact/contact.component';
import { LoginComponent } from './pages/auth/login/login.component';
import { RegisterComponent } from './pages/auth/register/register.component';

// Student Components
import { StudentDashboardComponent } from './pages/student/dashboard/dashboard.component';
import { StudentCoursesComponent } from './pages/student/courses/courses.component';
import { StudentCertificatesComponent } from './pages/student/certificates/certificates.component';

// Admin Components
import { AdminDashboardComponent } from './pages/admin/dashboard/dashboard.component';
import { AdminCoursesComponent } from './pages/admin/courses/admin-courses.component';
import { AdminStudentsComponent } from './pages/admin/students/admin-students.component';
import { AdminEnrollmentsComponent } from './pages/admin/enrollments/admin-enrollments.component';
import { AdminCertificatesComponent } from './pages/admin/certificates/admin-certificates.component';

// Shared Components
import { LoadingSpinnerComponent } from './components/shared/loading-spinner/loading-spinner.component';
import { AlertComponent } from './components/shared/alert/alert.component';
import { PaginationComponent } from './components/shared/pagination/pagination.component';
import { SearchComponent } from './components/shared/search/search.component';

// Certificate Verification
import { CertificateVerificationComponent } from './pages/certificate-verification/certificate-verification.component';

@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    SidebarComponent,
    NavbarComponent,
    HomeComponent,
    CoursesComponent,
    CourseDetailComponent,
    AboutComponent,
    ContactComponent,
    LoginComponent,
    RegisterComponent,
    StudentDashboardComponent,
    StudentCoursesComponent,
    StudentCertificatesComponent,
    AdminDashboardComponent,
    AdminCoursesComponent,
    AdminStudentsComponent,
    AdminEnrollmentsComponent,
    AdminCertificatesComponent,
    LoadingSpinnerComponent,
    AlertComponent,
    PaginationComponent,
    SearchComponent,
    CertificateVerificationComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    FormsModule,
    ReactiveFormsModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
