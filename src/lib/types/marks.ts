// Internal Marks TypeScript Interfaces

export interface InternalMarks {
  id: string;
  enrollmentId: string;
  isa1: number | null; // Internal Assessment 1 (out of 50)
  isa2: number | null; // Internal Assessment 2 (out of 50)
  assignment: number | null; // Assignment marks (out of 50)
  esa: number | null; // End Semester Assessment (out of 100)
  total: number | null; // Calculated total
  grade: string | null; // Letter grade (S, A, B, C, D, E, F)
  lastUpdated: Date;
  userId: string;
  courseId: string;
}

export interface MarksBreakdown {
  isa1: number;
  isa2: number;
  assignment: number;
  esa: number;
  total: number;
  grade: string;
}

export type Grade = "S" | "A" | "B" | "C" | "D" | "E" | "F";

// Grade calculation logic
export function calculateGrade(total: number): Grade {
  if (total >= 90) return "S";
  if (total >= 80) return "A";
  if (total >= 70) return "B";
  if (total >= 60) return "C";
  if (total >= 50) return "D";
  if (total >= 40) return "E";
  return "F";
}

// Calculate total marks from components
export function calculateTotalMarks(
  isa1: number | null,
  isa2: number | null,
  assignment: number | null,
  esa: number | null
): number | null {
  if (isa1 === null || isa2 === null || assignment === null || esa === null) {
    return null;
  }
  // ISA1 + ISA2 + Assignment (out of 50 each) = 50% of total
  // ESA (out of 100) = 50% of total
  // So: (ISA1 + ISA2 + Assignment) / 3 * 0.5 + ESA * 0.5
  const internalTotal = (isa1 + isa2 + assignment) / 3;
  return Math.round((internalTotal * 0.5 + esa * 0.5) * 100) / 100;
}

