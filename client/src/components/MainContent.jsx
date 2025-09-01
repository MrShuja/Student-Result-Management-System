import React from 'react'
import { MdMenu, MdNotifications } from 'react-icons/md'
import Dashboard from './Dashboard'
import ManageStudents from './ManageStudents'
import ManageFaculty from './ManageFaculty'
import ManageDepartments from './ManageDepartments'
import ManageSubjects from './ManageSubjects'
import ManageResults from './ManageResults'
import StudentResults from './StudentResults'
import StudentTranscript from './StudentTranscript'
import TranscriptManager from './TranscriptManager'
import Profile from './Profile'
import Notices from './Notices'

const MainContent = ({
  user,
  activeTab,
  students,
  faculty,
  departments,
  subjects,
  results,
  notices,
  refreshStudents,
  refreshFaculty,
  refreshDepartments,
  refreshSubjects,
  refreshResults,
  refreshNotices,
  toggleSidebar
}) => {
  return (
    <div className="flex-1 relative flex flex-col h-screen">
      <header className="bg-white shadow-sm sticky top-0 z-20 flex-shrink-0">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center space-x-4">
            <button
              className="block md:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
              onClick={toggleSidebar}
              type="button"
              aria-label="Toggle sidebar"
            >
              <MdMenu className="w-6 h-6" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800 capitalize">{activeTab.replace('-', ' ')}</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button className="relative text-gray-500">
              <MdNotifications className="w-6 h-6" />
              <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-500"></span>
            </button>
            <div className="flex items-center">
              <img
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=3b82f6&color=fff`}
                alt="User"
                className="h-10 w-10 rounded-full"
              />
              <span className="ml-2 text-gray-700">{user.name}</span>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 p-2 sm:p-4 md:p-6 overflow-y-auto">
        <div className="w-full max-w-[100vw] px-2 sm:px-4 md:container md:mx-auto overflow-x-auto lg:overflow-x-visible">
          {activeTab === 'dashboard' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Dashboard
                user={user}
                students={students}
                results={results}
                notices={notices}
              />
            </div>
          )}
          {activeTab === 'students' && (
            <div className="w-full min-w-[600px] md:min-w-0">
              <ManageStudents
                students={students}
                refreshStudents={refreshStudents}
                departments={departments}
              />
            </div>
          )}
          {activeTab === 'faculty' && (
            <div className="w-full min-w-[600px] md:min-w-0">
              <ManageFaculty
                faculty={faculty}
                refreshFaculty={refreshFaculty}
                departments={departments}
              />
            </div>
          )}
          {activeTab === 'departments' && (
            <div className="w-full min-w-[600px] md:min-w-0">
              <ManageDepartments
                departments={departments}
                refreshDepartments={refreshDepartments}
                faculty={faculty}
              />
            </div>
          )}
          {activeTab === 'subjects' && (
            <div className="w-full min-w-[600px] md:min-w-0">
              <ManageSubjects
                subjects={subjects}
                refreshSubjects={refreshSubjects}
                departments={departments}
              />
            </div>
          )}
          {activeTab === 'results' && (
            <div className="w-full min-w-[600px] md:min-w-0">
              <ManageResults
                results={results}
                refreshResults={refreshResults}
                students={students}
                subjects={subjects}
              />
            </div>
          )}
          {activeTab === 'my-results' && (
            <div className="w-full min-w-[600px] md:min-w-0">
              <StudentResults
                user={user}
                results={results.filter(result =>
                  result.student &&
                  result.student.user &&
                  result.student.user._id === user._id
                )}
              />
            </div>
          )}
          {activeTab === 'transcripts' && (
            <div className="w-full min-w-[600px] md:min-w-0">
              <TranscriptManager
                students={students}
                results={results}
              />
            </div>
          )}
          {activeTab === 'my-transcript' && (
            <div className="w-full min-w-[600px] md:min-w-0">
              <StudentTranscript
                results={results}
                student={students[0]}
              />
            </div>
          )}
          {activeTab === 'notices' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <Notices
                notices={notices}
                refreshNotices={refreshNotices}
                user={user}
              />
            </div>
          )}
          {activeTab === 'profile' && (
            <div className="w-full max-w-2xl mx-auto">
              <Profile user={user} />
            </div>
          )}
        </div>
      </main>
    </div>
  )
}

export default MainContent