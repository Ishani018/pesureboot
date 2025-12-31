"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { DashboardLayout } from "@/components/layout/DashboardLayout";
import { AttendanceCard } from "@/components/dashboard/AttendanceCard";
import { GpaChart } from "@/components/dashboard/GpaChart";
import { mockAttendanceData } from "@/lib/types/attendance";
import { mockGpaData, calculateCGPA } from "@/lib/types/gpa";
import { calculateBunks } from "@/lib/types/attendance";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getSession } from "@/lib/db/mock-db";

export default function DashboardPage() {
  const router = useRouter();

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.push("/login");
    }
  }, [router]);

  // Check authentication
  const session = getSession();
  if (!session) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Redirecting to login...</p>
      </div>
    );
  }
  // Calculate current CGPA
  const currentCGPA = calculateCGPA(mockGpaData);

  return (
    <DashboardLayout>
      <div className="container mx-auto p-4 space-y-6">
        {/* Quick Stats Header */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Quick Stats</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold">Current CGPA</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{currentCGPA}</p>
                <p className="text-sm text-gray-600 mt-1">
                  Based on {mockGpaData.length} semesters
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-lg font-semibold">Total Courses</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{mockAttendanceData.length}</p>
                <p className="text-sm text-gray-600 mt-1">
                  Enrolled this semester
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* GPA Chart */}
        <div className="w-full">
          <GpaChart />
        </div>

        {/* Attendance Cards Grid */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Course Attendance</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {mockAttendanceData.map((attendance) => (
              <AttendanceCard key={attendance.courseCode} attendance={attendance} />
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

