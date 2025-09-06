import React from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';
import NavBar from './Shared/NavBar';
import Footer from './Shared/Footer';

const ErrorPage = () => {
    return (
        <div className="flex flex-col min-h-screen bg-gray-100">
            <NavBar />

            <motion.div
                className="flex-grow flex flex-col items-center justify-center text-center px-4"
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: 'easeOut' }}
            >
                <motion.h1
                    className="text-7xl font-bold text-blue-700 mb-4"
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                >
                    404
                </motion.h1>

                <motion.p
                    className="text-2xl text-gray-600 mb-2"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                >
                    Page Not Found
                </motion.p>

                <motion.p
                    className="text-gray-500 mb-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                >
                    The page you're looking for doesn't exist.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                >
                    <Link
                        to="/"
                        className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition duration-300"
                    >
                        Go to Homepage
                    </Link>
                </motion.div>
            </motion.div>

            <Footer />
        </div>
    );
};

export default ErrorPage;
