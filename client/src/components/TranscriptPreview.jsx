import React, { useRef } from 'react'
import { MdClose, MdPrint, MdDownload } from 'react-icons/md'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'

const TranscriptPreview = ({ student, results = [], onClose }) => {
  const calculateGPA = () => {
    if (!Array.isArray(results) || results.length === 0) return '0.00';

    const gradePoints = {
      'A+': 4.0, 'A': 4.0, 'A-': 3.7,
      'B+': 3.3, 'B': 3.0, 'B-': 2.7,
      'C+': 2.3, 'C': 2.0, 'C-': 1.7,
      'D+': 1.3, 'D': 1.0, 'F': 0.0
    };

    let totalCredits = 0;
    let totalPoints = 0;

    results.forEach(result => {
      if (result.credits && result.grade) {
        const credits = parseInt(result.credits) || 0;
        const gradePoint = gradePoints[result.grade] || 0;
        totalCredits += credits;
        totalPoints += credits * gradePoint;
      }
    });

    return totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';
  }

  const calculateTotalCredits = () => {
    if (!Array.isArray(results)) return 0;
    return results.reduce((sum, result) => {
      const credits = parseInt(result.credits) || 0;
      return sum + credits;
    }, 0);
  }

  const contentRef = useRef(null)

  const handlePrint = () => {
    if (!contentRef.current) return
  const printContents = contentRef.current.innerHTML
  const newWindow = window.open('', '_blank', 'width=900,height=700')
    if (!newWindow) return
    newWindow.document.write('<html><head><title>Transcript</title>')
    // copy current page styles so the printed output looks similar
    newWindow.document.write(document.head.innerHTML)
    newWindow.document.write('</head><body>')
    newWindow.document.write(printContents)
    newWindow.document.write('</body></html>')
    newWindow.document.close()
    newWindow.focus()
    // give browser a moment to render
    setTimeout(() => newWindow.print(), 500)
  }

  const handleDownloadPDF = async () => {
    if (!contentRef.current) return
    try {
      const element = contentRef.current
      const canvas = await html2canvas(element, { scale: 2 })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'pt', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const imgProps = pdf.getImageProperties(imgData)
      const pdfHeight = (imgProps.height * pdfWidth) / imgProps.width
      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      const fileName = `${student?.name ? student.name.replace(/\s+/g, '_') : 'transcript'}.pdf`
      pdf.save(fileName)
    } catch (err) {
      console.error('Failed to generate PDF', err)
      // fallback: open print dialog
      handlePrint()
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-4xl max-h-screen overflow-auto">
        <div className="p-6 border-b">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Academic Transcript</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <MdClose className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-6" ref={contentRef}>
          {/* Transcript Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold mb-2">UNIVERSITY OF EXAMPLE</h1>
            <p className="text-gray-600">Official Academic Transcript</p>
          </div>

          {/* Student Information */}
          <div className="grid grid-cols-2 gap-6 mb-8">
            <div>
              <h3 className="font-semibold mb-2">Student Information</h3>
              <p><span className="font-medium">Name:</span> {student.user?.name}</p>
              <p><span className="font-medium">ID:</span> {student.studentId}</p>
              <p><span className="font-medium">Program:</span> {student.program}</p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Academic Summary</h3>
              <p><span className="font-medium">Cumulative GPA:</span> {calculateGPA()}</p>
              <p><span className="font-medium">Total Credits:</span> {calculateTotalCredits()}</p>
            </div>
          </div>

          {/* Course Results */}
          <h3 className="font-semibold mb-4">Course Results</h3>
          <table className="w-full mb-8">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 text-left">Course Code</th>
                <th className="p-2 text-left">Course Name</th>
                <th className="p-2 text-left">Semester</th>
                <th className="p-2 text-left">Marks</th>
                <th className="p-2 text-left">Grade</th>
                <th className="p-2 text-left">Credits</th>
              </tr>
            </thead>
            <tbody>
              {Array.isArray(results) && results.map((result, index) => (
                <tr key={result._id || index} className={index % 2 === 0 ? 'bg-gray-50' : ''}>
                  <td className="p-2">{result.subject?.code || ''}</td>
                  <td className="p-2">{result.subject?.name || ''}</td>
                  <td className="p-2">Semester {result.semester || ''}</td>
                  <td className="p-2">
                    <div>{result.obtainedMarks} / {result.totalMarks}</div>
                    <div className="text-xs text-gray-500">
                      {((result.obtainedMarks / result.totalMarks) * 100).toFixed(2)}%
                    </div>
                  </td>
                  <td className="p-2">
                    <span className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${result.grade?.startsWith('A') ? 'bg-green-100 text-green-800' : 
                      result.grade?.startsWith('B') ? 'bg-blue-100 text-blue-800' : 
                      result.grade?.startsWith('C') ? 'bg-yellow-100 text-yellow-800' : 
                      result.grade?.startsWith('D') ? 'bg-orange-100 text-orange-800' : 
                      'bg-red-100 text-red-800'}`}>
                      {result.grade || ''}
                    </span>
                  </td>
                  <td className="p-2">{result.credits || ''}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Signature */}
          <div className="text-right mt-12">
            <div className="border-t-2 border-gray-400 w-48 inline-block"></div>
            <p className="text-sm text-gray-600">Registrar's Signature</p>
          </div>
        </div>

        <div className="p-6 border-t bg-gray-50 flex justify-end">
          <button onClick={handlePrint} className="bg-blue-500 text-white px-4 py-2 rounded-lg mr-2 flex items-center">
            <MdPrint className="mr-2 w-5 h-5" />
            Print
          </button>
          <button onClick={handleDownloadPDF} className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center">
            <MdDownload className="mr-2 w-5 h-5" />
            Download PDF
          </button>
        </div>
      </div>
    </div>
  )
}

export default TranscriptPreview