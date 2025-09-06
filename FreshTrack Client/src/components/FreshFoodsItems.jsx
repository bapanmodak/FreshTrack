import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import FreshFoodsItemsCard from './FreshFoodsItemsCard';
import CountUp from 'react-countup';

const FreshFoodsItems = () => {
    const [freshFoods, setFreshFoods] = useState([]);

    useEffect(() => {
        fetch("https://food-expiry-tracker-system-server-six.vercel.app/freshFoods")
            .then(res => res.json())
            .then(data => setFreshFoods(data))
    }, []);

    return (
        <div>
            <h1 className="text-2xl md:text-4xl font-bold text-center"> Fresh Foods</h1>
            <CountUp
                start={0}
                end={freshFoods.length}
                duration={4}
                decimal=","
                prefix="Fully fresh "
                suffix=" items"
                className='text-center block mt-2 text-md md:text-xl text-red-500'
            >
            </CountUp>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-12 px-6 lg:px-12 py-6 lg:py-12">
                {
                    freshFoods.map(freshFood => <FreshFoodsItemsCard
                        key={freshFood._id}
                        freshFood={freshFood}>

                    </FreshFoodsItemsCard>)
                }
            </div>
        </div>
    );
};

export default FreshFoodsItems;