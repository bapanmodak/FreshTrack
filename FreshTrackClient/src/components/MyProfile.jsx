import React from 'react';
import UseAuth from '../hooks/UseAuth';
import { toast } from 'react-toastify';

const MyProfile = () => {
    const { profileUpdate, user, setUser } = UseAuth();

    const handleUpdate = (e) => {
        e.preventDefault();
        const form = e.target;

        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        const { name, photoURL, } = data;

        profileUpdate({ displayName: name, photoURL })
            .then(() => {
                setUser({
                    ...user,
                    displayName: name,
                    photoURL,
                });
                toast.success("Profile updated successfully!");
                form.reset();
            })
            .catch(error => {
                toast.error("Failed to update: " + error.message);
            });
    };

    return (
        <div className='mx-6 md:mx-12'>
            <h1 className="text-2xl md:text-4xl font-bold text-center py-6 md:py-12 text-blue-700">Update Your Profile</h1>

            <form onSubmit={handleUpdate} className="bg-white shadow-xl rounded-2xl p-8 max-w-2xl mx-auto space-y-6">
                <div>
                    <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                    <input
                        type="text"
                        name="name"
                        defaultValue={user?.displayName || ""}
                        placeholder="Your Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-2">Email</label>
                    <input
                        type="email"
                        name="email"
                        value={user?.email || ""}
                        readOnly
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100 cursor-not-allowed"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-2">Photo URL</label>
                    <input
                        type="url"
                        name="photoURL"
                        defaultValue={user?.photoURL || ""}
                        placeholder="Link to your photo"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-medium mb-2">Bio</label>
                    <textarea
                        name="bio"
                        placeholder="Short description about you"
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
                    ></textarea>
                </div>

                <div className="text-center">
                    <button
                        type="submit"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors duration-300"
                    >
                        Update Profile
                    </button>
                </div>
            </form>
        </div>
    );
};

export default MyProfile;
