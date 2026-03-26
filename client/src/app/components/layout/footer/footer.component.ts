import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent {
  currentYear: number = new Date().getFullYear();
  
  quickLinks = [
    { title: 'Home', route: '/' },
    { title: 'Courses', route: '/courses' },
    { title: 'About Us', route: '/about' },
    { title: 'Contact', route: '/contact' },
    { title: 'Verify Certificate', route: '/verify-certificate' }
  ];
  
  services = [
    { title: 'On-Job Training', route: '/courses?type=On-Job Training' },
    { title: 'Workshops', route: '/courses?type=Workshop' },
    { title: 'Internships', route: '/courses?type=Internship' }
  ];
  
  domains = [
    { title: 'Data Science', route: '/courses?domain=Data Science' },
    { title: 'Web Development', route: '/courses?domain=Web Development' },
    { title: 'AI/ML', route: '/courses?domain=AI/ML' },
    { title: 'Cybersecurity', route: '/courses?domain=Cybersecurity' },
    { title: 'Cloud Computing', route: '/courses?domain=Cloud Computing' }
  ];
  
  contactInfo = {
    email: 'info@ittraininginstitute.com',
    phone: '+1 (555) 123-4567',
    address: '123 Tech Street, Silicon Valley, CA 94025'
  };
  
  socialLinks = [
    { icon: 'fab fa-facebook', url: '#' },
    { icon: 'fab fa-twitter', url: '#' },
    { icon: 'fab fa-linkedin', url: '#' },
    { icon: 'fab fa-instagram', url: '#' },
    { icon: 'fab fa-youtube', url: '#' }
  ];
}
