import React, { useState } from 'react';
import { api } from '../utils/api';

const ManageSubjects = ({ subjects, refreshSubjects, departments }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingSubject, setEditingSubject] = useState(null);
  const [newSubject, setNewSubject] = useState({ 
    name: '', 
    code: '', 
    credits: '', 
    department: '' 
  });
  const [loading, setLoading] = useState(false);

  // Filter subjects based on search term
  const filteredSubjects = subjects.filter(subject =>
    subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    subject.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (subject.department?.name?.toLowerCase() || '').includes(searchTerm.toLowerCase())
  );

  // Handle subject deletion
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this subject?')) {
      setLoading(true);
      try {
        await api.delete(`/api/subjects/${id}`);
        await refreshSubjects();
        alert('Subject deleted successfully');
      } catch (error) {
        console.error('Error deleting subject:', error);
        alert('Failed to delete subject: ' + (error.message || 'Unknown error'));
      } finally {
        setLoading(false);
      }
    }
  };

  // Handle subject update
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const updateData = {
        name: editingSubject.name,
        code: editingSubject.code,
        credits: parseInt(editingSubject.credits),
        department: editingSubject.department
      };
      
      console.log('Sending update data:', updateData);
      await api.put(`/api/subjects/${editingSubject._id}`, updateData);
      await refreshSubjects();
      setEditingSubject(null);
      alert('Subject updated successfully');
    } catch (error) {
      console.error('Error updating subject:', error);
      alert('Failed to update subject: ' + (error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  // Add a new subject
  const addSubject = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const subjectData = {
        ...newSubject,
        credits: parseInt(newSubject.credits) || 0
      };
      
      console.log('Sending subject data:', subjectData);
      await api.post('/api/subjects', subjectData);
      await refreshSubjects();
      setNewSubject({ name: '', code: '', credits: '', department: '' });
      setShowAddForm(false);
      alert('Subject added successfully');
    } catch (error) {
      console.error('Error adding subject:', error);
      alert('Failed to add subject: ' + (error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  // Function to get department name from ID
  const getDepartmentName = (departmentId) => {
    const department = departments.find(d => d.id === departmentId);
    return department ? department.name : 'Unknown Department';
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Manage Subjects</h2>
          <div className="flex space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search subjects..."
                className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            </div>
            <button 
              className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center"
              onClick={() => setShowAddForm(true)}
            >
              <span className="mr-2">➕</span>
              Add Subject
            </button>
          </div>
        </div>
      </div>

      {/* Add Subject Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Add New Subject</h3>
            <form onSubmit={addSubject} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name *</label>
                <input 
                  required 
                  value={newSubject.name} 
                  onChange={(e) => setNewSubject({...newSubject, name: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Code *</label>
                <input 
                  required 
                  value={newSubject.code} 
                  onChange={(e) => setNewSubject({...newSubject, code: e.target.value.toUpperCase()})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                  maxLength="10"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Credits *</label>
                <input 
                  required 
                  type="number"
                  min="1"
                  max="10"
                  value={newSubject.credits} 
                  onChange={(e) => setNewSubject({...newSubject, credits: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Department *</label>
                <select
                  required
                  value={newSubject.department}
                  onChange={(e) => setNewSubject({...newSubject, department: e.target.value})}
                  className="mt-1 block w-full border rounded-md px-3 py-2"
                >
                  <option value="">Select a Department</option>
                  {departments.map(dept => (
                    <option key={dept._id} value={dept._id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-3">
                <button 
                  type="button" 
                  className="px-4 py-2 border rounded-md" 
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md">
                  Add Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Subject Modal */}
      {editingSubject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Edit Subject</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name *</label>
                <input 
                  required 
                  value={editingSubject.name} 
                  onChange={(e) => setEditingSubject({...editingSubject, name: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Code *</label>
                <input 
                  required 
                  value={editingSubject.code} 
                  onChange={(e) => setEditingSubject({...editingSubject, code: e.target.value.toUpperCase()})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                  maxLength="10"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Credits *</label>
                <input 
                  required 
                  type="number"
                  min="1"
                  max="10"
                  value={editingSubject.credits} 
                  onChange={(e) => setEditingSubject({...editingSubject, credits: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Department *</label>
                <select
                  required
                  value={editingSubject.department}
                  onChange={(e) => setEditingSubject({...editingSubject, department: e.target.value})}
                  className="mt-1 block w-full border rounded-md px-3 py-2"
                >
                  <option value="">Select a Department</option>
                  {departments.map(dept => (
                    <option key={dept._id} value={dept._id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-3">
                <button 
                  type="button" 
                  className="px-4 py-2 border rounded-md" 
                  onClick={() => setEditingSubject(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md">
                  Update Subject
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Subjects Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Credits</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredSubjects.length > 0 ? (
              filteredSubjects.map((subject) => (
                <tr key={subject._id}>
                  <td className="px-6 py-4 whitespace-nowrap font-mono text-sm font-medium text-gray-900">{subject.code}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{subject.name}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                      {subject.credits} credit{subject.credits !== 1 ? 's' : ''}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {subject.department?.name || 'Unknown Department'}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button 
                      className="text-blue-600 hover:text-blue-900 mr-3"
                      onClick={() => setEditingSubject({...subject})}
                      disabled={loading}
                    >
                      Edit
                    </button>
                    <button 
                      className="text-red-600 hover:text-red-900"
                      onClick={() => handleDelete(subject._id)}
                      disabled={loading}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                  No subjects found. {subjects.length === 0 ? 'Add your first subject to get started.' : 'Try a different search term.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageSubjects;