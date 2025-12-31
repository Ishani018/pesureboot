export interface SemesterGPA {
  semester: number;
  sgpa: number;
}

// Mock data for Semesters 1 through 5 SGPA
export const mockGpaData: SemesterGPA[] = [
  { semester: 1, sgpa: 8.2 },
  { semester: 2, sgpa: 8.5 },
  { semester: 3, sgpa: 8.8 },
  { semester: 4, sgpa: 8.3 },
  { semester: 5, sgpa: 8.6 },
];

// Calculate CGPA from SGPA data
export function calculateCGPA(semesterGPAs: SemesterGPA[]): number {
  if (semesterGPAs.length === 0) return 0;
  const sum = semesterGPAs.reduce((acc, curr) => acc + curr.sgpa, 0);
  return Math.round((sum / semesterGPAs.length) * 100) / 100;
}

