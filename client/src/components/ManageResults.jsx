import React, { useState } from 'react';
import { MdAdd, MdSearch } from 'react-icons/md';
import { api } from '../utils/api';

const calculateGrade = (percentage) => {
  if (percentage >= 90) return 'A+';
  if (percentage >= 85) return 'A';
  if (percentage >= 80) return 'A-';
  if (percentage >= 75) return 'B+';
  if (percentage >= 70) return 'B';
  if (percentage >= 65) return 'B-';
  if (percentage >= 60) return 'C+';
  if (percentage >= 55) return 'C';
  if (percentage >= 50) return 'C-';
  if (percentage >= 45) return 'D+';
  if (percentage >= 40) return 'D';
  return 'F';
};

const ManageResults = ({ results, refreshResults, students, subjects }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingResult, setEditingResult] = useState(null);
  const [newResult, setNewResult] = useState({
    student: '',
    subject: '',
    semester: '',
    totalMarks: 100,
    obtainedMarks: '',
    credits: ''
  });
  const [loading, setLoading] = useState(false);

  // Filter results based on search term
  const filteredResults = results.filter(result => {
    const studentName = result.student?.user?.name || '';
    const subjectName = result.subject?.name || '';
    const searchLower = searchTerm.toLowerCase();
    return studentName.toLowerCase().includes(searchLower) || subjectName.toLowerCase().includes(searchLower);
  });

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this result?')) {
      setLoading(true);
      try {
        await api.delete(`/api/results/${id}`);
        await refreshResults();
        alert('Result deleted successfully');
      } catch (error) {
        console.error('Error deleting result:', error);
        alert('Failed to delete result: ' + (error.message || 'Unknown error'));
      } finally {
        setLoading(false);
      }
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      console.log('Sending result data:', newResult);
      await api.post('/api/results', {
        ...newResult,
        totalMarks: parseInt(newResult.totalMarks),
        obtainedMarks: parseInt(newResult.obtainedMarks),
        credits: parseInt(newResult.credits),
        grade: calculateGrade((newResult.obtainedMarks / newResult.totalMarks) * 100)
      });
      await refreshResults();
      setNewResult({
        student: '',
        subject: '',
        semester: '',
        totalMarks: 100,
        obtainedMarks: '',
        credits: ''
      });
      setShowAddForm(false);
      alert('Result added successfully');
    } catch (error) {
      console.error('Error adding result:', error);
      alert('Failed to add result: ' + (error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { _id, ...updateData } = editingResult;
      const grade = calculateGrade((updateData.obtainedMarks / updateData.totalMarks) * 100);
      console.log('Sending update data:', { ...updateData, grade });
      await api.put(`/api/results/${_id}`, { ...updateData, grade });
      await refreshResults();
      setEditingResult(null);
      alert('Result updated successfully');
    } catch (error) {
      console.error('Error updating result:', error);
      alert('Failed to update result: ' + (error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const grades = ['A+', 'A', 'A-', 'B+', 'B', 'B-', 'C+', 'C', 'C-', 'D+', 'D', 'F'];
  const semesters = [1, 2, 3, 4, 5, 6, 7, 8];

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Manage Results</h2>
          <div className="flex space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search results..."
                className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <MdSearch className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center"
              onClick={() => setShowAddForm(true)}
            >
              <MdAdd className="mr-2 w-5 h-5" />
              Add Result
            </button>
          </div>
        </div>
      </div>

      {/* Add Result Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium mb-4">Add New Result</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Student</label>
                <select
                  required
                  className="w-full p-2 border rounded"
                  value={newResult.student}
                  onChange={(e) => setNewResult({...newResult, student: e.target.value})}
                >
                  <option value="">Select Student</option>
                  {students.map(student => (
                    <option key={student._id} value={student._id}>
                      {student.user.name} ({student.studentId})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Subject</label>
                <select
                  required
                  className="w-full p-2 border rounded"
                  value={newResult.subject}
                  onChange={(e) => setNewResult({...newResult, subject: e.target.value})}
                >
                  <option value="">Select Subject</option>
                  {subjects.map(subject => (
                    <option key={subject._id} value={subject._id}>
                      {subject.name} ({subject.code})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Semester</label>
                <select
                  required
                  className="w-full p-2 border rounded"
                  value={newResult.semester}
                  onChange={(e) => setNewResult({...newResult, semester: e.target.value})}
                >
                  <option value="">Select Semester</option>
                  {semesters.map(sem => (
                    <option key={sem} value={sem}>Semester {sem}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Total Marks</label>
                <input
                  type="number"
                  required
                  min="0"
                  className="w-full p-2 border rounded"
                  value={newResult.totalMarks}
                  onChange={(e) => setNewResult({...newResult, totalMarks: parseInt(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Obtained Marks</label>
                <input
                  type="number"
                  required
                  min="0"
                  max={newResult.totalMarks}
                  className="w-full p-2 border rounded"
                  value={newResult.obtainedMarks}
                  onChange={(e) => setNewResult({...newResult, obtainedMarks: parseInt(e.target.value)})}
                />
                {newResult.obtainedMarks && newResult.totalMarks && (
                  <div className="text-sm text-gray-500 mt-1">
                    Percentage: {((newResult.obtainedMarks / newResult.totalMarks) * 100).toFixed(2)}%
                    {' '}
                    (Calculated Grade: {calculateGrade((newResult.obtainedMarks / newResult.totalMarks) * 100)})
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Credits</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="6"
                  className="w-full p-2 border rounded"
                  value={newResult.credits}
                  onChange={(e) => setNewResult({...newResult, credits: e.target.value})}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button 
                  type="button"
                  className="px-4 py-2 text-gray-600 rounded"
                  onClick={() => setShowAddForm(false)}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                  disabled={loading}
                >
                  {loading ? 'Adding...' : 'Add Result'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Result Modal */}
      {editingResult && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium mb-4">Edit Result</h3>
            <form onSubmit={handleEditSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Student</label>
                <select
                  required
                  className="w-full p-2 border rounded"
                  value={editingResult.student}
                  onChange={(e) => setEditingResult({...editingResult, student: e.target.value})}
                >
                  <option value="">Select Student</option>
                  {students.map(student => (
                    <option key={student._id} value={student._id}>
                      {student.user.name} ({student.studentId})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Subject</label>
                <select
                  required
                  className="w-full p-2 border rounded"
                  value={editingResult.subject}
                  onChange={(e) => setEditingResult({...editingResult, subject: e.target.value})}
                >
                  <option value="">Select Subject</option>
                  {subjects.map(subject => (
                    <option key={subject._id} value={subject._id}>
                      {subject.name} ({subject.code})
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Semester</label>
                <select
                  required
                  className="w-full p-2 border rounded"
                  value={editingResult.semester}
                  onChange={(e) => setEditingResult({...editingResult, semester: e.target.value})}
                >
                  <option value="">Select Semester</option>
                  {semesters.map(sem => (
                    <option key={sem} value={sem}>Semester {sem}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Total Marks</label>
                <input
                  type="number"
                  required
                  min="0"
                  className="w-full p-2 border rounded"
                  value={editingResult.totalMarks}
                  onChange={(e) => setEditingResult({...editingResult, totalMarks: parseInt(e.target.value)})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Obtained Marks</label>
                <input
                  type="number"
                  required
                  min="0"
                  max={editingResult.totalMarks}
                  className="w-full p-2 border rounded"
                  value={editingResult.obtainedMarks}
                  onChange={(e) => setEditingResult({...editingResult, obtainedMarks: parseInt(e.target.value)})}
                />
                {editingResult.obtainedMarks && editingResult.totalMarks && (
                  <div className="text-sm text-gray-500 mt-1">
                    Percentage: {((editingResult.obtainedMarks / editingResult.totalMarks) * 100).toFixed(2)}%
                    {' '}
                    (Calculated Grade: {calculateGrade((editingResult.obtainedMarks / editingResult.totalMarks) * 100)})
                  </div>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Credits</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="6"
                  className="w-full p-2 border rounded"
                  value={editingResult.credits}
                  onChange={(e) => setEditingResult({...editingResult, credits: e.target.value})}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button 
                  type="button"
                  className="px-4 py-2 text-gray-600 rounded"
                  onClick={() => setEditingResult(null)}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                  disabled={loading}
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Subject</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Semester</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Marks</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Grade</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credits</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredResults.map((result) => (
              <tr key={result._id}>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{result.student?.user?.name}</div>
                  <div className="text-sm text-gray-500">{result.student?.studentId}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{result.subject?.name}</div>
                  <div className="text-sm text-gray-500">{result.subject?.code}</div>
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
                    ${result.grade.startsWith('A') ? 'bg-green-100 text-green-800' : 
                    result.grade.startsWith('B') ? 'bg-blue-100 text-blue-800' : 
                    result.grade.startsWith('C') ? 'bg-yellow-100 text-yellow-800' : 
                    result.grade.startsWith('D') ? 'bg-orange-100 text-orange-800' : 
                    'bg-red-100 text-red-800'}`}>
                    {result.grade}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {result.credits}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button 
                    className="text-blue-600 hover:text-blue-900 mr-3"
                    onClick={() => setEditingResult({...result})}
                    disabled={loading}
                  >
                    Edit
                  </button>
                  <button 
                    className="text-red-600 hover:text-red-900"
                    onClick={() => handleDelete(result._id)}
                    disabled={loading}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageResults;