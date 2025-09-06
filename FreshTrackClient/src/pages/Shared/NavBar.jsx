import React, { useState } from 'react';
import "./navBar.css";
import logo from '../../assets/logo.png';
import { Link, NavLink, useNavigate } from 'react-router';
import { IoMenu } from 'react-icons/io5';
import { MdOutlineClose } from 'react-icons/md';
import UseAuth from '../../hooks/UseAuth';
import { toast, ToastContainer } from 'react-toastify';
import { Tooltip } from 'react-tooltip'
import 'react-tooltip/dist/react-tooltip.css'
import userIcon from '../../assets/user.svg';



const NavBar = ({ theme, setTheme }) => {

    const { user, logOut, setUser } = UseAuth();

    const [isOpen, setIsOpen] = useState(false)

    const navigate = useNavigate()

    const handleShowMenu = () => {
        setIsOpen(!isOpen)
    }

    // UPDATE PROFILE
    const handleProfile = () => {
        navigate("/MyProfile")
    }

    const links = <>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/fridge">Fridge</NavLink></li>

        {
            user && <>
                <li><NavLink to="addFood">Add Food</NavLink></li>
                <li><NavLink to="/myItems">My Items</NavLink></li>
            </>
        }
    </>

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark")
    }

    const handleSignOut = () => {
        logOut()
            .then(() => {
                setUser(null);
                toast("LogOut successful");
                navigate("/");
            })
            .catch(error => {
                toast(error)
            })
    }


    return (
        <div className='flex relative justify-between items-center p-4 lg:px-20 lg:py-6 '>
            {/* Logo */}
            <div className="hidden lg:flex items-center bg-gray-300 px-8 py-2 rounded-full">
                <img className='w-[60px]' src={logo} alt="" />
                <h1 className="text-primary text-2xl font-bold">Food Expiry Tracker</h1>
            </div>

            {/*  */}
            <div onClick={() => handleShowMenu(isOpen)} className="lg:hidden ">
                {
                    isOpen ? <MdOutlineClose size={28} /> : <IoMenu size={28} />
                }

                <div className="relative">
                    {
                        isOpen && <>
                            <ul className="absolute top-2 bg-gray-200 p-4 rounded shadow-lg z-40 space-y-2">
                                {links}
                            </ul>
                        </>
                    }
                </div>

            </div>

            {/* Nav Links */}
            <div className="hidden lg:flex bg-gray-300 px-8 py-1 rounded-full">
                <ul className="navbar flex gap-6 font-semibold text-base-200">
                    {links}
                </ul>
            </div>

            {/* Authentication buttons */}
            <div className="space-x-3 md:space-x-6 flex items-center md:bg-gray-300 md:px-8 md:py-4 rounded-full">
                <input onClick={toggleTheme} type="checkbox" defaultChecked className="toggle" />

                {
                    user ? <div className='flex gap-6'>
                        <img src={user?.photoURL || userIcon} onClick={handleProfile} className='w-[35px] h-[35px] rounded-full cursor-pointer' alt="" data-tooltip-id="my-tooltip" data-tooltip-content={user.displayName} />
                        <Tooltip id="my-tooltip" />
                        <button onClick={handleSignOut} className="px-4 py-2 bg-primary rounded text-base-100 lg:text-base-100 text-xs md:btn btn-primary">Sign Out</button>
                    </div> :
                        <>
                            <Link to="/login">
                                <button className="px-4 py-2 bg-primary rounded text-base-100 lg:text-base-100 text-xs md:btn btn-primary">LogIn</button>
                            </Link>
                            <Link to="/register">
                                <button className="px-4 py-2 bg-primary rounded text-base-100 lg:text-base-100 text-xs md:btn btn-primary">Register</button>
                            </Link>

                        </>
                }
            </div>
        </div>

    );
};

export default NavBar;