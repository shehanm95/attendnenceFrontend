export interface Address {
  id?: number;
  street?: string;
  city?: string;
  state?: string;
  postalCode?: string;
}

export interface Employee {
  id?: number;

  // Personal Information
  firstName: string;
  lastName: string;
  personalPhone?: string;
  personalEmail?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;

  // Multipart image file (optional for create/update)
  profilePicture?: File | null;

  // Addresses
  permanentAddress?: Address;
  currentAddress?: Address;

  // Only file name stored on backend
  profilePicturePath?: string;

  // Official Info (view-only, not sent on creation usually)
  officialEmail?: string;
  officialPhone?: string;
  designation?: string;
  department?: string;
}
