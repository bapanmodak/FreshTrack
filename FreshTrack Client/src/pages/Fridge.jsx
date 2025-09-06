import React, { useEffect, useState } from 'react';
import FridgeCard from '../components/FridgeCard';
import axios from 'axios';
import { LucideFilter } from 'lucide-react';
import UseAuth from '../hooks/UseAuth';
import LoadingSpinner from './Shared/LoadingSpinner';

const Fridge = () => {

    const { loading } = UseAuth()

    const [allFoods, setAllFoods] = useState([]);
    const [filteredFoods, setFilteredFoods] = useState([]);
    const [open, setOpen] = useState(false); // dropdown toggle

    useEffect(() => {
        axios.get("https://food-expiry-tracker-system-server-six.vercel.app/foods")
            .then(res => {
                setAllFoods(res.data)
                setFilteredFoods(res.data)
            })
    }, []);

    const handleSearch = (e) => {
        e.preventDefault();
        const search = e.target.search.value.toLowerCase().trim();

        if (!search) {
            setFilteredFoods(allFoods);
            return;
        }

        const result = allFoods.filter(item =>
            item.foodTitle.toLowerCase().includes(search)
        );
        setFilteredFoods(result);
    };

    const handleFilter = (category) => {
        if (category === "allFoods") {
            setFilteredFoods(allFoods);
        } else {
            const filtered = allFoods.filter(item => item.category === category);
            setFilteredFoods(filtered);
        }
        setOpen(false);
    };

    const categories = [
        "All Foods", "Vegetables", "Grains & Pulses", "Meat", "Fish",
        "Beverages", "Snacks", "Cooking Ingredients", "Frozen Foods"
    ];

    if (loading) {
        return <LoadingSpinner />
    }

    return (
        <div className="">
            <div className="mx-6 md:mx-18 mb-4 md:mb-8 mt-6 md:mt-8 flex justify-between items-center">
                <h1 className="text-2xl md:text-4xl font-bold ">See All Foods</h1>

                {/* search */}
                <div className="flex items-center">
                    <form onSubmit={handleSearch} className="flex items-center">
                        <input
                            type="search"
                            name="search"
                            placeholder='Search width title'
                            className='rounded-l-2xl h-[40px] w-[150px] md:w-auto my-6 px-3 border-2 border-primary focus:outline-none'
                        />
                        <input
                            type="submit"
                            value="Search"
                            className='btn btn-primary text-base-100 h-[40px] rounded-r-2xl rounded-l-none '
                        />
                    </form>

                    {/* Filter dropdown by icon */}
                    <div className="relative ml-4">
                        <div
                            onClick={() => setOpen(!open)}
                            className="flex gap-2 items-center cursor-pointer"
                        >
                            <LucideFilter size={30} className="text-primary " />
                        </div>

                        {open && (
                            <ul className="absolute right-0 mt-2 bg-gray-200 border-green-400 shadow-xl rounded-xl z-10 p-2 w-52 border">
                                {categories.map((category, index) => (
                                    <li
                                        key={index}
                                        className="px-4 py-2  hover:bg-base-100 cursor-pointer rounded-md text-primary"
                                        onClick={() => handleFilter(category === "All Foods" ? "allFoods" : category)}
                                    >
                                        {category}
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-12 mb-8'>
                {
                    filteredFoods.length > 0 ? (
                        filteredFoods.map(card => <FridgeCard key={card._id} card={card} />)
                    ) : (
                        <p className="flex justify-center items-center min-h-[60vh] text-center col-span-3 text-red-500 font-semibold text-xl md:text-3xl">
                            No food found!
                        </p>
                    )
                }
            </div>
        </div>
    );
};

export default Fridge;
