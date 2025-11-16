'use client';

import { Search, Menu } from 'lucide-react';

const navItems: string[] = ['Home', 'Hotel', 'Tour', 'Activity', 'Rental', 'Car', 'Yacht', 'Pages'];

export default function Header() {
    return (
        <header className=" absolute md:bg-white shadow-sm  w-full top-0 z-50">
            <div className="container mx-auto px-4">
                <div className="flex justify-between items-center py-4">
                    <div className="text-2xl font-bold text-sky-600">
                        Morocco<span className="text-red-500">Spirit</span>
                    </div>

                    <nav className="hidden md:flex space-x-8">
                        {navItems.map((item) => (
                            <a
                                key={item}
                                href="#"
                                className={`font-medium transition-colors hover:text-sky-600 ${item === 'Home' ? 'text-sky-600' : 'text-gray-700'
                                    }`}
                            >
                                {item}
                            </a>
                        ))}
                    </nav>

                    <div className="flex items-center space-x-4">
                        <Search className=" hidden md:block w-5 h-5 text-gray-600 cursor-pointer" />
                        <button className="hidden md:block bg-sky-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-sky-700 transition-colors">
                            Book Now
                        </button>
                        <Menu className="w-6 h-6 text-gray-600 cursor-pointer md:hidden" />
                    </div>
                </div>
            </div>
        </header>
    );
}