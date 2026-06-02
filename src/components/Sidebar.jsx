import React from 'react'
import { NavLink } from 'react-router-dom'
import { sidebarItems } from '../data/data'
export default function Sidebar() {
  return (
    <div className='w-64 h-screen bg-gray-800 text-white flex flex-col'>
        <div className='p-4 text-2xl font-bold border-b border-gray-700'>
            EduAdmin
        </div>
      <ul className='flex-1 p-4 space-y-2'>
        {sidebarItems.map((item) =>{
            const Icon = item.icon;
            return(
              <li key={item.path}>
                <NavLink to={item.path}
                  className={({ isActive }) => `flex items-center p-2 rounded hover:bg-gray-700 ${isActive ? 'bg-gray-700' : ''}` }
                > 
                   <Icon size={20} />
                  <span className='ml-2'>{item.title}</span> 
                </NavLink>
              </li>
            )
        })}
      </ul>
    </div>
  )
}
