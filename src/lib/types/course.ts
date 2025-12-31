// Course TypeScript Interfaces

export interface Course {
  id: string;
  code: string;
  name: string;
  credits: number;
  description: string | null;
  createdAt: Date;
  updatedAt: Date;
}

// Note: Enrollment, Attendance, and InternalMarks are defined in their respective files
// to avoid circular dependencies

