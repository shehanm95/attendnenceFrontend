// AddressDTO interface
export interface Address {
  id?: number;           // optional, since it might not be sent initially
  street?: string;
  city?: string;
  state?: string;
  postalCode?: string;
}

// Employee interface
export interface Employee {
  id?: number;
  firstName?: string;
  lastName?: string;
  personalPhone?: string;
  personalEmail?: string;
  emergencyContactName?: string;
  emergencyContactPhone?: string;
  profilePicture?: File | null;  // file upload, optional
  permanentAddress?: Address;
  currentAddress?: Address;
  profilePicturePath?: string;   // file name only, probably returned from backend
  officialEmail?: string;        // view-only, might come from backend
  officialPhone?: string;        // view-only
  designation?: string;
  department?: string;
}
