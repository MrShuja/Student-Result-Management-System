import React, { useState } from 'react'
import TranscriptPreview from './TranscriptPreview'
import { MdVisibility } from 'react-icons/md'

const TranscriptManager = ({ students, results }) => {
  const [selectedStudent, setSelectedStudent] = useState(null)
  const [showPreview, setShowPreview] = useState(false)

  // Check if students and results are available
  if (!students?.length) {
    return <div className="bg-white rounded-lg shadow p-6">Loading students...</div>;
  }

  const handleGenerateTranscript = (student) => {
    setSelectedStudent(student)
    setShowPreview(true)
  }

  const studentResults = (studentId) => {
    return results.filter(result => result.student?._id === studentId);
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-xl font-semibold mb-4">Transcript Manager</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Program</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Completed Courses</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {students.map((student) => (
                <tr key={student._id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.studentId}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-10 w-10 rounded-full mr-3" src={student.user?.avatar} alt={student.user?.name} />
                      <div>
                        <div className="text-sm font-medium text-gray-900">{student.user?.name}</div>
                        <div className="text-sm text-gray-500">{student.user?.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.program}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {studentResults(student._id).length} courses
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      className="text-blue-600 hover:text-blue-900 flex items-center"
                      onClick={() => handleGenerateTranscript(student)}
                    >
                      <MdVisibility className="mr-1 w-5 h-5" />
                      View Transcript
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {showPreview && selectedStudent && (
        <TranscriptPreview 
          student={selectedStudent} 
          results={studentResults(selectedStudent._id)}
          onClose={() => setShowPreview(false)}
        />
      )}
    </div>
  )
}

export default TranscriptManager