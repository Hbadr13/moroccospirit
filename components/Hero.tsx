'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    MapPin,
    Calendar,
    Users,
    Building,
    Map,
    Activity,
    Car,
    ChevronDown,
    Plus,
    Minus,
    Bed,
    User,
    CircleUser,
} from 'lucide-react';

// Navigation items with Lucide icons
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

// Searchable Dropdown Component
function SearchableDropdown({
    options,
    value,
    onChange,
    placeholder,
    icon: Icon
}: {
    options: string[];
    value: string;
    onChange: (value: string) => void;
    placeholder: string;
    icon: React.ComponentType<any>;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const dropdownRef = useRef<HTMLDivElement>(null);

    const filteredOptions = options.filter(option =>
        option.toLowerCase().includes(search.toLowerCase())
    );

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full pl-12 pr-10 py-4 bg-white border border-gray-300 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between"
            >
                <div className="flex items-center space-x-3">
                    <Icon className="w-5 h-5 text-gray-400" />
                    <span className={value ? 'text-gray-800' : 'text-gray-400'}>
                        {value || placeholder}
                    </span>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-xl shadow-lg max-h-60 overflow-y-auto"
                    >
                        <div className="p-2 border-b border-gray-200">
                            <input
                                type="text"
                                placeholder="Search..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                                onClick={(e) => e.stopPropagation()}
                            />
                        </div>
                        <div className="py-1">
                            {filteredOptions.map((option) => (
                                <button
                                    key={option}
                                    type="button"
                                    onClick={() => {
                                        onChange(option);
                                        setIsOpen(false);
                                        setSearch('');
                                    }}
                                    className="w-full px-4 py-3 text-left hover:bg-gray-100 transition-colors flex items-center space-x-3"
                                >
                                    <MapPin className="w-4 h-4 text-gray-400" />
                                    <span>{option}</span>
                                </button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

// Guest Selector Component
function GuestSelector({
    value,
    onChange
}: {
    value: { rooms: number; adults: number; children: number };
    onChange: (value: { rooms: number; adults: number; children: number }) => void;
}) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef<HTMLDivElement>(null);

    const updateCount = (type: 'rooms' | 'adults' | 'children', operation: 'increment' | 'decrement') => {
        const newValue = { ...value };
        if (operation === 'increment') {
            newValue[type] += 1;
        } else {
            newValue[type] = Math.max(0, newValue[type] - 1);
        }
        onChange(newValue);
    };

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const displayText = `${value.rooms} Room${value.rooms !== 1 ? 's' : ''} - ${value.adults + value.children} Guest${value.adults + value.children !== 1 ? 's' : ''}`;

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className="w-full pl-12 pr-10 py-4 bg-white border border-gray-300 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-left flex items-center justify-between"
            >
                <div className="flex items-center space-x-3">
                    <Users className="w-5 h-5 text-gray-400" />
                    <span>{displayText}</span>
                </div>
                <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="absolute z-50 w-full mt-2 bg-white border border-gray-300 rounded-xl shadow-lg p-4 space-y-4"
                    >
                        {/* Rooms */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <Bed className="w-5 h-5 text-gray-400" />
                                <div>
                                    <div className="font-medium text-gray-800">Rooms</div>
                                    <div className="text-sm text-gray-500">Number of rooms</div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <button
                                    type="button"
                                    onClick={() => updateCount('rooms', 'decrement')}
                                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
                                    disabled={value.rooms <= 1}
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-8 text-center font-medium">{value.rooms}</span>
                                <button
                                    type="button"
                                    onClick={() => updateCount('rooms', 'increment')}
                                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Adults */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <User className="w-5 h-5 text-gray-400" />
                                <div>
                                    <div className="font-medium text-gray-800">Adults</div>
                                    <div className="text-sm text-gray-500">Ages 13+</div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <button
                                    type="button"
                                    onClick={() => updateCount('adults', 'decrement')}
                                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
                                    disabled={value.adults <= 1}
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-8 text-center font-medium">{value.adults}</span>
                                <button
                                    type="button"
                                    onClick={() => updateCount('adults', 'increment')}
                                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>

                        {/* Children */}
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                                <CircleUser className="w-5 h-5 text-gray-400" />
                                <div>
                                    <div className="font-medium text-gray-800">Children</div>
                                    <div className="text-sm text-gray-500">Ages 0-12</div>
                                </div>
                            </div>
                            <div className="flex items-center space-x-3">
                                <button
                                    type="button"
                                    onClick={() => updateCount('children', 'decrement')}
                                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 disabled:opacity-50"
                                    disabled={value.children <= 0}
                                >
                                    <Minus className="w-4 h-4" />
                                </button>
                                <span className="w-8 text-center font-medium">{value.children}</span>
                                <button
                                    type="button"
                                    onClick={() => updateCount('children', 'increment')}
                                    className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100"
                                >
                                    <Plus className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function Hero() {
    const [activeNav, setActiveNav] = useState('Hotel');
    const [hotelLocation, setHotelLocation] = useState('');
    const [tourLocation, setTourLocation] = useState('');
    const [activityLocation, setActivityLocation] = useState('');
    const [guests, setGuests] = useState({ rooms: 1, adults: 2, children: 0 });

    const renderSearchForm = () => {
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
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Destination or Hotel Name
                            </label>
                            <SearchableDropdown
                                options={moroccanCities}
                                value={hotelLocation}
                                onChange={setHotelLocation}
                                placeholder="Casablanca, Marrakech, etc."
                                icon={MapPin}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Check In - Out
                            </label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    defaultValue="Nov 26 / 2025"
                                    className="w-full pl-12 pr-4 py-4 bg-white border border-gray-300 rounded-xl text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Rooms and Guests
                            </label>
                            <GuestSelector value={guests} onChange={setGuests} />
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
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                City / Country
                            </label>
                            <SearchableDropdown
                                options={moroccanCities}
                                value={tourLocation}
                                onChange={setTourLocation}
                                placeholder="Select City"
                                icon={MapPin}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Tour Type
                            </label>
                            <select className="w-full px-4 py-4 bg-white border border-gray-300 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option>Cultural Tours</option>
                                <option>Desert Tours</option>
                                <option>Mountain Tours</option>
                                <option>City Tours</option>
                                <option>Adventure Tours</option>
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
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Where are you going?
                            </label>
                            <SearchableDropdown
                                options={moroccanCities}
                                value={activityLocation}
                                onChange={setActivityLocation}
                                placeholder="Select City"
                                icon={MapPin}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Activity Type
                            </label>
                            <select className="w-full px-4 py-4 bg-white border border-gray-300 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option>Camel Riding</option>
                                <option>Cooking Classes</option>
                                <option>Hiking</option>
                                <option>Shopping Tours</option>
                                <option>Food Tours</option>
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
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Trip Type
                            </label>
                            <select className="w-full px-4 py-4 bg-white border border-gray-300 rounded-xl text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                                <option>One Way</option>
                                <option>Round Trip</option>
                                <option>Airport Transfers</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Pick-up Location
                            </label>
                            <SearchableDropdown
                                options={moroccanCities}
                                value={hotelLocation}
                                onChange={setHotelLocation}
                                placeholder="Select City"
                                icon={MapPin}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Drop-off Location
                            </label>
                            <SearchableDropdown
                                options={moroccanCities}
                                value={tourLocation}
                                onChange={setTourLocation}
                                placeholder="Select City"
                                icon={MapPin}
                            />
                        </div>
                    </motion.div>
                );

            default:
                return null;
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
            <div className="container mx-auto px-4">
                {/* Hero Text */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        className="text-white text-4xl md:text-6xl font-bold mb-6 leading-tight"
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

                <div className="max-w-6xl mx-auto ">
                    {/* Navigation Tabs */}
                    <motion.div
                        className="flex flex-wrap justify-center gap-4 mb-8"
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
                                    className="relative"
                                    whileHover={{ y: -2 }}
                                    transition={{ type: "spring", stiffness: 400 }}
                                >
                                    <motion.button
                                        onClick={() => setActiveNav(item.name)}
                                        className={` text-white flex flex-col items-center justify-center space-y-2  md:flex-row md:space-x-2 md:space-y-0 p-4 rounded-2xl transition-all duration-300 `}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <div className={` p-3 rounded-full ${isActive ? `bg-sky-600` : ''}`}>

                                            <Icon className="w-7 h-7" />
                                        </div>
                                        <span className="text-sm font-semibold">{item.name}</span>
                                    </motion.button>

                                    {isActive && (
                                        <motion.div
                                            className="absolute   left-1/2 w-1/2 h-1 bg-sky-600 rounded-full -translate-x-1/2"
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
                        className="bg-white rounded-3xl p-8 shadow-2xl border border-gray-200"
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
                                {renderSearchForm()}
                            </motion.div>
                        </AnimatePresence>

                        <motion.button
                            className="w-full mt-8 bg-gradient-to-r from-sky-600 to-sky-400 text-white py-5 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center space-x-3 group"
                            whileHover={{
                                scale: 1.02,
                                y: -2,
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
        </section>
    );
}