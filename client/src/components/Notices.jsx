import React, { useState } from 'react'
import { MdAdd, MdDelete } from 'react-icons/md'
import { api } from '../utils/api'

const Notices = ({ notices, refreshNotices, user }) => {
  const [showAddForm, setShowAddForm] = useState(false)
  const [newNotice, setNewNotice] = useState({
    title: '',
    content: ''
  })

  const handleAddNotice = async (e) => {
    e.preventDefault()
    try {
      await api.post('/api/notices', {
        ...newNotice,
        author: user._id // Send the user ID as the author
      });
      await refreshNotices();
      setNewNotice({ title: '', content: '' });
      setShowAddForm(false);
      alert('Notice added successfully');
    } catch (error) {
      console.error('Error adding notice:', error);
      alert('Failed to add notice: ' + error.message);
    }
  }

  const handleDeleteNotice = async (id) => {
    if (window.confirm('Are you sure you want to delete this notice?')) {
      try {
        await api.delete(`/api/notices/${id}`);
        await refreshNotices();
        alert('Notice deleted successfully');
      } catch (error) {
        console.error('Error deleting notice:', error);
        alert('Failed to delete notice: ' + error.message);
      }
    }
  }

  return (
    <div className="space-y-6">
      {user.role === 'admin' && (
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">Notices</h2>
            <button 
              className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center"
              onClick={() => setShowAddForm(true)}
            >
              <MdAdd className="mr-2 w-5 h-5" />
              Add Notice
            </button>
          </div>
        </div>
      )}

      <div className="space-y-4">
        {notices.map(notice => (
          <div key={notice._id} className="bg-white rounded-lg shadow p-6">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{notice.title}</h3>
                <p className="text-sm text-gray-500">Posted by {notice.author?.name || notice.author} on {new Date(notice.createdAt).toLocaleDateString()}</p>
              </div>
              {user.role === 'admin' && (
                <button 
                  className="text-red-500 hover:text-red-700"
                  onClick={() => handleDeleteNotice(notice._id)}
                >
                  <MdDelete className="w-5 h-5" />
                </button>
              )}
            </div>
            <p className="text-gray-700">{notice.content}</p>
          </div>
        ))}
      </div>

      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Add New Notice</h3>
            <form onSubmit={handleAddNotice} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Title</label>
                <input
                  type="text"
                  required
                  className="mt-1 block w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={newNotice.title}
                  onChange={(e) => setNewNotice({...newNotice, title: e.target.value})}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Content</label>
                <textarea
                  required
                  rows={4}
                  className="mt-1 block w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                  value={newNotice.content}
                  onChange={(e) => setNewNotice({...newNotice, content: e.target.value})}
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
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-500 text-white rounded-md"
                >
                  Add Notice
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default Notices