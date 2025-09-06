import axios from 'axios';
import React from 'react';
import { useNavigate } from 'react-router';
import { toast } from 'react-toastify';
import UseAuth from '../hooks/UseAuth';

const AddFoodsPage = () => {

    const { user } = UseAuth();

    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const form = e.target;
        const formData = new FormData(form);
        const data = Object.fromEntries(formData.entries());

        data.postDate = new Date().toISOString().split('T')[0];

        axios.post("https://food-expiry-tracker-system-server-six.vercel.app/foods", data, {
            withCredentials: true
        })
            .then(() => {
                toast("Your data has been submitted")
                navigate("/myItems")
            })
            .catch(error => {
                toast(error);
            })
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-50 to-purple-100 py-8 px-4 flex flex-col justify-center items-center">
            <div className="bg-white p-6 sm:p-8 md:p-10 rounded-xl shadow-2xl w-full max-w-2xl">
                <h1 className="text-3xl sm:text-4xl font-bold text-center text-indigo-700 mb-8">
                    Add New Food Item
                </h1>

                <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Food Title */}
                    <div>
                        <label htmlFor="foodTitle" className="block text-sm font-medium text-gray-700 mb-1">
                            Food Name <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            name="foodTitle"
                            required
                            className="mt-1 block w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm hover:border-indigo-400"
                            placeholder="e.g., Apple, Milk, Rice"
                        />
                    </div>

                    {/* Category */}
                    <div>
                        <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">
                            Category <span className="text-red-500">*</span>
                        </label>
                        <select
                            required
                            name='category'
                            className="mt-1 block w-full px-4 py-2.5 border border-gray-300 bg-white rounded-lg shadow-sm sm:text-sm hover:border-indigo-400"
                        >

                            <option disabled={true}>Choose one</option>
                            <option value="Vegetables">Vegetables</option>
                            <option value="Grains & Pulses">Grains & Pulses</option>
                            <option value="Meat">Meat</option>
                            <option value="Fish">Fish</option>
                            <option value="Beverages">Beverages</option>
                            <option value="Snacks">Snacks</option>
                            <option value="Cooking Ingredients">Cooking Ingredients</option>
                            <option value="Frozen Foods">Frozen Foods</option>

                        </select>
                    </div>

                    {/* Quantity */}
                    <div>
                        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-1">
                            Quantity <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="number"
                            name="quantity"
                            placeholder="Enter a number"
                            className="block w-full appearance-none [-moz-appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none border p-2 rounded"
                        />

                    </div>

                    {/* Expiry Date */}
                    <div>
                        <label htmlFor="expiryDate" className="block text-sm font-medium text-gray-700 mb-1">
                            Expiry Date <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="date"
                            name='expiryDate'
                            required
                            min={new Date().toISOString().split('T')[0]}
                            className="mt-1 block w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm  sm:text-sm  hover:border-indigo-400"
                        />
                    </div>

                    {/* Photo URL */}
                    <div>
                        <label htmlFor="photoURL" className="block text-sm font-medium text-gray-700 mb-1">
                            Food Image URL <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="url"
                            name="photoURL"
                            required
                            className="mt-1 block w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm  sm:text-sm  hover:border-indigo-400"
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>
                    {/* Email */}
                    <div>
                        <label htmlFor="photoURL" className="block text-sm font-medium text-gray-700 mb-1">
                            Email <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="email"
                            name="email"
                            required
                            value={user.email}
                            className="mt-1 block w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm  sm:text-sm  hover:border-indigo-400"
                            placeholder="bapan2311@gmail.com"
                        />
                    </div>



                    {/* Description */}
                    <div>
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>
                        <textarea
                            name="description"
                            rows="4"
                            className="mt-1 block w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm  sm:text-sm hover:border-indigo-400"
                            placeholder="Details about the food item (optional)"
                        ></textarea>
                    </div>

                    {/* Submit Button */}
                    <div>
                        <button
                            type="submit"
                            className="w-full flex justify-center py-3 px-4 border  rounded-lg shadow-sm text-base font-medium text-white bg-indigo-600 hover:bg-indigo-700"
                        >
                            Add Food Item
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddFoodsPage;