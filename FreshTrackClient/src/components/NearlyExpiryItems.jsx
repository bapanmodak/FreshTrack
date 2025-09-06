import React from 'react';
import NearlyExpiryItemsCard from './NearlyExpiryItemsCard';
import CountUp from 'react-countup';

const NearlyExpiryItems = ({ data }) => {




    return (
        <div className="">
            <h1 className='text-2xl lg:text-4xl text-center font-bold mt-6 lg:mt-12'>Nearly expiry items</h1>
            <CountUp
                start={0}
                end={data.length}
                duration={4}
                // separator=" "
                // decimals={4}
                decimal=","
                prefix="Nearly expire "
                suffix=" items"
                className='text-center block mt-2 text-md md:text-xl text-red-500'
            >
            </CountUp>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-12 px-6 lg:px-12 py-6 lg:py-12'>
                {
                    data.map(item => <NearlyExpiryItemsCard
                        item={item}
                        key={item._id}
                    ></NearlyExpiryItemsCard>)
                }
            </div>
        </div>
    );
};

export default NearlyExpiryItems;