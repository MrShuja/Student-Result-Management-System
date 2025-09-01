import React from 'react'
import { MdHelpOutline } from 'react-icons/md'

const SidebarItem = ({ icon: Icon, label, isActive, onClick }) => {
  return (
    <button 
      className={`flex items-center space-x-3 w-full py-3 px-4 rounded transition duration-200 ${isActive ? 'bg-blue-700' : 'text-white hover:bg-blue-700'}`}
      onClick={onClick}
    >
  {Icon ? <Icon className="w-5 h-5" /> : <MdHelpOutline className="w-5 h-5" />}
      <span>{label}</span>
    </button>
  )
}

export default SidebarItem