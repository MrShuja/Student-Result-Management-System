export const calculateGPA = (results) => {
  const gradePoints = {
    'A+': 4.0, 'A': 4.0, 'A-': 3.7,
    'B+': 3.3, 'B': 3.0, 'B-': 2.7,
    'C+': 2.3, 'C': 2.0, 'C-': 1.7,
    'D+': 1.3, 'D': 1.0, 'F': 0.0
  };

  const totalCredits = results.reduce((sum, result) => sum + result.credits, 0);
  const totalPoints = results.reduce((sum, result) => {
    return sum + (gradePoints[result.grade] || 0) * result.credits;
  }, 0);

  return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
};

export const groupResultsBySemester = (results) => {
  return results.reduce((groups, result) => {
    const semester = result.semester;
    if (!groups[semester]) {
      groups[semester] = [];
    }
    groups[semester].push(result);
    return groups;
  }, {});
};