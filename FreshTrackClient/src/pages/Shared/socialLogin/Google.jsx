import React from 'react';
import { FcGoogle } from 'react-icons/fc';

const Google = () => {
    return (
        <div className="flex gap-2 items-center text-lg justify-center bg-white rounded-2xl text-black py-2 cursor-pointer">
            <FcGoogle size={22} />
            <p>Login with Google</p>
        </div>
    );
};

export default Google;