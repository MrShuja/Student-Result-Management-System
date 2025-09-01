import React, { useState, useEffect } from 'react'
import LoginPage from './components/LoginPage'
import Sidebar from './components/Sidebar'
import MainContent from './components/MainContent'
import FirstTimeLogin from './components/FirstTimeLogin'
import { api } from './utils/api'

function App() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')
  const [students, setStudents] = useState([])
  const [results, setResults] = useState([])
  const [faculty, setFaculty] = useState([])
  const [notices, setNotices] = useState([])
  const [departments, setDepartments] = useState([])
  const [subjects, setSubjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  const toggleSidebar = () => {
    console.log('Toggling sidebar. Current state:', isSidebarOpen);
    setIsSidebarOpen(!isSidebarOpen);
  }

  useEffect(() => {
    // Check if user data exists in local storage on component mount
    try {
      const storedUser = localStorage.getItem('user')
      if (storedUser) {
        const userData = JSON.parse(storedUser)
        // Clear storage if it's a student's first login
        if (userData.role === 'student' && userData.isFirstLogin) {
          localStorage.removeItem('user')
          setLoading(false)
          return
        }
        setUser(userData)
        fetchData(userData)  // Pass the entire userData object
      } else {
        setLoading(false)
      }
    } catch (error) {
      console.error('Error loading user data:', error)
      localStorage.removeItem('user')
      setLoading(false)
    }
  }, [])

  const fetchData = async (userData) => {
    try {
      console.log('Starting to fetch data...');
      
      if (userData.role === 'student') {
        // For students, first get their student record
        console.log('Fetching student-specific data...');
        const studentData = await api.get(`/api/students/user/${userData._id}`);
        if (!studentData) {
          throw new Error('No student data found');
        }
        setStudents([studentData]); // Store only the current student's data
        
        const resultsRes = await api.get(`/api/results/student/${studentData._id}`);
        setResults(resultsRes || []);
        console.log('Student results fetched successfully:', resultsRes);

        // Students still need notices and departments
        const noticesRes = await api.get('/api/notices');
        setNotices(noticesRes || []);

        const departmentsRes = await api.get('/api/departments');
        setDepartments(departmentsRes || []);

        const subjectsRes = await api.get('/api/subjects');
        setSubjects(subjectsRes || []);

        // Students don't need faculty data
        setFaculty([]);
      } else {
        // For admin and faculty, fetch all data
        console.log('Fetching all data...');
        const studentsRes = await api.get('/api/students');
        setStudents(studentsRes || []);
        
        const resultsRes = await api.get('/api/results');
        setResults(resultsRes || []);
        
        const facultyRes = await api.get('/api/faculty');
        setFaculty(facultyRes || []);
        
        const noticesRes = await api.get('/api/notices');
        setNotices(noticesRes || []);
        
        const departmentsRes = await api.get('/api/departments');
        setDepartments(departmentsRes || []);
        
        const subjectsRes = await api.get('/api/subjects');
        setSubjects(subjectsRes || []);
      }

      console.log('All data fetched successfully!');
    } catch (error) {
      console.error('Error fetching data:', error);
      alert(error.message || 'Failed to load data');
    } finally {
      setLoading(false)
    }
  }

  // Refresh functions for each data type
  const refreshStudents = async () => {
    try {
      if (user.role === 'student') {
        const studentData = await api.get(`/api/students/user/${user._id}`);
        setStudents([studentData]); // Store only the current student's data
      } else {
        const studentsRes = await api.get('/api/students');
        setStudents(studentsRes || []);
      }
    } catch (error) {
      console.error('Error fetching students:', error);
    }
  }

  const refreshResults = async () => {
    try {
      if (user.role === 'student') {
        const student = await api.get(`/api/students/user/${user._id}`);
        const resultsRes = await api.get(`/api/results/student/${student._id}`);
        setResults(resultsRes || []);
      } else {
        const resultsRes = await api.get('/api/results');
        setResults(resultsRes || []);
      }
    } catch (error) {
      console.error('Error fetching results:', error);
    }
  }

  const refreshFaculty = async () => {
    try {
      if (!user.role === 'student') {
        const facultyRes = await api.get('/api/faculty');
        setFaculty(facultyRes || []);
      }
    } catch (error) {
      console.error('Error fetching faculty:', error);
    }
  }

  const refreshDepartments = async () => {
    try {
      const departmentsRes = await api.get('/api/departments');
      setDepartments(departmentsRes || []);
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  }

  const refreshSubjects = async () => {
    try {
      const subjectsRes = await api.get('/api/subjects');
      setSubjects(subjectsRes || []);
    } catch (error) {
      console.error('Error fetching subjects:', error);
    }
  }

  const refreshNotices = async () => {
    try {
      const noticesRes = await api.get('/api/notices');
      setNotices(noticesRes || []);
    } catch (error) {
      console.error('Error fetching notices:', error);
    }
  }

  const handleLogin = (userData) => {
    // If it's a student's first login, don't store in localStorage yet
    if (userData.role === 'student' && userData.isFirstLogin) {
      setUser(userData)
      return
    }
    
    // For all other cases, store in localStorage and fetch data
    setUser(userData)
    localStorage.setItem('user', JSON.stringify(userData))
    fetchData(userData)  // Pass the entire userData object
  }

  const handlePasswordChange = async (userData) => {
    try {
      // Update the user state with new data
      setUser(userData)
      // Store the updated user data in localStorage
      localStorage.setItem('user', JSON.stringify(userData))
      // Fetch initial data for the student
      await fetchData(userData)  // Pass the entire userData object
    } catch (error) {
      console.error('Error handling password change:', error)
      // If there's an error, log out the user
      handleLogout()
    }
  }

  const handleLogout = () => {
    setUser(null)
    setStudents([])
    setResults([])
    setFaculty([])
    setNotices([])
    setDepartments([])
    setSubjects([])
    setIsSidebarOpen(false)
    localStorage.removeItem('user')
    setActiveTab('dashboard')
  }

  // Close sidebar when window resizes to desktop view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsSidebarOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-xl">Loading...</div>
      </div>
    )
  }

  if (!user) {
    return <LoginPage onLogin={handleLogin} />
  }

  // Show first-time login screen for students if needed
  if (user.role === 'student' && user.isFirstLogin) {
    return <FirstTimeLogin onPasswordChange={handlePasswordChange} />
  }

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Mobile overlay */}
      <div
        className={`fixed inset-0 z-20 bg-black transition-opacity duration-300 ease-in-out ${
          isSidebarOpen ? 'opacity-50 md:hidden' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsSidebarOpen(false)}
        aria-hidden="true"
      ></div>
      
      <Sidebar 
        user={user} 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setIsSidebarOpen(false);
        }}
        onLogout={handleLogout}
        isOpen={isSidebarOpen}
        setIsOpen={setIsSidebarOpen}
      />
      <MainContent 
        user={user} 
        activeTab={activeTab} 
        students={students}
        faculty={faculty}
        departments={departments}
        subjects={subjects}
        results={results}
        notices={notices}
        // Pass the refresh functions as props
        refreshStudents={refreshStudents}
        refreshFaculty={refreshFaculty}
        refreshDepartments={refreshDepartments}
        refreshSubjects={refreshSubjects}
        refreshResults={refreshResults}
        refreshNotices={refreshNotices}
        toggleSidebar={toggleSidebar}
      />
    </div>
  )
}

export default App





















// import React, { useState } from 'react'
// import LoginPage from './components/LoginPage'
// import Sidebar from './components/Sidebar'
// import MainContent from './components/MainContent'
// import { sampleStudents, sampleResults, sampleNotices, sampleFaculty, sampleDepartments, sampleSubjects } from './data/sampleData'

// function App() {
//   const [user, setUser] = useState(null)
//   const [activeTab, setActiveTab] = useState('dashboard')
//   const [students, setStudents] = useState(sampleStudents)
//   const [results, setResults] = useState(sampleResults)
//   const [faculty, setFaculty] = useState(sampleFaculty)
//   const [notices, setNotices] = useState(sampleNotices)
//   const [departments, setDepartments] = useState(sampleDepartments);
//   const [subjects, setSubjects] = useState(sampleSubjects)

//   const handleLogin = (userData) => {
//     setUser(userData)
//   }

//   const handleLogout = () => {
//     setUser(null)
//     setActiveTab('dashboard')
//   }

//   if (!user) {
//     return <LoginPage onLogin={handleLogin} />
//   }

//   return (
//     <div className="flex h-screen bg-gray-100">
//       <Sidebar user={user} activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout} />
//       <MainContent 
//         user={user} 
//         activeTab={activeTab} 
//         students={students}
//         faculty={faculty}
//         setFaculty={setFaculty}
//         setStudents={setStudents}
//         results={results}
//         notices={notices}
//         setResults={setResults}
//         setNotices={setNotices}
//         departments={departments} // Add this
//         setDepartments={setDepartments} // Add this
//         subjects={subjects}
//         setSubjects={setSubjects}
//       />
//     </div>
//   )
// }

// export default App