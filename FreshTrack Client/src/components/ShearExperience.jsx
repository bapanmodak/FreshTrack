import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { motion } from 'framer-motion'; // ✅ Framer Motion import

const ShearExperience = () => {
    const [comments, setComments] = useState([]);

    useEffect(() => {
        const storedComments = localStorage.getItem("comments");
        if (storedComments) {
            setComments(JSON.parse(storedComments));
        }
    }, []);

    // Submit handler
    const handleSubmit = (e) => {
        e.preventDefault();
        const comment = e.target.comment.value;

        axios.post("https://food-expiry-tracker-system-server-six.vercel.app/comments", { comment })
            .then(res => {
                const newComment = res.data;
                const updatedComments = [...comments, newComment];
                setComments(updatedComments);
                localStorage.setItem("comments", JSON.stringify(updatedComments));
                toast.success("Comment submitted!");
                e.target.reset();
            })
            .catch(error => {
                toast.error("Failed to submit comment.");
                toast(error.message);
            });
    };

    return (
        <motion.div
            className="mx-4 md:mx-12 p-6 md:p-10 bg-gray-100 rounded-2xl my-6 shadow-md"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
        >
            <h1 className="text-2xl font-bold text-center mb-6 text-blue-700">Share Your Experience</h1>

            <div className="md:flex gap-10">
                {/* Form */}
                <form onSubmit={handleSubmit} className="flex-1 mb-6 md:mb-0">
                    <textarea
                        name="comment"
                        rows="5"
                        placeholder="Write your comment..."
                        className="w-full border-2 border-green-500 rounded-xl p-4 text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-400"
                        required
                    />
                    <button
                        type="submit"
                        className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition duration-200"
                    >
                        Submit
                    </button>
                </form>

                {/* Comments List */}
                <div className="flex-1 h-[250px] overflow-y-auto bg-white p-4 rounded-xl shadow-inner">
                    <h2 className="text-lg font-semibold mb-4 text-gray-700">All Comments:</h2>
                    <div className="space-y-2">
                        {comments.length > 0 ? (
                            comments.map((singleComment, i) => (
                                <p
                                    key={i}
                                    className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg shadow"
                                >
                                    {singleComment.comment}
                                </p>
                            ))
                        ) : (
                            <p className="text-gray-500 italic">No comments yet.</p>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default ShearExperience;
