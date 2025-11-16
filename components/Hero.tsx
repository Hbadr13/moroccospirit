'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    MapPin,
    Calendar,
    Users,
    Building,
    Map,
    Activity,
    Home,
    Car,
    Sailboat,
    Bed,
    Utensils,
    Mountain,
    Palette
} from 'lucide-react';

// Navigation items with Lucide icons - same as header
const navItems = [
    { name: 'Hotel', icon: Building, href: '#hotel', color: 'from-blue-500 to-cyan-500' },
    { name: 'Tour', icon: Map, href: '#tour', color: 'from-green-500 to-emerald-500' },
    { name: 'Activity', icon: Activity, href: '#activity', color: 'from-purple-500 to-pink-500' },
    { name: 'Car', icon: Car, href: '#car', color: 'from-red-500 to-rose-500' },
];

const moroccanCities = [
    'Marrakech', 'Casablanca', 'Fes', 'Tangier', 'Agadir',
    'Essaouira', 'Chefchaouen', 'Rabat', 'Meknes', 'Ouarzazate'
];

const hotelTypes = [
    'Luxury Hotel', 'Budget Hotel', 'Resort', 'Riad', 'Villa'
];

const tourTypes = [
    'Cultural Tours', 'Desert Tours', 'Mountain Tours', 'City Tours', 'Adventure Tours'
];

const activityTypes = [
    'Camel Riding', 'Cooking Classes', 'Hiking', 'Shopping Tours', 'Food Tours'
];

export default function Hero() {
    const [activeNav, setActiveNav] = useState('Hotel');

    const renderSearchForm = () => {
        const activeItem = navItems.find(item => item.name === activeNav);

        switch (activeNav) {
            case 'Hotel':
                return (
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                Destination or Hotel Name
                            </label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Casablanca, Marrakech, etc."
                                    className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                Check In - Out
                            </label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    defaultValue="Nov 26 / 2025"
                                    className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                Rooms and Guests
                            </label>
                            <div className="relative">
                                <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    defaultValue="1 Room - 4 Guests"
                                    className="w-full pl-12 pr-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  placeholder-gray-300 focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </motion.div>
                );

            case 'Tour':
                return (
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                City / Country
                            </label>
                            <select className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent">
                                <option className="text-gray-800">Select City</option>
                                {moroccanCities.map(city => (
                                    <option key={city} className="text-gray-800">{city}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                Tour Type
                            </label>
                            <select className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent">
                                <option className="text-gray-800">Select Tour Type</option>
                                {tourTypes.map(type => (
                                    <option key={type} className="text-gray-800">{type}</option>
                                ))}
                            </select>
                        </div>
                    </motion.div>
                );

            case 'Activity':
                return (
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                Where are you going?
                            </label>
                            <select className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent">
                                <option className="text-gray-800">Select City</option>
                                {moroccanCities.map(city => (
                                    <option key={city} className="text-gray-800">{city}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                Activity Type
                            </label>
                            <select className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent">
                                <option className="text-gray-800">Select Activity</option>
                                {activityTypes.map(type => (
                                    <option key={type} className="text-gray-800">{type}</option>
                                ))}
                            </select>
                        </div>
                    </motion.div>
                );

            case 'Car':
                return (
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                Trip Type
                            </label>
                            <select className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent">
                                <option className="text-gray-800">One Way</option>
                                <option className="text-gray-800">Round Trip</option>
                                <option className="text-gray-800">Airport Transfers</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                Pick-up Location
                            </label>
                            <select className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent">
                                <option className="text-gray-800">Select City</option>
                                {moroccanCities.map(city => (
                                    <option key={city} className="text-gray-800">{city}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                Drop-off Location
                            </label>
                            <select className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent">
                                <option className="text-gray-800">Select City</option>
                                {moroccanCities.map(city => (
                                    <option key={city} className="text-gray-800">{city}</option>
                                ))}
                            </select>
                        </div>
                    </motion.div>
                );

            default:
                return (
                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-2 gap-4"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                Destination
                            </label>
                            <select className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent">
                                <option className="text-gray-800">Select City</option>
                                {moroccanCities.map(city => (
                                    <option key={city} className="text-gray-800">{city}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium  mb-2">
                                {activeNav} Type
                            </label>
                            <select className="w-full px-4 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl  focus:outline-none focus:ring-2 focus:ring-white/50 focus:border-transparent">
                                <option className="text-gray-800">Select Option</option>
                                <option className="text-gray-800">Standard</option>
                                <option className="text-gray-800">Premium</option>
                                <option className="text-gray-800">Luxury</option>
                            </select>
                        </div>
                    </motion.div>
                );
        }
    };

    return (
        <section
            className="relative min-h-screen bg-cover bg-center bg-no-repeat pt-32 pb-20"
            style={{
                backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(/images/here-morocco.jpg)'
            }}
            id="home"
        >
            <div className="container mx-auto px-2">
                {/* Hero Text */}
                <motion.div
                    className="text-center  mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        className=" text-white text-2xl md:text-4xl font-bold mb-6 leading-tight"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        Discover The Magic of Morocco

                    </motion.h1>
                    <motion.p
                        className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto leading-relaxed"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Find awesome hotels, unforgettable tours, and exciting activities across the beautiful cities of Morocco
                    </motion.p>
                </motion.div>

                <div className="max-w-6xl mx-auto">
                    {/* Navigation Tabs - Same logic as header */}
                    <motion.div
                        className="flex flex-wrap justify-center gap-1 mb-8"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.6 }}
                    >
                        {navItems.map((item) => {
                            const Icon = item.icon;
                            const isActive = activeNav === item.name;

                            return (
                                <motion.div
                                    key={item.name}
                                    className="relative  "
                                    whileHover={{ y: -2 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    <motion.button
                                        onClick={() => setActiveNav(item.name)}
                                        className={`flex w-full  flex-col items-center justify-center space-y-3 md:flex-row `}
                                    // whileHover={{ scale: 1.05 }}
                                    >
                                        <div className={`p-3 ${isActive ? 'bg-sky-600 rounded-full ' : ''}`}>
                                            <Icon className="w-10 h-10 text-white" />
                                        </div>
                                        <span className="text-lg font-semibold text-white">{item.name}</span>
                                    </motion.button>

                                    {/* Active indicator */}
                                    {isActive && (
                                        <motion.div
                                            className="absolute -bottom-2 left-1/2 w-1/2 h-1 bg-sky-600 rounded-full -translate-x-1/2"
                                            layoutId="heroActiveIndicator"
                                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                        />
                                    )}
                                </motion.div>
                            );
                        })}
                    </motion.div>

                    {/* Search Form */}
                    <motion.div
                        className="bg-white   backdrop-blur-md rounded-3xl p-8 shadow-2xl border border-white/20"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.8 }}
                    >
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activeNav}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                <div className="text-gray-800">

                                    {renderSearchForm()}
                                </div>
                            </motion.div>
                        </AnimatePresence>

                        <motion.button
                            className="w-full mt-8 bg-gradient-to-r from-sky-400 to-sky-600 text-white  py-5 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-3 group"
                            whileHover={{
                                scale: 1.02,
                                y: -2,
                                background: "linear-gradient(135deg, #2563eb, #7c3aed)"
                            }}
                            whileTap={{ scale: 0.98 }}
                        >
                            <motion.div
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                <Search className="w-6 h-6" />
                            </motion.div>
                            <span>Search {activeNav}</span>
                        </motion.button>
                    </motion.div>
                </div>


            </div>

            {/* Floating Elements */}
            <motion.div
                className="absolute bottom-20 left-10 w-20 h-20 bg-blue-500/20 rounded-full blur-xl"
                animate={{ y: [0, -20, 0], scale: [1, 1.1, 1] }}
                transition={{ duration: 4, repeat: Infinity }}
            />
            <motion.div
                className="absolute top-40 right-10 w-16 h-16 bg-purple-500/20 rounded-full blur-xl"
                animate={{ y: [0, 15, 0], scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity, delay: 1 }}
            />
            <motion.div
                className="absolute top-1/3 left-1/4 w-12 h-12 bg-cyan-500/20 rounded-full blur-lg"
                animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, delay: 2 }}
            />
        </section>
    );
}