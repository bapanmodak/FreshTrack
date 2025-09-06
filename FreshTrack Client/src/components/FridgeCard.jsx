import React from 'react';
import { Link } from 'react-router';

const FridgeCard = ({ card }) => {

    const { photoURL, foodTitle, category, quantity, expiryDate, _id } = card;
    const isExpired = new Date(expiryDate) < new Date();

    return (
        <div className="relative bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 w-full max-w-sm mx-auto overflow-hidden">
            {/* Expired Badge */}
            {isExpired && (
                <div className="absolute top-3 right-3 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow">
                    Expired
                </div>
            )}
            <img
                src={photoURL}
                alt={foodTitle}
                className="w-full h-48 object-cover"
            />

            <div className="p-5 space-y-3">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-800">{foodTitle}</h2>
                    <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                        {category}
                    </span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600">
                    <p><span className="font-medium">Qty:</span> {quantity}</p>
                    <p><span className="font-medium">Expiry date :</span> {new Date(expiryDate).toLocaleDateString()}</p>
                </div>

                <Link to={`/detailsPage/${_id}`}>
                    <button className="w-full py-2 rounded-lg bg-gradient-to-r from-green-400 to-green-600 text-white font-semibold hover:from-green-500 hover:to-green-700 transition-all duration-200">
                        See More
                    </button></Link>
            </div>
        </div>
    );
};

export default FridgeCard;
