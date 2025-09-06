import React from 'react';
import { FaTags, FaBoxes, FaCalendarAlt, FaUtensils } from 'react-icons/fa';
import { Link } from 'react-router';

const NearlyExpiryItemsCard = ({ item }) => {
    const { photoURL, foodTitle, category, quantity, expiryDate, _id } = item;

    return (
        <div className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-gray-200 hover:border-green-500 hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-in-out overflow-hidden">
            <div className="overflow-hidden relative">
                <img
                    src={photoURL}
                    alt={foodTitle}
                    className="w-full h-44 object-cover transition-transform duration-300 hover:scale-110"
                />
                <div className="absolute top-2 right-2 bg-green-600 text-white text-xs px-2 py-1 rounded-full shadow">
                    Expiring Soon
                </div>
            </div>

            <div className="p-4 space-y-2">
                <h3 className="text-xl font-bold text-gray-800 flex items-center gap-2">
                    <FaUtensils className="text-green-600" /> {foodTitle}
                </h3>
                <p className="text-sm text-gray-600 flex items-center gap-2">
                    <FaTags className="text-green-500" /> Category: {category}
                </p>
                <p className="text-sm text-gray-600 flex items-center gap-2">
                    <FaBoxes className="text-yellow-500" /> Quantity: {quantity}
                </p>
                <p className="text-sm text-red-600 font-medium flex items-center gap-2">
                    <FaCalendarAlt className="text-red-500" />
                    Expiry: {new Date(expiryDate).toLocaleDateString()}
                </p>
                <Link to={`/detailsPage/${_id}`}>
                    <button className="w-full mt-3 bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white py-2 rounded-md font-medium flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-md hover:shadow-green-400/50">
                        See Details
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default NearlyExpiryItemsCard;
