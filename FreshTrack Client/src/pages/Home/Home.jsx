import React, { Suspense } from 'react';
import Banner from '../../components/Banner/Banner';
import NearlyExpiryItems from '../../components/NearlyExpiryItems';
import { useLoaderData } from 'react-router';
import ExpiredFood from '../../components/ExpiredFood';
import FreshFoodsItems from '../../components/FreshFoodsItems';
import ShearExperience from '../../components/ShearExperience';
import LoadingSpinner from '../Shared/LoadingSpinner';
import UseAuth from '../../hooks/UseAuth';

const Home = () => {

    const data = useLoaderData()
    const { loading } = UseAuth()

    if (loading) {
        return <LoadingSpinner />
    }

    return (
        <div>
            {/* Banner */}
            <Banner />

            {/* Nearly expire foods */}
            <Suspense fallback={<LoadingSpinner />}>
                <NearlyExpiryItems data={data}></NearlyExpiryItems>
            </Suspense>

            {/* Fresh foods */}
            <Suspense fallback={<LoadingSpinner />}>
                <FreshFoodsItems />
            </Suspense>

            {/* Expire foods */}
            <Suspense fallback={<LoadingSpinner />}>
                <ExpiredFood></ExpiredFood>
            </Suspense>

            {/* Shear experience */}
            <Suspense fallback={<LoadingSpinner />}>
                <ShearExperience />
            </Suspense>
        </div>
    );
};

export default Home;