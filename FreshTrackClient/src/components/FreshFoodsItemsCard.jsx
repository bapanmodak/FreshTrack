import React from 'react';
import { FaTags, FaBoxes, FaCalendarAlt, FaUtensils } from 'react-icons/fa';
import { Link } from 'react-router';

const FreshFoodsItemsCard = ({ freshFood }) => {

    const { photoURL, foodTitle, category, quantity, expiryDate, _id } = freshFood;
    return (
        <div className="bg-white/80 rounded-2xl shadow-lg border border-gray-200 hover:border-green-500 hover:shadow-xl transform hover:scale-105 transition-all duration-300 ease-in-out overflow-hidden">
            <div className="relative">
                <img
                    src={photoURL}
                    alt={foodTitle}
                    className="w-full h-40 object-cover transition-transform duration-300 hover:scale-110"
                />
                <span className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full shadow">
                    Fresh
                </span>
            </div>

            <div className="p-4 space-y-2 text-sm">
                <h3 className="text-lg font-semibold text-gray-800 flex items-center gap-2">
                    <FaUtensils className="text-red-600" /> {foodTitle}
                </h3>
                <p className="text-gray-600 flex items-center gap-2">
                    <FaTags className="text-red-400" /> Category: {category}
                </p>
                <p className="text-gray-600 flex items-center gap-2">
                    <FaBoxes className="text-yellow-500" /> Quantity: {quantity}
                </p>
                <p className="text-red-600 font-medium flex items-center gap-2">
                    <FaCalendarAlt className="text-red-500" />
                    Expired on: {new Date(expiryDate).toLocaleDateString()}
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

export default FreshFoodsItemsCard;