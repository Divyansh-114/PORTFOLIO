export interface Certification {
  id: string
  title: string
  issuingOrganization: string
  issueDate: string
  expirationDate: string
  credentialId: string
  credentialUrl: string
  certificateImage: string
  certificatePdf: string
  category: string
  featured: boolean
}

// TODO: Add certificates with verified details. Use blank strings for missing details and file URLs.
export const certifications: Certification[] = []
