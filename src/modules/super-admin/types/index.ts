export interface UserDirectoryRecord {
  id: string;
  name: string;
  email: string;
  department: string;
  semester: string;
  registrationId: string;
  roles: string[];
  isApproved?: boolean;
  createdAt: string;
}

export interface CustomRole {
  name: string;
  slug: string;
  color: string;
  desc: string;
}

export type FacultyAction = "approve" | "revoke";
