/**
 * Seed Mock Data Script
 * 
 * This script populates the database with realistic mock data for testing.
 * Run with: npm run db:seed
 * 
 * Student: Ishani (SRN: PES1UG23CS254, Sem: 6, Branch: CSE)
 * Courses: 5 realistic CSE courses with varying attendance levels
 * Attendance: Some low (<75%), some high to test "Safe Bunk" logic
 */

import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed process...");

  // Hash password for the student
  const passwordHash = await bcrypt.hash("password123", 10);

  // 1. Create Student User
  console.log("👤 Creating student user...");
  const student = await prisma.user.upsert({
    where: { srn: "PES1UG23CS254" },
    update: {},
    create: {
      srn: "PES1UG23CS254",
      email: "ishani.pes1ug23cs254@pesu.edu",
      passwordHash,
      name: "Ishani",
      role: "STUDENT" as any,
      semester: 6,
      section: "A", // Branch: CSE (Computer Science Engineering)
    },
  });
  console.log(`✅ Created student: ${student.name} (${student.srn})`);

  // 2. Create Courses (Semester 6 CSE)
  console.log("📚 Creating courses...");
  const courses = [
    {
      code: "CS601",
      name: "Cloud Computing",
      credits: 4,
      description: "Introduction to cloud computing concepts and platforms",
    },
    {
      code: "CS602",
      name: "Machine Learning",
      credits: 4,
      description: "Fundamentals of machine learning algorithms and applications",
    },
    {
      code: "CS603",
      name: "Compiler Design",
      credits: 3,
      description: "Design and implementation of compilers",
    },
    {
      code: "CS604",
      name: "Distributed Systems",
      credits: 4,
      description: "Principles and design of distributed systems",
    },
    {
      code: "CS605",
      name: "Software Engineering",
      credits: 3,
      description: "Software development lifecycle and methodologies",
    },
  ];

  const createdCourses = [];
  for (const course of courses) {
    const created = await prisma.course.upsert({
      where: { code: course.code },
      update: {},
      create: course,
    });
    createdCourses.push(created);
    console.log(`✅ Created course: ${created.code} - ${created.name}`);
  }

  // 3. Create Enrollments with varying attendance levels
  console.log("📝 Creating enrollments with attendance data...");
  
  // Attendance scenarios:
  // - Cloud Computing: 80% (32/40) - Safe to bunk
  // - Machine Learning: 83% (35/42) - Safe to bunk
  // - Compiler Design: 73% (28/38) - Below 75%, needs attendance
  // - Distributed Systems: 95% (38/40) - Very safe
  // - Software Engineering: 69% (25/36) - Below 75%, needs attendance

  const enrollmentData = [
    {
      courseCode: "CS601",
      classesConducted: 40,
      classesAttended: 32,
      history: generateAttendanceHistory(40, 32),
    },
    {
      courseCode: "CS602",
      classesConducted: 42,
      classesAttended: 35,
      history: generateAttendanceHistory(42, 35),
    },
    {
      courseCode: "CS603",
      classesConducted: 38,
      classesAttended: 28,
      history: generateAttendanceHistory(38, 28),
    },
    {
      courseCode: "CS604",
      classesConducted: 40,
      classesAttended: 38,
      history: generateAttendanceHistory(40, 38),
    },
    {
      courseCode: "CS605",
      classesConducted: 36,
      classesAttended: 25,
      history: generateAttendanceHistory(36, 25),
    },
  ];

  for (const data of enrollmentData) {
    const course = createdCourses.find((c) => c.code === data.courseCode);
    if (!course) continue;

    // Create enrollment
    const enrollment = await prisma.enrollment.upsert({
      where: {
        userId_courseId_semester: {
          userId: student.id,
          courseId: course.id,
          semester: 6,
        },
      },
      update: {},
      create: {
        userId: student.id,
        courseId: course.id,
        semester: 6,
      },
    });

    // Create attendance record
    await prisma.attendance.upsert({
      where: { enrollmentId: enrollment.id },
      update: {
        classesConducted: data.classesConducted,
        classesAttended: data.classesAttended,
        history: data.history as any, // PostgreSQL supports Json type
      },
      create: {
        enrollmentId: enrollment.id,
        userId: student.id,
        courseId: course.id,
        classesConducted: data.classesConducted,
        classesAttended: data.classesAttended,
        history: data.history as any, // PostgreSQL supports Json type
      },
    });

    console.log(
      `✅ Created enrollment for ${course.code}: ${data.classesAttended}/${data.classesConducted} classes`
    );
  }

  // 4. Create sample internal marks
  console.log("📊 Creating sample internal marks...");
  const enrollments = await prisma.enrollment.findMany({
    where: { userId: student.id },
    include: { course: true },
  });

  for (const enrollment of enrollments) {
    // Generate random but realistic marks
    const isa1 = Math.floor(Math.random() * 10) + 40; // 40-50
    const isa2 = Math.floor(Math.random() * 10) + 40; // 40-50
    const assignment = Math.floor(Math.random() * 10) + 40; // 40-50
    const esa = Math.floor(Math.random() * 20) + 70; // 70-90

    const total = Math.round(((isa1 + isa2 + assignment) / 3) * 0.5 + esa * 0.5);
    const grade = calculateGrade(total);

    await prisma.internalMarks.upsert({
      where: { enrollmentId: enrollment.id },
      update: {
        isa1,
        isa2,
        assignment,
        esa,
        total,
        grade,
      },
      create: {
        enrollmentId: enrollment.id,
        userId: student.id,
        courseId: enrollment.courseId,
        isa1,
        isa2,
        assignment,
        esa,
        total,
        grade,
      },
    });

    console.log(
      `✅ Created marks for ${enrollment.course?.code}: Total=${total}, Grade=${grade}`
    );
  }

  console.log("🎉 Seed process completed successfully!");
}

/**
 * Generate realistic attendance history
 */
function generateAttendanceHistory(
  totalClasses: number,
  attendedClasses: number
): Array<{
  date: string;
  status: "PRESENT" | "ABSENT" | "LATE" | "EXCUSED";
  classType: "LECTURE" | "LAB" | "TUTORIAL";
}> {
  const history = [];
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - totalClasses * 2); // Spread over ~2 months

  let attendedCount = 0;
  const classTypes: Array<"LECTURE" | "LAB" | "TUTORIAL"> = [
    "LECTURE",
    "LECTURE",
    "LAB",
    "LECTURE",
    "TUTORIAL",
  ];

  for (let i = 0; i < totalClasses; i++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + i * 2); // Classes every 2 days

    const shouldAttend = attendedCount < attendedClasses;
    const status = shouldAttend
      ? Math.random() > 0.1
        ? "PRESENT"
        : "LATE"
      : "ABSENT";

    if (shouldAttend) attendedCount++;

    history.push({
      date: date.toISOString().split("T")[0],
      status,
      classType: classTypes[i % classTypes.length],
    });
  }

  return history;
}

/**
 * Calculate grade from total marks
 */
function calculateGrade(total: number): string {
  if (total >= 90) return "S";
  if (total >= 80) return "A";
  if (total >= 70) return "B";
  if (total >= 60) return "C";
  if (total >= 50) return "D";
  if (total >= 40) return "E";
  return "F";
}

main()
  .catch((e) => {
    console.error("❌ Error during seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

