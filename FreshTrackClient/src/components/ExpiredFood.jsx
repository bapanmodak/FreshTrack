import React from 'react';
import { useEffect } from 'react';
import { useState } from 'react';
import ExpiredFoodDetails from './ExpiredFoodDetails';
import CountUp from 'react-countup';

const ExpiredFood = () => {
    const [expiredFoods, setExpiredFoods] = useState([])

    useEffect(() => {
        fetch("https://food-expiry-tracker-system-server-six.vercel.app/expired")
            .then(res => res.json())
            .then(data => setExpiredFoods(data))
    }, []);

    return (
        <div>
            <h1 className="text-2xl md:text-4xl font-bold text-center">Expired Foods</h1>
            <CountUp
                start={0}
                end={expiredFoods.length}
                duration={4}
                decimal=","
                prefix="Total "
                suffix=" items expired"
                className='text-center block mt-2 text-md md:text-xl text-red-500'
            >
            </CountUp>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-12 px-6 lg:px-12 py-6 lg:py-12">
                {
                    expiredFoods.map(expiredFood => <ExpiredFoodDetails
                        key={expiredFood._id}
                        expiredFood={expiredFood}
                    >
                    </ExpiredFoodDetails>)
                }
            </div>
        </div>
    );
};

export default ExpiredFood;