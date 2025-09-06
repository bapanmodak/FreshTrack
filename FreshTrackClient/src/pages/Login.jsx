import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import mount from '../assets/bg.jpg';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import UseAuth from '../hooks/UseAuth';
import { AuthContext } from '../firebase/AuthContext/AuthContext';
import { toast, ToastContainer } from 'react-toastify';
import { FcGoogle } from 'react-icons/fc';
import Google from './Shared/socialLogin/Google';

const Login = () => {

    const [showPassword, setShowPassword] = useState(false)

    const { signIn, setUser, googlePopUp } = UseAuth();

    const navigate = useNavigate()

    const handleSignIn = (e) => {
        e.preventDefault();
        const form = e.target;
        const email = form.email.value;
        const password = form.password.value;

        // Sign In / Login
        signIn(email, password)
            .then(result => {
                const user = (result.user);
                setUser(user)
                toast("Login successful")
                navigate("/");
            })
            .catch(error => {
                toast(error.message);
            })
    }

    // SignIn with google
    const handleGoogleSignIn = () => {
        googlePopUp()
            .then(result => {
                const user = result.user;
                setUser(user)
                toast("Login successful")
                navigate("/")
            })
            .catch(error => {
                toast(error);
            })
    }

    return (
        <div className='text-white bg-black min-h-screen flex justify-center items-center'
            style={{
                backgroundImage: `url(${mount})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundRepeat: 'no-repeat'
            }}
        >
            <div className="space-y-4 p-12 rounded border-gray-500 border-2 backdrop-blur-sm"
            >
                <h2 className='text-2xl md:text-4xl mb-12 text-primary font-bold text-center'>Welcome Back!</h2>
                <form onSubmit={handleSignIn} className="md:w-md mx-auto space-y-8 ">

                    {/* email */}
                    <fieldset className='fieldset'>
                        <input type="email" name="email" className='border-b-2 text-lg focus:outline-none pb-2' placeholder='Enter Your Email' defaultValue="bap@an.com" />
                    </fieldset>

                    {/* password */}
                    <fieldset className='fieldset relative'>
                        <input type={showPassword ? "text" : "password"} name="password" className='border-b-2 text-lg focus:outline-none pb-2' placeholder='Enter Your Password' />
                        <div className="absolute right-6 top-2" onClick={() => setShowPassword(!showPassword)}>
                            {
                                showPassword ? <FaEyeSlash size={22} /> : <FaEye size={22} />
                            }
                        </div>

                    </fieldset>

                    {/* agree and forget password  */}
                    <fieldset>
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

                {/* redirect to the Register page  */}
                <p className='text-center text-lg mt-6'>You don't have an account ? <Link to="/register" className='text-blue-600 underline'>Register</Link></p>

                {/* google SignIn */}
                <div onClick={handleGoogleSignIn} className="flex gap-2 items-center text-lg justify-center bg-white rounded-2xl text-black py-2 cursor-pointer">
                    <FcGoogle size={22} />
                    <p>Login with Google</p>
                </div>
                {/* <div onClick={handleGoogleSignIn} className="">

                    <Google></Google>
                </div> */}
            </div>
        </div>
    );
};

export default Login;