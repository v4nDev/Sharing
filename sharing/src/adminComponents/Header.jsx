import React, {useState, useEffect} from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import clx from 'clsx'

//icons
import { IoMdHome } from "react-icons/io";
import { FaUsers } from "react-icons/fa";
import { IoReceipt } from "react-icons/io5";
import { MdLogout } from "react-icons/md";
function Header() {
    const navigate = useNavigate();
    const [isLogOut, setIsogout] = useState(false)
    const location = useLocation()
    const tabs = [
        {name: "Home", icon: <IoMdHome size={25}/>, link: "/admin-dashboard"},
        {name: "Members", icon: <FaUsers size={25}/>, link: "/members"},
        {name: "Bills",icon: <IoReceipt size={25}/>, link: "/bills"},
    ]

    //Handle Logout
    const logout = () => {
        navigate("/")
    }
  return (
    <header className='bg-gray-800 w-full py-2 px-2 flex flex-col justify-center items-center'>
        <div className='w-full flex justify-between items-center'>
            <span className='text-xl text-gray-200 font-semibold'>Logged in as Admin</span>
            <button type='button' className='py-1 px-4 bg-gray-500 rounded-sm  focus:bg-gray-700 hover:bg-gray-700' onClick={logout}><MdLogout size={25} color='white'/></button>
        </div>
        <div className='w-full  flex justify-start gap-2 p-2 mt-2 items-center'>
            {tabs.map((tab, index) => (
                <button 
                key={index}
                onClick={() => navigate(tab.link)}
                className={clx('w-full py-2  text-white rounded-sm p-1 flex flex-row justify-center items-center gap-2', location.pathname === tab.link ? "bg-gray-900" : "")}>
                {tab.icon} {tab.name}</button>
            ))}
        </div>
    </header>
  )
}

export default Header
