/**
 * Seed Mock Data Script for PESU Academy Reboot
 * 
 * This script populates the MySQL database with demo data for testing.
 * Run with: npm run db:seed
 * 
 * Demo Data:
 * - User: Ishani (SRN: PES1UG23CS254, Sem 6)
 * - Courses: 5 CSE courses
 * - Attendance: High (95%) for one, Dangerous (70%) for another
 * - Marks: Mix of ISA/ESA marks for GPA chart demo
 */

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Starting seed process...");

  // 1. Create Student
  console.log("👤 Creating student user...");
  const student = await prisma.student.upsert({
    where: { srn: "PES1UG23CS254" },
    update: {},
    create: {
      srn: "PES1UG23CS254",
      name: "Ishani",
      section: "A",
      semester: 6,
      email: "ishani.pes1ug23cs254@pesu.edu",
    },
  });
  console.log(`✅ Created student: ${student.name} (${student.srn})`);

  // 2. Create Courses (Semester 6 CSE)
  console.log("📚 Creating courses...");
  const courses = [
    {
      courseCode: "CS601",
      title: "Cloud Computing",
      credits: 4,
      description: "Introduction to cloud computing concepts and platforms",
    },
    {
      courseCode: "CS602",
      title: "Machine Learning",
      credits: 4,
      description: "Fundamentals of machine learning algorithms and applications",
    },
    {
      courseCode: "CS603",
      title: "Compiler Design",
      credits: 3,
      description: "Design and implementation of compilers",
    },
    {
      courseCode: "CS604",
      title: "Distributed Systems",
      credits: 4,
      description: "Principles and design of distributed systems",
    },
    {
      courseCode: "CS605",
      title: "Software Engineering",
      credits: 3,
      description: "Software development lifecycle and methodologies",
    },
  ];

  const createdCourses = [];
  for (const course of courses) {
    const created = await prisma.course.upsert({
      where: { courseCode: course.courseCode },
      update: {},
      create: course,
    });
    createdCourses.push(created);
    console.log(`✅ Created course: ${created.courseCode} - ${created.title}`);
  }

  // 3. Create Enrollments
  console.log("📝 Creating enrollments...");
  for (const course of createdCourses) {
    await prisma.studentCourse.upsert({
      where: {
        studentId_courseCode_semester: {
          studentId: student.srn,
          courseCode: course.courseCode,
          semester: 6,
        },
      },
      update: {},
      create: {
        studentId: student.srn,
        courseCode: course.courseCode,
        semester: 6,
      },
    });
    console.log(`✅ Enrolled in ${course.courseCode}`);
  }

  // 4. Create Attendance Records
  // - High attendance (95%) for one course
  // - Dangerous attendance (70%) for another
  // - Mixed for others
  console.log("📊 Creating attendance records...");
  
  const attendanceData = [
    {
      courseCode: "CS601", // Cloud Computing
      classesConducted: 40,
      classesAttended: 38, // 95% - High attendance
    },
    {
      courseCode: "CS602", // Machine Learning
      classesConducted: 42,
      classesAttended: 29, // 70% - Dangerous attendance
    },
    {
      courseCode: "CS603", // Compiler Design
      classesConducted: 38,
      classesAttended: 32, // 84% - Good
    },
    {
      courseCode: "CS604", // Distributed Systems
      classesConducted: 40,
      classesAttended: 35, // 87.5% - Good
    },
    {
      courseCode: "CS605", // Software Engineering
      classesConducted: 36,
      classesAttended: 30, // 83.3% - Good
    },
  ];

  for (const data of attendanceData) {
    const percentage = (data.classesAttended / data.classesConducted) * 100;
    
    await prisma.attendance.upsert({
      where: {
        studentId_courseCode: {
          studentId: student.srn,
          courseCode: data.courseCode,
        },
      },
      update: {
        classesConducted: data.classesConducted,
        classesAttended: data.classesAttended,
        percentage: Math.round(percentage * 100) / 100,
      },
      create: {
        studentId: student.srn,
        courseCode: data.courseCode,
        classesConducted: data.classesConducted,
        classesAttended: data.classesAttended,
        percentage: Math.round(percentage * 100) / 100,
      },
    });

    console.log(
      `✅ Created attendance for ${data.courseCode}: ${data.classesAttended}/${data.classesConducted} (${Math.round(percentage)}%)`
    );
  }

  // 5. Create Marks (Mix of ISA/ESA for GPA chart demo)
  console.log("📈 Creating marks records...");
  
  const marksData = [
    {
      courseCode: "CS601",
      isa1: 45,
      isa2: 48,
      assignment: 42,
      esa: 85,
    },
    {
      courseCode: "CS602",
      isa1: 42,
      isa2: 40,
      assignment: 38,
      esa: 78,
    },
    {
      courseCode: "CS603",
      isa1: 48,
      isa2: 46,
      assignment: 45,
      esa: 88,
    },
    {
      courseCode: "CS604",
      isa1: 44,
      isa2: 47,
      assignment: 43,
      esa: 82,
    },
    {
      courseCode: "CS605",
      isa1: 43,
      isa2: 45,
      assignment: 41,
      esa: 80,
    },
  ];

  for (const data of marksData) {
    // Calculate total: (ISA1 + ISA2 + Assignment) / 3 * 0.5 + ESA * 0.5
    const internalAvg = (data.isa1 + data.isa2 + data.assignment) / 3;
    const total = Math.round((internalAvg * 0.5 + data.esa * 0.5) * 100) / 100;
    const grade = calculateGrade(total);

    await prisma.marks.upsert({
      where: {
        studentId_courseCode: {
          studentId: student.srn,
          courseCode: data.courseCode,
        },
      },
      update: {
        isa1: data.isa1,
        isa2: data.isa2,
        assignment: data.assignment,
        esa: data.esa,
        total,
        grade,
      },
      create: {
        studentId: student.srn,
        courseCode: data.courseCode,
        isa1: data.isa1,
        isa2: data.isa2,
        assignment: data.assignment,
        esa: data.esa,
        total,
        grade,
      },
    });

    console.log(
      `✅ Created marks for ${data.courseCode}: Total=${total}, Grade=${grade}`
    );
  }

  console.log("🎉 Seed process completed successfully!");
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

