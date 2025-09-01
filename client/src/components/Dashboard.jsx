import React from 'react'
import { MdPeople, MdAssignment, MdNotifications } from 'react-icons/md'

const Dashboard = ({ user, students, results, notices }) => {
  const stats = [
    {
      title: 'Total Students',
      value: students.length,
      icon: MdPeople,
      color: 'bg-blue-500'
    },
    {
      title: 'Results Published',
      value: results.length,
      icon: MdAssignment,
      color: 'bg-green-500'
    },
    {
      title: 'Active Notices',
      value: notices.length,
      icon: MdNotifications,
      color: 'bg-yellow-500'
    }
  ]

  return (
    <div className="space-y-6 min-w-[768px]">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
                <div className={`p-3 rounded-full ${stat.color} text-white mr-4 flex-shrink-0`}>
                {(() => {
                  const Icon = stat.icon
                  return <Icon className="w-6 h-6" />
                })()}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.title}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-lg shadow p-6 overflow-x-auto">
        <h2 className="text-xl font-semibold mb-4">Recent Notices</h2>
        <div className="space-y-4">
          {notices.slice(0, 3).map(notice => (
            <div key={notice._id} className="border-b pb-4 last:border-b-0">
              <h3 className="font-medium text-gray-900">{notice.title}</h3>
              <p className="text-sm text-gray-600 break-words">{notice.content}</p>
              <p className="text-xs text-gray-500 mt-1">
                {new Date(notice.createdAt).toLocaleDateString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Dashboard

// import React from 'react'
// import { MdPeople, MdAssignment, MdNotifications } from 'react-icons/md'

// const Dashboard = ({ user, students, results, notices }) => {
//   const stats = [
//     {
//       title: 'Total Students',
//       value: students.length,
//       icon: MdPeople,
//       color: 'bg-blue-500'
//     },
//     {
//       title: 'Results Published',
//       value: results.length,
//       icon: MdAssignment,
//       color: 'bg-green-500'
//     },
//     {
//       title: 'Active Notices',
//       value: notices.length,
//       icon: MdNotifications,
//       color: 'bg-yellow-500'
//     }
//   ]

//   return (
//     <div className="space-y-6">
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
//         {stats.map((stat, index) => (
//           <div key={index} className="bg-white rounded-lg shadow p-6">
//             <div className="flex items-center">
//                 <div className={`p-3 rounded-full ${stat.color} text-white mr-4`}>
//                 {(() => {
//                   const Icon = stat.icon
//                   return <Icon className="w-6 h-6" />
//                 })()}
//               </div>
//               <div>
//                 <p className="text-sm font-medium text-gray-600">{stat.title}</p>
//                 <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
//               </div>
//             </div>
//           </div>
//         ))}
//       </div>

//       <div className="bg-white rounded-lg shadow p-6">
//         <h2 className="text-xl font-semibold mb-4">Recent Notices</h2>
//         <div className="space-y-4">
//           {notices.slice(0, 3).map(notice => (
//             <div key={notice.id} className="border-b pb-4 last:border-b-0">
//               <h3 className="font-medium text-gray-900">{notice.title}</h3>
//               <p className="text-sm text-gray-600">{notice.content}</p>
//               <p className="text-xs text-gray-500 mt-1">{notice.date}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Dashboard