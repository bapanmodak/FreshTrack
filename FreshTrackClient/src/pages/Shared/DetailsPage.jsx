import React, { useEffect, useState } from 'react';
import { FaTags, FaBoxes, FaCalendarAlt, FaUtensils } from 'react-icons/fa';
import { useParams } from 'react-router';
import UseAuth from '../../hooks/UseAuth';
import axios from 'axios';

const DetailsPage = () => {
    const { id } = useParams();
    const { user } = UseAuth();

    const [food, setFood] = useState(null);
    const [addNotes, setAddNotes] = useState([]);
    const [remainingTime, setRemainingTime] = useState(null);

    useEffect(() => {
        axios.get(`https://food-expiry-tracker-system-server-six.vercel.app/foods/${id}`)
            .then(res => {
                setFood(res.data);
                setAddNotes(res.data.notes || []);
            })
            .catch(err => console.error("Fetch error:", err));
    }, [id]);

    // Countdown logic
    useEffect(() => {
        if (!food?.expiryDate) return;

        const updateCountdown = () => {
            const total = new Date(food.expiryDate) - new Date();
            if (total <= 0) {
                setRemainingTime({ expired: true });
            } else {
                const seconds = Math.floor((total / 1000) % 60);
                const minutes = Math.floor((total / 1000 / 60) % 60);
                const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
                const days = Math.floor(total / (1000 * 60 * 60 * 24));
                setRemainingTime({
                    expired: false,
                    days,
                    hours,
                    minutes,
                    seconds
                });
            }
        };

        updateCountdown();
        const timer = setInterval(updateCountdown, 1000);
        return () => clearInterval(timer);
    }, [food]);

    const handleAddNote = async (e) => {
        e.preventDefault();
        const addNote = e.target.addNote.value;
        if (!addNote.trim()) return;

        const newNote = {
            text: addNote,
            date: new Date().toISOString(),
            author: user.email
        };

        try {
            const result = await axios.patch(`https://food-expiry-tracker-system-server-six.vercel.app/addNote/${id}`, { note: newNote }, { withCredentials: true });
            if (result.data.modifiedCount > 0) {
                setAddNotes(prev => [...prev, newNote]);
                e.target.reset();
            }
        } catch (err) {
            console.error("Note add error:", err);
        }
    };

    if (!food) return <p className="text-center mt-10">Loading...</p>;

    const { photoURL, foodTitle, category, quantity, expiryDate, description, email } = food;

    return (
        <div className="min-h-screen flex flex-col gap-6 md:gap-12 items-center justify-center bg-gradient-to-br from-green-50 to-white px-4 py-10">
            <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl p-6 md:p-10">
                {/* Image */}
                <div className="relative overflow-hidden rounded-2xl shadow-md">
                    <img
                        src={photoURL}
                        alt={foodTitle}
                        className="w-full h-64 object-cover"
                    />
                </div>

                {/* Info Section */}
                <div className="mt-6 space-y-3">
                    <h2 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                        <FaUtensils className="text-green-600" /> {foodTitle}
                    </h2>
                    <p className="flex items-center gap-2 text-gray-600">
                        <FaTags className="text-green-500" /> Category: {category}
                    </p>
                    <p className="flex items-center gap-2 text-gray-600">
                        <FaBoxes className="text-yellow-500" /> Quantity: {quantity}
                    </p>
                    <p className="flex items-center gap-2 text-red-600 font-medium">
                        <FaCalendarAlt className="text-red-500" /> Expiry: {new Date(expiryDate).toLocaleDateString()}
                    </p>

                    {/* Countdown */}
                    {remainingTime && (
                        <p className={`font-semibold mt-1 ${remainingTime.expired ? "text-red-600" : "text-blue-600"}`}>
                            {remainingTime.expired
                                ? "⚠️ This food item has expired."
                                : `⏳ Time left: ${remainingTime.days}d ${remainingTime.hours}h ${remainingTime.minutes}m ${remainingTime.seconds}s`}
                        </p>
                    )}

                    {description && (
                        <p className="mt-2 text-gray-700"><strong>Description:</strong> {description}</p>
                    )}
                </div>
            </div>

            {/* Add Note */}
            <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl p-6 md:p-10">
                <form onSubmit={handleAddNote}>
                    <textarea
                        name="addNote"
                        rows="5"
                        className="border-green-500 border-2 rounded-2xl w-full p-4 text-blue-500"
                        disabled={user?.email !== email}
                        placeholder="Write your note here..."
                    ></textarea>
                    <input
                        type="submit"
                        value="Add Note"
                        className="btn btn-primary text-white mt-2"
                        disabled={user?.email !== email}
                    />
                </form>
            </div>

            {/* Notes Display */}
            <div className="max-w-3xl w-full bg-white rounded-3xl shadow-2xl p-6 md:p-10">
                <h3 className="text-xl font-semibold mb-3 text-green-700">Notes</h3>
                {addNotes.length === 0 ? (
                    <p className="text-gray-500">No notes added yet.</p>
                ) : (
                    <ul className="list-disc pl-5 space-y-3">
                        {addNotes.map((note, index) => (
                            <li key={index} className="text-gray-800">
                                <p>{note.text}</p>
                                <small className="text-sm text-gray-400">
                                    by {note.author} on {new Date(note.date).toLocaleString()}
                                </small>
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        </div>
    );
};

export default DetailsPage;
