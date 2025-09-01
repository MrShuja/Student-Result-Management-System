import React from 'react'
import SidebarItem from './SidebarItem'
import { 
  MdDashboard, MdPeople, MdSchool, MdApartment, MdMenuBook, MdAssignment, MdFactCheck, MdDownload, MdNotifications, MdPerson, MdLogout
} from 'react-icons/md'

const Sidebar = ({ user, activeTab, setActiveTab, onLogout, isOpen, setIsOpen }) => {
  const handleItemClick = (tab) => {
    setActiveTab(tab);
    if (window.innerWidth < 768) {
      setIsOpen(false);
    }
  };

  return (
    <aside 
      className={`fixed inset-y-0 left-0 z-30 w-64 bg-blue-800 text-white transform transition-all duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } md:translate-x-0 md:relative`}
    >
      <div className="text-white flex items-center space-x-2 px-4">
        <span className="text-2xl font-extrabold">SRMS</span>
      </div>
      
      <nav>
        <SidebarItem 
          icon={MdDashboard} 
          label="Dashboard" 
          isActive={activeTab === 'dashboard'} 
          onClick={() => handleItemClick('dashboard')} 
        />
        
        {user.role === 'admin' && (
          <>
            <SidebarItem 
              icon={MdPeople} 
              label="Manage Students" 
              isActive={activeTab === 'students'} 
              onClick={() => handleItemClick('students')} 
            />
            <SidebarItem 
              icon={MdSchool} 
              label="Manage Faculty" 
              isActive={activeTab === 'faculty'} 
              onClick={() => handleItemClick('faculty')} 
            />
            <SidebarItem 
              icon={MdApartment} 
              label="Departments" 
              isActive={activeTab === 'departments'} 
              onClick={() => handleItemClick('departments')} 
            />
            <SidebarItem 
              icon={MdMenuBook} 
              label="Subjects" 
              isActive={activeTab === 'subjects'} 
              onClick={() => handleItemClick('subjects')} 
            />
          </>
        )}
        
        {user.role === 'faculty' && (
          <>
            <SidebarItem 
              icon={MdAssignment} 
              label="Results" 
              isActive={activeTab === 'results'} 
              onClick={() => handleItemClick('results')} 
            />
            {/* <SidebarItem 
              icon={MdFactCheck} 
              label="Attendance" 
              isActive={activeTab === 'attendance'} 
              onClick={() => setActiveTab('attendance')} 
            /> */}
            <SidebarItem 
              icon={MdDownload} 
              label="Transcripts" 
              isActive={activeTab === 'transcripts'} 
              onClick={() => handleItemClick('transcripts')} 
            />
          </>
        )}
        
        {user.role === 'student' && (
          <>
            <SidebarItem 
              icon={MdAssignment} 
              label="My Results" 
              isActive={activeTab === 'my-results'} 
              onClick={() => handleItemClick('my-results')} 
            />
            {/* <SidebarItem 
              icon={MdFactCheck} 
              label="My Attendance" 
              isActive={activeTab === 'my-attendance'} 
              onClick={() => setActiveTab('my-attendance')} 
            /> */}
            <SidebarItem 
              icon={MdDownload} 
              label="My Transcript" 
              isActive={activeTab === 'my-transcript'} 
              onClick={() => handleItemClick('my-transcript')} 
            />
          </>
        )}
        
        <SidebarItem 
          icon={MdNotifications} 
          label="Notices" 
          isActive={activeTab === 'notices'} 
          onClick={() => handleItemClick('notices')} 
        />
        
        <SidebarItem 
          icon={MdPerson} 
          label="Profile" 
          isActive={activeTab === 'profile'} 
          onClick={() => handleItemClick('profile')} 
        />
      </nav>
      
      <div className="absolute bottom-0 w-full left-0 p-4">
        <button 
          onClick={onLogout}
          className="flex items-center space-x-2 text-white hover:text-blue-200 w-full p-2"
        >
          <MdLogout className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar