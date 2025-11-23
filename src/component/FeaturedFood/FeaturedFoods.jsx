import { useQuery } from '@tanstack/react-query';
import React from 'react';
import FeaturedFood from './FeaturedFood';
import { Link } from 'react-router';
import { motion } from 'motion/react';

const FeaturedFoods = () => {

    const { isPending, isError, error, data } = useQuery({
        queryKey: ['featuredFood'],
        queryFn: async () => {
            const res = await fetch('https://food-donet-server.vercel.app/featuredFoods');
            return res.json()
        }
    })

    if (isError) {
        return <p className="text-center text-red-500 py-10">Error: {error.message}</p>
    }

    if (isPending) {
        return (
            <div className="flex justify-center items-center h-64">
                <span className="loading loading-spinner loading-lg text-success"></span>
            </div>
        )
    }

    return (
        <div className='w-full bg-gradient-to-b from-gray-50 to-gray-100 py-20'>
            <div className='responsive'>
                <div className='text-center max-w-3xl mx-auto mb-16'>
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className='font-bold text-4xl md:text-5xl text-[#2E7D32] mb-4'
                    >
                        Featured Foods
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className='text-gray-600 text-lg leading-relaxed'
                    >
                        Discover the most abundant food items shared by our generous community.
                        Enjoy fresh, high-quantity meals available for pickup - first come, first served.
                    </motion.p>
                </div>

                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8'>
                    {
                        data.map((food, index) => (
                            <motion.div
                                key={food._id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <FeaturedFood food={food} />
                            </motion.div>
                        ))
                    }
                </div>

                <div className='text-center mt-16'>
                    <Link to={'/avlailablefood'}>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className='btn btn-lg bg-orange-400 hover:bg-orange-500 text-white border-none shadow-lg px-10 rounded-full text-lg'
                        >
                            Show All Foods
                        </motion.button>
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default FeaturedFoods;