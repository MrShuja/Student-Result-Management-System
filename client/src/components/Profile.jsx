import React, { useState } from 'react'

const Profile = ({ user }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email,
    phone: '+1 (555) 123-4567',
    department: 'Computer Science',
    program: user.role === 'student' ? 'BSc Computer Science' : 'Faculty of Engineering'
  })

  const handleSave = () => {
    setIsEditing(false)
    // In a real app, you would save this data to your backend
  }

  return (
    <div className="bg-white rounded-lg shadow">
      <div className="p-6 border-b">
        <h2 className="text-xl font-semibold">Profile</h2>
      </div>

      <div className="p-6">
        <div className="flex items-center mb-6">
          <img 
            src={`https://ui-avatars.com/api/?name=${profileData.name}&background=3b82f6&color=fff`} 
            alt="Profile" 
            className="h-24 w-24 rounded-full mr-6"
          />
          <div>
            <h3 className="text-2xl font-semibold">{profileData.name}</h3>
            <p className="text-gray-600">{profileData.email}</p>
            <p className="text-gray-600 capitalize">{user.role}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
            {isEditing ? (
              <input
                type="text"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={profileData.name}
                onChange={(e) => setProfileData({...profileData, name: e.target.value})}
              />
            ) : (
              <p className="text-gray-900">{profileData.name}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
            {isEditing ? (
              <input
                type="email"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={profileData.email}
                onChange={(e) => setProfileData({...profileData, email: e.target.value})}
              />
            ) : (
              <p className="text-gray-900">{profileData.email}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
            {isEditing ? (
              <input
                type="tel"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={profileData.phone}
                onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
              />
            ) : (
              <p className="text-gray-900">{profileData.phone}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              {user.role === 'student' ? 'Program' : 'Department'}
            </label>
            {isEditing ? (
              <input
                type="text"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                value={profileData.department}
                onChange={(e) => setProfileData({...profileData, department: e.target.value})}
              />
            ) : (
              <p className="text-gray-900">
                {user.role === 'student' ? profileData.program : profileData.department}
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          {isEditing ? (
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded-lg"
              onClick={handleSave}
            >
              Save Changes
            </button>
          ) : (
            <button
              className="bg-blue-500 text-white px-4 py-2 rounded-lg"
              onClick={() => setIsEditing(true)}
            >
              Edit Profile
            </button>
          )}
        </div>
      </div>
    </div>
  )
}

export default Profile