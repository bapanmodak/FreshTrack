import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import mount from '../assets/bg.jpg';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import UseAuth from '../hooks/UseAuth';
import { AuthContext } from '../firebase/AuthContext/AuthContext';
import { toast, ToastContainer } from 'react-toastify';

const Register = () => {

    const [showPassword, setShowPassword] = useState(false)

    const { createUser, setUser, profileUpdate } = UseAuth();

    const navigate = useNavigate()


    const handleRegister = (e) => {
        e.preventDefault()
        const form = e.target;
        const formData = new FormData(form)
        const data = Object.fromEntries(formData.entries());
        const { email, password, name, photo } = data;

        // Create User
        createUser(email, password)
            .then(result => {
                const user = result.user;
                toast("register successful")
                navigate("/")
                profileUpdate({ displayName: name, photoURL: photo })
                    .then(() => {
                        setUser({ ...user, displayName: name, photoURL: photo })
                    })
                    .catch(error => {
                        toast(error.message)
                        setUser(user)
                    })
            })
            .catch(error => {
                toast(error)
            })
    }



    return (
        <div className='text-white bg-black min-h-screen flex justify-center items-center'
            style={{
                backgroundImage: `url(${mount})`,
                backgroundSize: 'cover', // পুরো div জুড়ে ইমেজটি দেখানোর জন্য
                backgroundPosition: 'center', // ইমেজটিকে মাঝখানে দেখানোর জন্য
                backgroundRepeat: 'no-repeat' // ইমেজটি যেন বারবার রিপিট না হয়
            }}
        >
            <div className="space-y-4 p-12 rounded border-gray-500 border-2 backdrop-blur-sm"
            >
                <h2 className='text-2xl md:text-4xl mb-12 text-primary font-bold text-center'>Create An Account!</h2>
                <form onSubmit={handleRegister} className="md:w-lg mx-auto space-y-8 ">
                    {/* name */}
                    <fieldset className='fieldset'>
                        <input required type="text" name="name" className='border-b-2 text-lg focus:outline-none pb-2' placeholder='Enter Your Name' />
                    </fieldset>
                    {/* email */}
                    <fieldset className='fieldset'>
                        <input required type="email" name="email" className='border-b-2 text-lg focus:outline-none pb-2' placeholder='Enter Your Email' defaultValue="bap@an.com" />
                    </fieldset>
                    {/* photo URL */}
                    <fieldset className='fieldset'>
                        <input required type="url" name="photo" className='border-b-2 text-lg focus:outline-none pb-2' placeholder='Enter Your Photo URL' />
                    </fieldset>
                    {/* password */}
                    <fieldset className='fieldset relative'>
                        <input required type={showPassword ? "text" : "password"} name="password" className='border-b-2 text-lg focus:outline-none pb-2' placeholder='Enter Your Password' />
                        <div className="absolute right-6 top-2" onClick={() => setShowPassword(!showPassword)}>
                            {
                                showPassword ? <FaEyeSlash size={22} /> : <FaEye size={22} />
                            }
                        </div>

                        {/*  */}
                        <div className="flex justify-between mt-2">
                            <div className="flex gap-2">
                                <input type="checkbox" className='w-4' />
                                <p>Agree and continue</p>
                            </div>
                            <Link className='underline'>Forget Password</Link>
                        </div>
                    </fieldset>


                    {/* submit */}
                    <input type="submit" value="Register" className='btn w-full bg-primary text-white text-lg' />

                </form>
                <p className='text-center text-lg'>Already you have an account <Link to="/login" className='text-blue-600 underline'>Login</Link></p>
            </div>
            <ToastContainer />
        </div>
    );
};

export default Register;