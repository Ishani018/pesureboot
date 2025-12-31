// Enrollment TypeScript Interface
// This file contains the Enrollment type to avoid circular dependencies

import type { Student } from "./student";
import type { Course } from "./course";
import type { Attendance } from "./attendance";
import type { InternalMarks } from "./marks";

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  semester: number;
  user?: Student;
  course?: Course;
  attendance?: Attendance;
  marks?: InternalMarks;
  createdAt: Date;
  updatedAt: Date;
}

