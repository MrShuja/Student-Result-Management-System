import React, { useState } from 'react';
import { api } from '../utils/api';

const ManageDepartments = ({ departments, refreshDepartments, faculty }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);
  const [newDepartment, setNewDepartment] = useState({ 
    name: '', 
    code: '', 
    description: '', 
    headOfDepartment: '' 
  });

  // Filter departments based on search term
  const filteredDepartments = departments.filter(dept =>
    dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.code.toLowerCase().includes(searchTerm.toLowerCase()) ||
    dept.headOfDepartment.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handle department deletion
  const handleDelete = async (id) => {
    // Check if any faculty members are assigned to this department
    const facultyInDepartment = faculty.filter(member => member.departmentId === id);
    
    if (facultyInDepartment.length > 0) {
      alert(`Cannot delete department. There are ${facultyInDepartment.length} faculty members assigned to it.`);
      return;
    }
    
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        await api.delete(`/api/departments/${id}`);
        await refreshDepartments();
        alert('Department deleted successfully');
      } catch (error) {
        console.error('Error deleting department:', error);
        alert('Failed to delete department: ' + error.message);
      }
    }
  };

  // Handle department update
  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const updateData = {
        name: editingDepartment.name,
        code: editingDepartment.code,
        description: editingDepartment.description || '',
        ...(editingDepartment.headOfDepartment ? { headOfDepartment: editingDepartment.headOfDepartment } : {})
      };

      await api.put(`/api/departments/${editingDepartment._id}`, updateData);
      await refreshDepartments();
      setEditingDepartment(null);
      alert('Department updated successfully');
    } catch (error) {
      console.error('Error updating department:', error);
      alert('Failed to update department: ' + error.message);
    }
  };

  // Add a new department
  const addDepartment = async (e) => {
    e.preventDefault();
    try {
      const departmentData = {
        name: newDepartment.name,
        code: newDepartment.code,
        description: newDepartment.description || '',
        ...(newDepartment.headOfDepartment ? { headOfDepartment: newDepartment.headOfDepartment } : {})
      };
      
      await api.post('/api/departments', departmentData);
      await refreshDepartments();
      setNewDepartment({ name: '', code: '', description: '', headOfDepartment: '' });
      setShowAddForm(false);
      alert('Department added successfully');
    } catch (error) {
      console.error('Error adding department:', error);
      alert('Failed to add department: ' + error.message);
    }
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Manage Departments</h2>
          <div className="flex space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search departments..."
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
              Add Department
            </button>
          </div>
        </div>
      </div>

      {/* Add Department Modal */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Add New Department</h3>
            <form onSubmit={addDepartment} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name *</label>
                <input 
                  required 
                  value={newDepartment.name} 
                  onChange={(e) => setNewDepartment({...newDepartment, name: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Code *</label>
                <input 
                  required 
                  value={newDepartment.code} 
                  onChange={(e) => setNewDepartment({...newDepartment, code: e.target.value.toUpperCase()})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                  maxLength="5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Head of Department</label>
                <select 
                  value={newDepartment.headOfDepartment} 
                  onChange={(e) => setNewDepartment({...newDepartment, headOfDepartment: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2"
                >
                  <option value="">Select Head of Department</option>
                  {faculty.map(member => (
                    <option key={member._id} value={member._id}>
                      {member.user.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea 
                  value={newDepartment.description} 
                  onChange={(e) => setNewDepartment({...newDepartment, description: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                  rows="3"
                />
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
                  Add Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Department Modal */}
      {editingDepartment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Edit Department</h3>
            <form onSubmit={handleUpdate} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name *</label>
                <input 
                  required 
                  value={editingDepartment.name} 
                  onChange={(e) => setEditingDepartment({...editingDepartment, name: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Code *</label>
                <input 
                  required 
                  value={editingDepartment.code} 
                  onChange={(e) => setEditingDepartment({...editingDepartment, code: e.target.value.toUpperCase()})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                  maxLength="5"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Head of Department</label>
                <select 
                  value={editingDepartment.headOfDepartment || ''} 
                  onChange={(e) => setEditingDepartment({...editingDepartment, headOfDepartment: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2"
                >
                  <option value="">Select Head of Department</option>
                  {faculty.map(member => (
                    <option key={member._id} value={member._id}>
                      {member.user.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <textarea 
                  value={editingDepartment.description} 
                  onChange={(e) => setEditingDepartment({...editingDepartment, description: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                  rows="3"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button 
                  type="button" 
                  className="px-4 py-2 border rounded-md" 
                  onClick={() => setEditingDepartment(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md">
                  Update Department
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Departments Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Code</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Head of Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Faculty Count</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredDepartments.length > 0 ? (
              filteredDepartments.map((dept) => {
                const facultyCount = faculty.filter(member => member.departmentId === dept.id).length;
                return (
                  <tr key={dept.id}>
                    <td className="px-6 py-4 whitespace-nowrap font-mono text-sm text-gray-900">{dept.code}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{dept.name}</div>
                      {dept.description && (
                        <div className="text-sm text-gray-500 truncate max-w-xs">{dept.description}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      {faculty.find(f => f._id === dept.headOfDepartment)?.user?.name || 'Not assigned'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className={`px-2 py-1 rounded-full text-xs ${facultyCount > 0 ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}`}>
                        {facultyCount} faculty members
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button 
                        className="text-blue-600 hover:text-blue-900 mr-3"
                        onClick={() => setEditingDepartment(dept)}
                      >
                        Edit
                      </button>
                      <button 
                        className="text-red-600 hover:text-red-900"
                        onClick={() => handleDelete(dept.id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan="5" className="px-6 py-4 text-center text-sm text-gray-500">
                  No departments found. {departments.length === 0 ? 'Add your first department to get started.' : 'Try a different search term.'}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageDepartments;