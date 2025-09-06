import React from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const UpdateDetails = ({ item, onClose, updateItemInState }) => {
    const { _id, foodTitle, category, quantity, expiryDate, photoURL, description } = item;

    const handleUpdate = (e) => {
        e.preventDefault();
        const form = e.target;
        const formData = new FormData(form);
        const updatedData = Object.fromEntries(formData.entries());

        axios.put(`https://food-expiry-tracker-system-server-six.vercel.app/foods/${_id}`, updatedData, {
            withCredentials: true
        })
            .then((res) => {
                if (res.data.modifiedCount > 0) {
                    toast.success("Updated successfully!");
                    updateItemInState({ ...item, ...updatedData });
                    onClose(); // close modal
                }
            })
            .catch(() => {
                toast.error("Update failed!");
            });
    };

    return (
        <div className="p-6 bg-black rounded-lg">
            <h2 className="text-xl font-bold mb-4 text-center text-indigo-700">Update Item</h2>
            <form onSubmit={handleUpdate} className="space-y-4">
                <input name="foodTitle" defaultValue={foodTitle} required className="w-full p-2 border rounded" placeholder="Food Title" />

                <select name="category" defaultValue={category} required className="w-full p-2 border rounded">
                    <option value="Vegetables">Vegetables</option>
                    <option value="Meat">Meat</option>
                    <option value="Fish">Fish</option>
                    <option value="Snacks">Snacks</option>
                    <option value="Beverages">Beverages</option>
                </select>

                <input type="number" name="quantity" defaultValue={quantity} required className="w-full p-2 border rounded" />
                <input type="date" name="expiryDate" defaultValue={expiryDate?.split('T')[0]} required className="w-full p-2 border rounded" />
                <input type="url" name="photoURL" defaultValue={photoURL} required className="w-full p-2 border rounded" />
                <textarea name="description" defaultValue={description} className="w-full p-2 border rounded" placeholder="Description (optional)" />

                <div className="flex justify-between gap-4 mt-4">
                    <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">Update</button>
                    <button type="button" onClick={onClose} className="bg-gray-300 px-4 py-2 rounded">Cancel</button>
                </div>
            </form>
        </div>
    );
};

export default UpdateDetails;
