"use client";

import { CourseAttendance, calculateBunks } from "@/lib/types/attendance";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface AttendanceCardProps {
  attendance: CourseAttendance;
}

export function AttendanceCard({ attendance }: AttendanceCardProps) {
  const { currentPercentage } = calculateBunks(
    attendance.classesConducted,
    attendance.classesAttended
  );

  // Determine progress bar color based on percentage
  const getProgressColor = () => {
    if (currentPercentage < 75) return "bg-red-500";
    if (currentPercentage <= 85) return "bg-yellow-500";
    return "bg-green-500";
  };

  // Show warning if below 75%
  const isBelowThreshold = currentPercentage < 75;

  return (
    <Card className="w-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold leading-tight">
          {attendance.courseName}
        </CardTitle>
        <p className="text-sm text-gray-600">{attendance.courseCode}</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-600">Attendance</span>
            <span className="font-medium">{currentPercentage}%</span>
          </div>
          <div className="relative h-3 w-full overflow-hidden rounded-full bg-gray-200">
            {/* 75% Reference Line */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-gray-400 z-10"
              style={{ left: "75%" }}
              title="75% Threshold"
            />
            {/* Progress Bar */}
            <div
              className={cn("h-full transition-all relative z-0", getProgressColor())}
              style={{ width: `${currentPercentage}%` }}
            />
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-600">
              {attendance.classesAttended} / {attendance.classesConducted} classes
            </span>
            <div className="flex items-center gap-2">
              <span className="text-gray-500">75%</span>
              <span className="text-gray-600">{attendance.credits} credits</span>
            </div>
          </div>
          {isBelowThreshold && (
            <div className="pt-1">
              <p className="text-xs text-red-600 font-medium">
                ⚠ Below 75% threshold
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

