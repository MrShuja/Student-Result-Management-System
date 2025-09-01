import React, { useState } from 'react';
import { MdSearch, MdAdd } from 'react-icons/md';
import { api } from '../utils/api';
import ChangePasswordModal from './ChangePasswordModal';

const ManageFaculty = ({ faculty, refreshFaculty, departments }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingFaculty, setEditingFaculty] = useState(null);
  const [newFaculty, setNewFaculty] = useState({ 
    name: '', 
    email: '', 
    department: '', 
    avatar: '',
    password: 'defaultPassword123'
  });
  const [loading, setLoading] = useState(false);
  const [changingPasswordFor, setChangingPasswordFor] = useState(null);

  const filteredFaculty = faculty.filter(member => {
    const departmentName = (member.department?.name || '').toLowerCase();
    return (
      member.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.facultyId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      departmentName.includes(searchTerm.toLowerCase())
    );
  });

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this faculty member?')) {
      try {
        await api.delete(`/api/faculty/${id}`);
        refreshFaculty();
      } catch (error) {
        console.error('Error deleting faculty:', error);
        alert('Failed to delete faculty: ' + (error.message || 'Unknown error'));
      }
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Add role to faculty data since it's required by the backend
      const facultyData = {
        ...newFaculty,
        role: 'faculty'
      };
      console.log('Sending faculty data:', facultyData);
      
      const response = await api.post('/api/faculty', facultyData);
      console.log('Add faculty response:', response);
      await refreshFaculty();
      setNewFaculty({ 
        name: '', 
        email: '', 
        department: '', 
        avatar: '', 
        password: 'defaultPassword123',
        role: 'faculty'
      });
      setShowAddForm(false);
      alert('Faculty member added successfully');
    } catch (error) {
      console.error('Error adding faculty:', error);
      alert('Failed to add faculty: ' + (error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Remove role and _id from the update data
      const { role, _id, ...updateData } = editingFaculty;
      console.log('Sending faculty update data:', updateData);
      
      const response = await api.put(`/api/faculty/${_id}`, updateData);
      console.log('Edit faculty response:', response);
      await refreshFaculty();
      setEditingFaculty(null);
      alert('Faculty member updated successfully');
    } catch (error) {
      console.error('Error updating faculty:', error);
      alert('Failed to update faculty: ' + (error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (member) => {
    setEditingFaculty({
      _id: member._id,
      name: member.user.name,
      email: member.user.email,
      department: member.department?._id || '',
      avatar: member.user.avatar
    });
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Manage Faculty</h2>
          <div className="flex space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search faculty..."
                className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <MdSearch className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>
            <button className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center" onClick={() => setShowAddForm(true)}>
              <MdAdd className="mr-2 w-5 h-5" />
              Add Faculty
            </button>
          </div>
        </div>
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Add New Faculty</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input 
                  required 
                  value={newFaculty.name} 
                  onChange={(e) => setNewFaculty({...newFaculty, name: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input 
                  required 
                  type="email"
                  value={newFaculty.email} 
                  onChange={(e) => setNewFaculty({...newFaculty, email: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Department</label>
                <select
                  required
                  value={newFaculty.department}
                  onChange={(e) => setNewFaculty({...newFaculty, department: e.target.value})}
                  className="mt-1 block w-full border rounded-md px-3 py-2"
                >
                  <option value="">Select a Department</option>
                  {departments.map(dept => (
                    <option key={dept._id} value={dept._id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Avatar URL (optional)</label>
                <input 
                  value={newFaculty.avatar} 
                  onChange={(e) => setNewFaculty({...newFaculty, avatar: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button 
                  type="button" 
                  className="px-4 py-2 border rounded-md" 
                  onClick={() => setShowAddForm(false)}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-blue-500 text-white rounded-md"
                  disabled={loading}
                >
                  {loading ? 'Adding...' : 'Add Faculty'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {editingFaculty && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Edit Faculty</h3>
            <form onSubmit={handleEditSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input 
                  required 
                  value={editingFaculty.name} 
                  onChange={(e) => setEditingFaculty({...editingFaculty, name: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input 
                  required 
                  type="email"
                  value={editingFaculty.email} 
                  onChange={(e) => setEditingFaculty({...editingFaculty, email: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Department</label>
                <select
                  required
                  value={editingFaculty.department}
                  onChange={(e) => setEditingFaculty({...editingFaculty, department: e.target.value})}
                  className="mt-1 block w-full border rounded-md px-3 py-2"
                >
                  <option value="">Select a Department</option>
                  {departments.map(dept => (
                    <option key={dept._id} value={dept._id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Avatar URL</label>
                <input 
                  value={editingFaculty.avatar} 
                  onChange={(e) => setEditingFaculty({...editingFaculty, avatar: e.target.value})} 
                  className="mt-1 block w-full border rounded-md px-3 py-2" 
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button 
                  type="button" 
                  className="px-4 py-2 border rounded-md" 
                  onClick={() => setEditingFaculty(null)}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-blue-500 text-white rounded-md"
                  disabled={loading}
                >
                  {loading ? 'Updating...' : 'Update Faculty'}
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredFaculty.map((member) => (
              <tr key={member._id}>
                <td className="px-6 py-4 whitespace-nowrap">{member.facultyId}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img className="h-10 w-10 rounded-full mr-3" src={member.user.avatar || 'https://via.placeholder.com/150'} alt={member.user.name} />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{member.user.name}</div>
                      <div className="text-sm text-gray-500">{member.user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {member.department?.name || 'Unknown Department'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{member.user.email}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button 
                    className="text-blue-600 hover:text-blue-900 mr-3"
                    onClick={() => handleEditClick(member)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-green-600 hover:text-green-900 mr-3"
                    onClick={() => setChangingPasswordFor({
                      id: member.user._id,
                      name: member.user.name
                    })}
                  >
                    Change Password
                  </button>
                  <button 
                    className="text-red-600 hover:text-red-900"
                    onClick={() => handleDelete(member._id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {changingPasswordFor && (
        <ChangePasswordModal
          userId={changingPasswordFor.id}
          userName={changingPasswordFor.name}
          onClose={() => setChangingPasswordFor(null)}
        />
      )}
    </div>
  );
};

export default ManageFaculty;


// import React, { useState } from 'react'

// const ManageFaculty = ({ faculty, setFaculty, departments }) => { // Add departments prop
//   const [searchTerm, setSearchTerm] = useState('')
//   const [showAddForm, setShowAddForm] = useState(false)
//   const [editingFaculty, setEditingFaculty] = useState(null)
//   const [newFaculty, setNewFaculty] = useState({ 
//     id: '', 
//     name: '', 
//     email: '', 
//     departmentId: '', // Change from department to departmentId
//     avatar: '' 
//   })

//   // Function to get department name from ID
//   const getDepartmentName = (departmentId) => {
//     const department = departments.find(dept => dept.id === departmentId);
//     return department ? department.name : 'Unknown Department';
//   }

//   const filteredFaculty = faculty.filter(member => {
//     const departmentName = getDepartmentName(member.departmentId).toLowerCase();
//     return (
//       member.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       member.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       departmentName.includes(searchTerm.toLowerCase())
//     )
//   })

//   const handleDelete = (id) => {
//     if (window.confirm('Are you sure you want to delete this faculty member?')) {
//       setFaculty(prev => prev.filter(member => member.id !== id))
//     }
//   }

//   const handleEdit = (member) => {
//     setEditingFaculty({...member})
//   }

//   const handleUpdate = (e) => {
//     e.preventDefault()
//     setFaculty(prev => 
//       prev.map(member => 
//         member.id === editingFaculty.id ? editingFaculty : member
//       )
//     )
//     setEditingFaculty(null)
//   }

//   return (
//     <div className="bg-white rounded-lg shadow">
//       <div className="p-6 border-b">
//         <div className="flex justify-between items-center">
//           <h2 className="text-xl font-semibold">Manage Faculty</h2>
//           <div className="flex space-x-4">
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search faculty..."
//                 className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//               <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
//             </div>
//             <button className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center" onClick={() => setShowAddForm(true)}>
//               <span className="mr-2">➕</span>
//               Add Faculty
//             </button>
//           </div>
//         </div>
//       </div>

//       {showAddForm && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
//           <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
//             <h3 className="text-lg font-semibold mb-4">Add New Faculty</h3>
//             <form onSubmit={(e) => {
//               e.preventDefault()
//               const facultyMember = { 
//                 ...newFaculty, 
//                 id: newFaculty.id || `F${Date.now()}`,
//                 avatar: newFaculty.avatar || 'https://via.placeholder.com/150' // Default avatar
//               }
//               setFaculty(prev => [facultyMember, ...prev])
//               setNewFaculty({ id: '', name: '', email: '', departmentId: '', avatar: '' })
//               setShowAddForm(false)
//             }} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Name</label>
//                 <input required value={newFaculty.name} onChange={(e) => setNewFaculty({...newFaculty, name: e.target.value})} className="mt-1 block w-full border rounded-md px-3 py-2" />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Email</label>
//                 <input required type="email" value={newFaculty.email} onChange={(e) => setNewFaculty({...newFaculty, email: e.target.value})} className="mt-1 block w-full border rounded-md px-3 py-2" />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Department</label>
//                 <select
//                   required
//                   value={newFaculty.departmentId}
//                   onChange={(e) => setNewFaculty({...newFaculty, departmentId: e.target.value})}
//                   className="mt-1 block w-full border rounded-md px-3 py-2"
//                 >
//                   <option value="">Select a Department</option>
//                   {departments.map(dept => (
//                     <option key={dept.id} value={dept.id}>{dept.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Avatar URL (optional)</label>
//                 <input value={newFaculty.avatar} onChange={(e) => setNewFaculty({...newFaculty, avatar: e.target.value})} className="mt-1 block w-full border rounded-md px-3 py-2" />
//               </div>
//               <div className="flex justify-end space-x-3">
//                 <button type="button" className="px-4 py-2 border rounded-md" onClick={() => setShowAddForm(false)}>Cancel</button>
//                 <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md">Add Faculty</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       {editingFaculty && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
//           <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
//             <h3 className="text-lg font-semibold mb-4">Edit Faculty</h3>
//             <form onSubmit={handleUpdate} className="space-y-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Name</label>
//                 <input 
//                   required 
//                   value={editingFaculty.name} 
//                   onChange={(e) => setEditingFaculty({...editingFaculty, name: e.target.value})} 
//                   className="mt-1 block w-full border rounded-md px-3 py-2" 
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Email</label>
//                 <input 
//                   required 
//                   type="email"
//                   value={editingFaculty.email} 
//                   onChange={(e) => setEditingFaculty({...editingFaculty, email: e.target.value})} 
//                   className="mt-1 block w-full border rounded-md px-3 py-2" 
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Department</label>
//                 <select
//                   required
//                   value={editingFaculty.departmentId}
//                   onChange={(e) => setEditingFaculty({...editingFaculty, departmentId: e.target.value})}
//                   className="mt-1 block w-full border rounded-md px-3 py-2"
//                 >
//                   <option value="">Select a Department</option>
//                   {departments.map(dept => (
//                     <option key={dept.id} value={dept.id}>{dept.name}</option>
//                   ))}
//                 </select>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700">Avatar URL</label>
//                 <input 
//                   value={editingFaculty.avatar} 
//                   onChange={(e) => setEditingFaculty({...editingFaculty, avatar: e.target.value})} 
//                   className="mt-1 block w-full border rounded-md px-3 py-2" 
//                 />
//               </div>
//               <div className="flex justify-end space-x-3">
//                 <button type="button" className="px-4 py-2 border rounded-md" onClick={() => setEditingFaculty(null)}>Cancel</button>
//                 <button type="submit" className="px-4 py-2 bg-blue-500 text-white rounded-md">Update Faculty</button>
//               </div>
//             </form>
//           </div>
//         </div>
//       )}

//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {filteredFaculty.map((member) => (
//               <tr key={member.id}>
//                 <td className="px-6 py-4 whitespace-nowrap">{member.id}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="flex items-center">
//                     <img className="h-10 w-10 rounded-full mr-3" src={member.avatar || 'https://via.placeholder.com/150'} alt={member.name} />
//                     <div>
//                       <div className="text-sm font-medium text-gray-900">{member.name}</div>
//                       <div className="text-sm text-gray-500">{member.email}</div>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
//                   {getDepartmentName(member.departmentId)}
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{member.email}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                   <button 
//                     className="text-blue-600 hover:text-blue-900 mr-3"
//                     onClick={() => handleEdit(member)}
//                   >
//                     Edit
//                   </button>
//                   <button 
//                     className="text-red-600 hover:text-red-900"
//                     onClick={() => handleDelete(member.id)}
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   )
// }

// export default ManageFaculty