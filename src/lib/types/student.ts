// Student TypeScript Interfaces

export interface Student {
  id: string;
  srn: string;
  email: string;
  name: string;
  role: "STUDENT" | "FACULTY" | "ADMIN";
  semester: number | null;
  section: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Note: Enrollment is a separate type that can be imported from a shared types file

