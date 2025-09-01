import React, { useState } from 'react';
import { MdSearch, MdAdd } from 'react-icons/md';
import { api } from '../utils/api';
import ChangePasswordModal from './ChangePasswordModal';

const ManageStudents = ({ students, refreshStudents, departments }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isAdding, setIsAdding] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [newStudent, setNewStudent] = useState({ 
    name: '', 
    email: '', 
    program: '', 
    semester: '',
    password: 'defaultPassword123',
    department: '',
    role: 'student' // Add role since it's required by the backend
  });
  const [loading, setLoading] = useState(false);
  const [changingPasswordFor, setChangingPasswordFor] = useState(null);

  const filteredStudents = students.filter(student =>
    student.user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.studentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        setLoading(true);
        await api.delete(`/api/students/${id}`);
        await refreshStudents();
        alert('Student deleted successfully');
      } catch (error) {
        console.error('Error deleting student:', error);
        alert('Failed to delete student: ' + (error.message || 'Unknown error'));
      } finally {
        setLoading(false);
      }
    }
  };

  const handleAdd = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Prepare the student data including role
      const studentData = {
        ...newStudent,
        role: 'student'
      };
      console.log('Sending student data:', studentData);
      
      const response = await api.post('/api/students', studentData);
      console.log('Add student response:', response);
      await refreshStudents();
      setNewStudent({ 
        name: '', 
        email: '', 
        program: '', 
        semester: '', 
        password: 'defaultPassword123', 
        department: '',
        role: 'student'
      });
      setIsAdding(false);
      alert('Student added successfully');
    } catch (error) {
      console.error('Error adding student:', error);
      alert('Failed to add student: ' + (error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleEditSave = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Remove role from editingStudent data as it shouldn't be updated
      const { role, _id, ...updateData } = editingStudent;
      console.log('Sending update data:', updateData);
      
      const response = await api.put(`/api/students/${_id}`, updateData);
      console.log('Edit student response:', response);
      await refreshStudents();
      setEditingStudent(null);
      alert('Student updated successfully');
    } catch (error) {
      console.error('Error updating student:', error);
      alert('Failed to update student: ' + (error.message || 'Unknown error'));
    } finally {
      setLoading(false);
    }
  };

  const handleEditClick = (student) => {
    setEditingStudent({
      _id: student._id,
      name: student.user.name,
      email: student.user.email,
      program: student.program,
      semester: student.semester,
      department: student.department?._id || '',
      role: 'student' // Add role since it's required by the backend
    });
  };

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <div className="flex justify-between items-center">
          <h2 className="text-xl font-semibold">Manage Students</h2>
          <div className="flex space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search students..."
                className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <MdSearch className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
            </div>
            <button 
              className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center"
              onClick={() => setIsAdding(true)}
            >
              <MdAdd className="mr-2 w-5 h-5" />
              Add Student
            </button>
          </div>
        </div>
      </div>

      {/* Add Student Modal */}
      {isAdding && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium mb-4">Add New Student</h3>
            <form onSubmit={handleAdd} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  required
                  className="w-full p-2 border rounded"
                  value={newStudent.name}
                  onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  required
                  className="w-full p-2 border rounded"
                  value={newStudent.email}
                  onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Program</label>
                <input
                  type="text"
                  required
                  className="w-full p-2 border rounded"
                  value={newStudent.program}
                  onChange={(e) => setNewStudent({...newStudent, program: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Semester</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="8"
                  className="w-full p-2 border rounded"
                  value={newStudent.semester}
                  onChange={(e) => setNewStudent({...newStudent, semester: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Department</label>
                <select
                  required
                  className="w-full p-2 border rounded"
                  value={newStudent.department}
                  onChange={(e) => setNewStudent({...newStudent, department: e.target.value})}
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept._id} value={dept._id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-2">
                <button 
                  type="button"
                  className="px-4 py-2 text-gray-600 rounded"
                  onClick={() => setIsAdding(false)}
                  disabled={loading}
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded"
                  disabled={loading}
                >
                  {loading ? 'Adding...' : 'Add Student'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Student Modal */}
      {editingStudent && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-medium mb-4">Edit Student</h3>
            <form onSubmit={handleEditSave} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Name</label>
                <input
                  type="text"
                  required
                  className="w-full p-2 border rounded"
                  value={editingStudent.name}
                  onChange={(e) => setEditingStudent({...editingStudent, name: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  required
                  className="w-full p-2 border rounded"
                  value={editingStudent.email}
                  onChange={(e) => setEditingStudent({...editingStudent, email: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Program</label>
                <input
                  type="text"
                  required
                  className="w-full p-2 border rounded"
                  value={editingStudent.program}
                  onChange={(e) => setEditingStudent({...editingStudent, program: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Semester</label>
                <input
                  type="number"
                  required
                  min="1"
                  max="8"
                  className="w-full p-2 border rounded"
                  value={editingStudent.semester}
                  onChange={(e) => setEditingStudent({...editingStudent, semester: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Department</label>
                <select
                  required
                  className="w-full p-2 border rounded"
                  value={editingStudent.department}
                  onChange={(e) => setEditingStudent({...editingStudent, department: e.target.value})}
                >
                  <option value="">Select Department</option>
                  {departments.map(dept => (
                    <option key={dept._id} value={dept._id}>{dept.name}</option>
                  ))}
                </select>
              </div>
              <div className="flex justify-end space-x-2">
                <button 
                  type="button"
                  className="px-4 py-2 text-gray-600 rounded"
                  onClick={() => setEditingStudent(null)}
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
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Program</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Semester</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Department</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredStudents.map((student) => (
              <tr key={student._id}>
                <td className="px-6 py-4 whitespace-nowrap">{student.studentId}</td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <img className="h-10 w-10 rounded-full mr-3" src={student.user.avatar} alt={student.user.name} />
                    <div>
                      <div className="text-sm font-medium text-gray-900">{student.user.name}</div>
                      <div className="text-sm text-gray-500">{student.user.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.program}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Semester {student.semester}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {student.department?.name || 'N/A'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <button 
                    className="text-blue-600 hover:text-blue-900 mr-3"
                    onClick={() => handleEditClick(student)}
                  >
                    Edit
                  </button>
                  <button
                    className="text-green-600 hover:text-green-900 mr-3"
                    onClick={() => setChangingPasswordFor({
                      id: student.user._id,
                      name: student.user.name
                    })}
                  >
                    Change Password
                  </button>
                  <button 
                    className="text-red-600 hover:text-red-900"
                    onClick={() => handleDelete(student._id)}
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

export default ManageStudents;




// import React, { useState } from 'react'
// import { MdSearch, MdAdd } from 'react-icons/md'

// const ManageStudents = ({ students: initialStudents }) => {
//   const [searchTerm, setSearchTerm] = useState('')
//   const [students, setStudents] = useState(initialStudents)
//   const [isAdding, setIsAdding] = useState(false)
//   const [newStudent, setNewStudent] = useState({ name: '', email: '', program: '', semester: '' })
  
//   // NEW STATE: Track which student is being edited. null means no edit mode.
//   const [editingStudent, setEditingStudent] = useState(null)

//   // Mock delete function
//   const handleDelete = (studentId) => {
//     if (window.confirm('Are you sure you want to delete this student?')) {
//       setStudents(students.filter(student => student.id !== studentId))
//     }
//   }

//   // Mock add function
//   const handleAdd = () => {
//     const newStudentWithId = {
//       ...newStudent,
//       id: Math.random().toString(36).substr(2, 9),
//       avatar: '/default-avatar.png'
//     }
//     setStudents([...students, newStudentWithId])
//     setNewStudent({ name: '', email: '', program: '', semester: '' })
//     setIsAdding(false)
//   }

//   // NEW FUNCTION: Handle opening the edit modal and pre-filling the data
//   const handleEditClick = (student) => {
//     setEditingStudent({ ...student }); // Create a copy of the student to edit
//   }

//   // NEW FUNCTION: Handle saving the edited student data
//   const handleEditSave = () => {
//     if (!editingStudent) return; // Safety check

//     setStudents(students.map(student => 
//       student.id === editingStudent.id ? editingStudent : student
//     ));
//     setEditingStudent(null); // Close the modal
//   }

//   // NEW FUNCTION: Handle input changes in the edit modal
//   const handleEditChange = (e) => {
//     const { name, value } = e.target;
//     setEditingStudent({
//       ...editingStudent,
//       [name]: value
//     });
//   }

//   const filteredStudents = students.filter(student =>
//     student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
//     student.id.toLowerCase().includes(searchTerm.toLowerCase())
//   )

//   return (
//     <div className="bg-white rounded-lg shadow">
//       <div className="p-6 border-b">
//         <div className="flex justify-between items-center">
//           <h2 className="text-xl font-semibold">Manage Students</h2>
//           <div className="flex space-x-4">
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search students..."
//                 className="pl-10 pr-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//               />
//               <MdSearch className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
//             </div>
//             <button 
//               className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center"
//               onClick={() => setIsAdding(true)}
//             >
//               <MdAdd className="mr-2 w-5 h-5" />
//               Add Student
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Add Student Modal */}
//       {isAdding && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-md">
//             <h3 className="text-lg font-medium mb-4">Add New Student</h3>
//             <div className="space-y-4">
//               <input
//                 type="text"
//                 placeholder="Name"
//                 className="w-full p-2 border rounded"
//                 value={newStudent.name}
//                 onChange={(e) => setNewStudent({...newStudent, name: e.target.value})}
//               />
//               <input
//                 type="email"
//                 placeholder="Email"
//                 className="w-full p-2 border rounded"
//                 value={newStudent.email}
//                 onChange={(e) => setNewStudent({...newStudent, email: e.target.value})}
//               />
//               <input
//                 type="text"
//                 placeholder="Program"
//                 className="w-full p-2 border rounded"
//                 value={newStudent.program}
//                 onChange={(e) => setNewStudent({...newStudent, program: e.target.value})}
//               />
//               <input
//                 type="number"
//                 placeholder="Semester"
//                 className="w-full p-2 border rounded"
//                 value={newStudent.semester}
//                 onChange={(e) => setNewStudent({...newStudent, semester: e.target.value})}
//               />
//               <div className="flex justify-end space-x-2">
//                 <button 
//                   className="px-4 py-2 text-gray-600 rounded"
//                   onClick={() => setIsAdding(false)}
//                 >
//                   Cancel
//                 </button>
//                 <button 
//                   className="px-4 py-2 bg-blue-500 text-white rounded"
//                   onClick={handleAdd}
//                 >
//                   Add Student
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       {/* EDIT Student Modal */}
//       {/* This modal is nearly identical to the Add modal but uses the editingStudent state */}
//       {editingStudent && (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//           <div className="bg-white rounded-lg p-6 w-full max-w-md">
//             <h3 className="text-lg font-medium mb-4">Edit Student</h3>
//             <div className="space-y-4">
//               <input
//                 type="text"
//                 name="name"
//                 placeholder="Name"
//                 className="w-full p-2 border rounded"
//                 value={editingStudent.name}
//                 onChange={handleEditChange}
//               />
//               <input
//                 type="email"
//                 name="email"
//                 placeholder="Email"
//                 className="w-full p-2 border rounded"
//                 value={editingStudent.email}
//                 onChange={handleEditChange}
//               />
//               <input
//                 type="text"
//                 name="program"
//                 placeholder="Program"
//                 className="w-full p-2 border rounded"
//                 value={editingStudent.program}
//                 onChange={handleEditChange}
//               />
//               <input
//                 type="number"
//                 name="semester"
//                 placeholder="Semester"
//                 className="w-full p-2 border rounded"
//                 value={editingStudent.semester}
//                 onChange={handleEditChange}
//               />
//               <div className="flex justify-end space-x-2">
//                 <button 
//                   className="px-4 py-2 text-gray-600 rounded"
//                   onClick={() => setEditingStudent(null)}
//                 >
//                   Cancel
//                 </button>
//                 <button 
//                   className="px-4 py-2 bg-blue-500 text-white rounded"
//                   onClick={handleEditSave}
//                 >
//                   Save Changes
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       )}

//       <div className="overflow-x-auto">
//         <table className="w-full">
//           <thead className="bg-gray-50">
//             <tr>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Program</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Semester</th>
//               <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="bg-white divide-y divide-gray-200">
//             {filteredStudents.map((student) => (
//               <tr key={student.id}>
//                 <td className="px-6 py-4 whitespace-nowrap">{student.id}</td>
//                 <td className="px-6 py-4 whitespace-nowrap">
//                   <div className="flex items-center">
//                     <img className="h-10 w-10 rounded-full mr-3" src={student.avatar} alt={student.name} />
//                     <div>
//                       <div className="text-sm font-medium text-gray-900">{student.name}</div>
//                       <div className="text-sm text-gray-500">{student.email}</div>
//                     </div>
//                   </div>
//                 </td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{student.program}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Semester {student.semester}</td>
//                 <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
//                   {/* FIXED: Added onClick handler to open edit modal */}
//                   <button 
//                     className="text-blue-600 hover:text-blue-900 mr-3"
//                     onClick={() => handleEditClick(student)}
//                   >
//                     Edit
//                   </button>
//                   <button 
//                     className="text-red-600 hover:text-red-900"
//                     onClick={() => handleDelete(student.id)}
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

// export default ManageStudents