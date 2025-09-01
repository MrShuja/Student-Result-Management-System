import React, { useState, useEffect } from 'react'
import { api } from '../utils/api'

const StudentResults = ({ user, results: propResults }) => {
  const [selectedSemester, setSelectedSemester] = useState('all')
  const [results, setResults] = useState(propResults || [])
  const [loading, setLoading] = useState(!propResults)
  const [error, setError] = useState(null)

  useEffect(() => {
    // For a student user, we should already have their results from the parent component
    if (propResults && propResults.length > 0) {
      setResults(propResults.filter(result => 
        // Ensure the result belongs to the current student
        result.student && result.student.user && result.student.user._id === user._id
      ))
      setLoading(false)
      return
    }

    // If no results provided or empty results, show appropriate message
    setResults([])
    setLoading(false)
  }, [user, propResults])

  const filteredResults = selectedSemester === 'all' 
    ? results 
    : results.filter(result => result.semester.toString() === selectedSemester)

  const calculateGPA = () => {
    if (!results.length) return '0.00'

    const gradePoints = {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'F': 0.0
    }

    const validResults = filteredResults.filter(result => 
      result.credits && result.grade && !isNaN(parseInt(result.credits))
    )

    const totalCredits = validResults.reduce((sum, result) => 
      sum + parseInt(result.credits), 0
    )

    const totalPoints = validResults.reduce((sum, result) => 
      sum + (gradePoints[result.grade] || 0) * parseInt(result.credits), 0
    )

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00'
  }

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-center items-center h-32">
          <p className="text-gray-500">Loading results...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <div className="flex justify-center items-center h-32">
          <p className="text-red-500">{error}</p>
        </div>
      </div>
    )
  }

  if (!results.length) {
    return (
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">My Results</h2>
        <div className="flex justify-center items-center h-32">
          <p className="text-gray-500">No results available yet.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">My Results</h2>
          <select
            className="border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
          >
            <option value="all">All Semesters</option>
            {[...Array(8)].map((_, i) => (
              <option key={i + 1} value={(i + 1).toString()}>
                Semester {i + 1}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="p-6">
        <div className="mb-6 p-4 bg-blue-50 rounded-lg">
          <h3 className="text-lg font-semibold text-blue-800">Current GPA: {calculateGPA()}</h3>
          <p className="text-sm text-blue-600">Based on {filteredResults.length} courses</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course Code</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Semester</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Marks</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credits</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredResults.map((result) => (
                <tr key={result._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {result.subject?.name || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {result.subject?.code || 'N/A'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    Semester {result.semester}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div>{result.obtainedMarks} / {result.totalMarks}</div>
                    <div className="text-xs text-gray-500">
                      {((result.obtainedMarks / result.totalMarks) * 100).toFixed(2)}%
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${result.grade?.startsWith('A') ? 'bg-green-100 text-green-800' : 
                      result.grade?.startsWith('B') ? 'bg-blue-100 text-blue-800' : 
                      result.grade?.startsWith('C') ? 'bg-yellow-100 text-yellow-800' : 
                      result.grade?.startsWith('D') ? 'bg-orange-100 text-orange-800' : 
                      'bg-red-100 text-red-800'}`}>
                      {result.grade}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {result.credits}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

export default StudentResults