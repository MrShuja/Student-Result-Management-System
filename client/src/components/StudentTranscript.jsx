import React, { useState } from 'react'
import TranscriptPreview from './TranscriptPreview'
import { MdVisibility } from 'react-icons/md'

const StudentTranscript = ({ results, student }) => {
  const [showPreview, setShowPreview] = useState(false)

  const calculateGPA = () => {
    const gradePoints = {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'F': 0.0
    }

    const totalCredits = results.reduce((sum, result) => sum + parseInt(result.credits), 0)
    const totalPoints = results.reduce((sum, result) => {
      return sum + (gradePoints[result.grade] || 0) * parseInt(result.credits)
    }, 0)

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00'
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">My Transcript</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-blue-800">Academic Summary</h3>
            <p className="text-sm text-blue-600">Total Courses: {results.length}</p>
            <p className="text-sm text-blue-600">Cumulative GPA: {calculateGPA()}</p>
          </div>
          
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800">Credits Summary</h3>
            <p className="text-sm text-green-600">
              Total Credits: {results.reduce((sum, result) => sum + parseInt(result.credits), 0)}
            </p>
          </div>
        </div>

        <button 
          className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center"
          onClick={() => setShowPreview(true)}
        >
          <MdVisibility className="mr-2 w-5 h-5" />
          Preview Transcript
        </button>
      </div>

      {showPreview && (
        <TranscriptPreview 
          student={student} 
          results={results}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  )
}

export default StudentTranscript