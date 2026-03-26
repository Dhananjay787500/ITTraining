import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CertificateService } from '../../services/certificate.service';

@Component({
  selector: 'app-certificate-verification',
  templateUrl: './certificate-verification.component.html',
  styleUrls: ['./certificate-verification.component.scss']
})
export class CertificateVerificationComponent {
  verificationForm: FormGroup;
  isVerifying = false;
  verificationResult: any = null;
  error: string | null = null;

  constructor(
    private fb: FormBuilder,
    private certificateService: CertificateService
  ) {
    this.verificationForm = this.fb.group({
      certificateId: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  verifyCertificate(): void {
    if (this.verificationForm.invalid) {
      this.verificationForm.markAllAsTouched();
      return;
    }

    const certificateId = this.verificationForm.get('certificateId')?.value;
    this.isVerifying = true;
    this.error = null;
    this.verificationResult = null;

    this.certificateService.verifyCertificate(certificateId).subscribe({
      next: (response) => {
        this.verificationResult = response;
        this.isVerifying = false;
      },
      error: (err) => {
        this.error = err.error?.message || 'Failed to verify certificate. Please try again.';
        this.isVerifying = false;
      }
    });
  }

  resetForm(): void {
    this.verificationForm.reset();
    this.verificationResult = null;
    this.error = null;
  }

  get certificateId() {
    return this.verificationForm.get('certificateId');
  }
}
