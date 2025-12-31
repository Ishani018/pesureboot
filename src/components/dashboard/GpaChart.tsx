"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockGpaData } from "@/lib/types/gpa";

// Check if recharts is available, otherwise show a message
let LineChart: any;
let Line: any;
let XAxis: any;
let YAxis: any;
let CartesianGrid: any;
let Tooltip: any;
let Legend: any;
let ReferenceLine: any;
let ResponsiveContainer: any;

try {
  const recharts = require("recharts");
  LineChart = recharts.LineChart;
  Line = recharts.Line;
  XAxis = recharts.XAxis;
  YAxis = recharts.YAxis;
  CartesianGrid = recharts.CartesianGrid;
  Tooltip = recharts.Tooltip;
  Legend = recharts.Legend;
  ReferenceLine = recharts.ReferenceLine;
  ResponsiveContainer = recharts.ResponsiveContainer;
} catch (e) {
  // Recharts not installed
}

export function GpaChart() {
  // If recharts is not installed, show a message
  if (!LineChart) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Academic Performance</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex h-64 items-center justify-center text-muted-foreground">
            <p>
              Please install recharts: <code className="rounded bg-secondary px-2 py-1">npm install recharts</code>
            </p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Academic Performance</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={mockGpaData}
            margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="semester"
              label={{ value: "Semester", position: "insideBottom", offset: -5 }}
            />
            <YAxis
              label={{ value: "SGPA", angle: -90, position: "insideLeft" }}
              domain={[7.5, 9.5]}
            />
            <Tooltip />
            <Legend />
            <ReferenceLine y={8.5} stroke="#8884d8" strokeDasharray="5 5" label="Target (8.5)" />
            <Line
              type="monotone"
              dataKey="sgpa"
              stroke="#2563eb"
              strokeWidth={2}
              name="SGPA"
              dot={{ r: 5 }}
              activeDot={{ r: 7 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

