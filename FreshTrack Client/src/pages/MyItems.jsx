// MyItems.jsx
import React, { useEffect, useState } from 'react';
import MyItemsDetails from '../components/MyItemsDetails';
import axios from 'axios';
import Swal from 'sweetalert2';
import UseAuth from '../hooks/UseAuth';

const MyItems = () => {
    const { user } = UseAuth();
    const [post, setPost] = useState([]);

    useEffect(() => {
        if (user?.email) {
            axios.get(`https://food-expiry-tracker-system-server-six.vercel.app/foodsByUser?email=${user.email}`, {
                withCredentials: true
            })
                .then(res => setPost(res.data))
                .catch(error => console.log(error));
        }
    }, [user]);


    const handleDelate = (id) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete(`https://food-expiry-tracker-system-server-six.vercel.app/foods/${id}`, {
                    withCredentials: true
                })
                    .then(res => {
                        if (res.data.deletedCount > 0) {
                            const remaining = post.filter(item => item._id !== id);
                            setPost(remaining);
                            Swal.fire("Deleted!", "Your item has been deleted.", "success");
                        }
                    });
            }
        });
    };

    const updateItemInState = (updatedItem) => {
        const updatedPost = post.map(item =>
            item._id === updatedItem._id ? updatedItem : item
        );
        setPost(updatedPost);
    };

    return (
        <div className="p-4">
            <h2 className="text-2xl font-bold mb-4">My Food Items</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full border border-gray-300 text-sm text-left">
                    <thead>
                        <tr className="bg-gray-100 text-center *:border *:px-4 *:py-2">
                            <th>SL No.</th>
                            <th>Title</th>
                            <th>Category</th>
                            <th>Quantity</th>
                            <th>Expiry Date</th>
                            <th>Update</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {post.map((singleItem, index) => (
                            <MyItemsDetails
                                key={singleItem._id}
                                singleItem={singleItem}
                                index={index}
                                handleDelate={handleDelate}
                                updateItemInState={updateItemInState}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default MyItems;
