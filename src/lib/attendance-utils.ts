/**
 * Attendance Utilities
 * 
 * Safe Bunk Calculator - Determines attendance status and bunking capacity
 */

export interface BunkStatus {
  status: "Safe" | "Critical" | "Warning";
  classesToAttend: number; // Classes needed to reach/maintain 75%
  classesCanBunk: number; // Classes that can be safely missed
  currentPercentage: number;
  threshold: number; // Default 75%
}

/**
 * Calculate bunk status based on conducted and attended classes
 * @param conducted - Total classes conducted
 * @param attended - Total classes attended
 * @param threshold - Minimum attendance percentage required (default: 75)
 * @returns BunkStatus object with safety information
 */
export function calculateBunkStatus(
  conducted: number,
  attended: number,
  threshold: number = 75
): BunkStatus {
  // Calculate current percentage
  const currentPercentage =
    conducted > 0 ? Math.round((attended / conducted) * 10000) / 100 : 0;

  let status: "Safe" | "Critical" | "Warning";
  let classesToAttend = 0;
  let classesCanBunk = 0;

  if (currentPercentage >= threshold) {
    // Above threshold - calculate how many can be bunked
    status = currentPercentage >= threshold + 10 ? "Safe" : "Warning";
    
    // Calculate safe bunks: (attended) / (conducted + x) >= threshold
    // Solving: attended >= threshold * (conducted + x) / 100
    // attended >= (threshold * conducted) / 100 + (threshold * x) / 100
    // attended - (threshold * conducted) / 100 >= (threshold * x) / 100
    // x <= (attended - (threshold * conducted) / 100) * 100 / threshold
    const thresholdDecimal = threshold / 100;
    const maxBunks = Math.floor(
      (attended - thresholdDecimal * conducted) / thresholdDecimal
    );
    classesCanBunk = Math.max(0, maxBunks);
    classesToAttend = 0;
  } else {
    // Below threshold - calculate how many need to be attended
    status = currentPercentage < threshold - 10 ? "Critical" : "Warning";
    
    // Calculate classes needed: (attended + x) / (conducted + x) >= threshold
    // Solving: attended + x >= threshold * (conducted + x) / 100
    // attended + x >= (threshold * conducted) / 100 + (threshold * x) / 100
    // attended - (threshold * conducted) / 100 >= (threshold * x) / 100 - x
    // attended - (threshold * conducted) / 100 >= x * (threshold / 100 - 1)
    // x >= (attended - (threshold * conducted) / 100) / (threshold / 100 - 1)
    const thresholdDecimal = threshold / 100;
    const required = (thresholdDecimal * conducted - attended) / (1 - thresholdDecimal);
    classesToAttend = Math.ceil(Math.max(0, required));
    classesCanBunk = 0;
  }

  return {
    status,
    classesToAttend,
    classesCanBunk,
    currentPercentage,
    threshold,
  };
}

/**
 * Get status color for UI display
 */
export function getStatusColor(status: "Safe" | "Critical" | "Warning"): string {
  switch (status) {
    case "Safe":
      return "text-green-600 bg-green-50";
    case "Warning":
      return "text-yellow-600 bg-yellow-50";
    case "Critical":
      return "text-red-600 bg-red-50";
    default:
      return "text-gray-600 bg-gray-50";
  }
}

