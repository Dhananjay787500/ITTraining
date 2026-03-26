import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Certificate {
  _id: string;
  certificateId: string;
  student: {
    name: string;
    email: string;
    phone?: string;
  };
  course: {
    title: string;
    domain: string;
    type: string;
  };
  issueDate: string;
  completionDate: string;
  grade: string;
  score?: number;
  status: 'active' | 'revoked' | 'expired';
  instructorSignature?: {
    name: string;
    title: string;
    signatureUrl?: string;
  };
  verificationCount: number;
  lastVerified?: string;
  additionalInfo?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CertificateVerificationResponse {
  valid: boolean;
  message: string;
  certificate?: Certificate;
}

@Injectable({
  providedIn: 'root'
})
export class CertificateService {
  private apiUrl = 'http://localhost:5000/api/certificates';

  constructor(private http: HttpClient) {}

  verifyCertificate(certificateId: string): Observable<CertificateVerificationResponse> {
    return this.http.get<CertificateVerificationResponse>(`${this.apiUrl}/verify/${certificateId}`);
  }

  getMyCertificates(): Observable<{ certificates: Certificate[] }> {
    const headers = this.getAuthHeaders();
    return this.http.get<{ certificates: Certificate[] }>(`${this.apiUrl}/my`, { headers });
  }

  getAllCertificates(filter?: any): Observable<{ certificates: Certificate[], pagination: any }> {
    const headers = this.getAuthHeaders();
    const params = this.buildQueryParams(filter);
    return this.http.get<{ certificates: Certificate[], pagination: any }>(`${this.apiUrl}`, { headers, params });
  }

  getCertificateById(id: string): Observable<{ certificate: Certificate }> {
    const headers = this.getAuthHeaders();
    return this.http.get<{ certificate: Certificate }>(`${this.apiUrl}/${id}`, { headers });
  }

  createCertificate(certificateData: any): Observable<{ certificate: Certificate; message: string }> {
    const headers = this.getAuthHeaders();
    return this.http.post<{ certificate: Certificate; message: string }>(`${this.apiUrl}`, certificateData, { headers });
  }

  updateCertificate(id: string, certificateData: Partial<Certificate>): Observable<{ certificate: Certificate; message: string }> {
    const headers = this.getAuthHeaders();
    return this.http.put<{ certificate: Certificate; message: string }>(`${this.apiUrl}/${id}`, certificateData, { headers });
  }

  revokeCertificate(id: string, reason: string): Observable<{ certificate: Certificate; message: string }> {
    const headers = this.getAuthHeaders();
    return this.http.patch<{ certificate: Certificate; message: string }>(`${this.apiUrl}/${id}/revoke`, { reason }, { headers });
  }

  private buildQueryParams(filter?: any): any {
    const params: any = {};
    if (filter) {
      Object.keys(filter).forEach(key => {
        if (filter[key] !== undefined && filter[key] !== '') {
          params[key] = filter[key];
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
