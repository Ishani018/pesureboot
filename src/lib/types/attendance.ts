// Attendance TypeScript Interfaces

export interface Attendance {
  id: string;
  enrollmentId: string;
  classesConducted: number;
  classesAttended: number;
  history: AttendanceHistory[] | null;
  lastUpdated: Date;
  userId: string;
  courseId: string;
}

export interface AttendanceHistory {
  date: string; // ISO date string
  status: "PRESENT" | "ABSENT" | "LATE" | "EXCUSED";
  classType: "LECTURE" | "LAB" | "TUTORIAL";
  remarks?: string;
}

export interface CourseAttendance {
  courseCode: string;
  courseName: string;
  classesConducted: number;
  classesAttended: number;
  credits: number;
}

export interface BunkCalculation {
  currentPercentage: number;
  safeBunks: number;
  classesNeeded: number;
}

/**
 * Calculates attendance statistics including current percentage, safe bunks, and classes needed
 * @param conducted - Total classes conducted
 * @param attended - Total classes attended
 * @returns Object with currentPercentage, safeBunks, and classesNeeded
 */
export function calculateBunks(
  conducted: number,
  attended: number
): BunkCalculation {
  // Calculate current percentage (rounded to 2 decimal places)
  const currentPercentage =
    conducted > 0 ? Math.round((attended / conducted) * 10000) / 100 : 0;

  // Calculate safe bunks: how many classes can be missed while staying above 75%
  // If we bunk X more classes: (attended) / (conducted + X) >= 0.75
  // Solving: attended >= 0.75 * (conducted + X)
  // attended >= 0.75 * conducted + 0.75 * X
  // attended - 0.75 * conducted >= 0.75 * X
  // X <= (attended - 0.75 * conducted) / 0.75
  let safeBunks = 0;
  if (currentPercentage > 75) {
    const maxBunks = Math.floor((attended - 0.75 * conducted) / 0.75);
    safeBunks = Math.max(0, maxBunks);
  }

  // Calculate classes needed: if below 75%, how many must be attended consecutively to reach 75%
  // If we attend Y more classes: (attended + Y) / (conducted + Y) >= 0.75
  // Solving: attended + Y >= 0.75 * (conducted + Y)
  // attended + Y >= 0.75 * conducted + 0.75 * Y
  // attended - 0.75 * conducted >= 0.75 * Y - Y
  // attended - 0.75 * conducted >= -0.25 * Y
  // Y >= (0.75 * conducted - attended) / 0.25
  let classesNeeded = 0;
  if (currentPercentage < 75) {
    const required = (0.75 * conducted - attended) / 0.25;
    classesNeeded = Math.ceil(Math.max(0, required));
  }

  return {
    currentPercentage,
    safeBunks,
    classesNeeded,
  };
}

// Mock data for 5 Semester 6 CSE courses
export const mockAttendanceData: CourseAttendance[] = [
  {
    courseCode: "CS601",
    courseName: "Cloud Computing",
    classesConducted: 40,
    classesAttended: 32,
    credits: 4,
  },
  {
    courseCode: "CS602",
    courseName: "Machine Learning",
    classesConducted: 42,
    classesAttended: 35,
    credits: 4,
  },
  {
    courseCode: "CS603",
    courseName: "Compiler Design",
    classesConducted: 38,
    classesAttended: 28,
    credits: 3,
  },
  {
    courseCode: "CS604",
    courseName: "Distributed Systems",
    classesConducted: 40,
    classesAttended: 38,
    credits: 4,
  },
  {
    courseCode: "CS605",
    courseName: "Software Engineering",
    classesConducted: 36,
    classesAttended: 25,
    credits: 3,
  },
];
