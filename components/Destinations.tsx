'use client';

import { destinations } from '@/lib/data';
import { Building, Car, Activity } from 'lucide-react';
import { Destination } from '@/types';
import Image from 'next/image';

export default function Destinations() {
    return (
        <section className="py-16 bg-gray-50">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Top Destinations in Morocco
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Explore the most popular cities in Morocco
                    </p>
                </div>

                <div className="flex overflow-x-auto pb-8 gap-6 h-[400px] scrollbar-thin scrollbar-thumb-blue-600 scrollbar-track-gray-200">
                    {destinations.map((destination: Destination) => (
                        <div
                            key={destination.id}
                            className=" group  relative rounded-xl shadow-lg w-[90vw] min-w-[300px]      transition-transform  "
                        >
                            <Image
                                // width={1000}
                                // height={1000}
                                fill
                                className=" relative z-10  rounded-md  object-cover"
                                alt={destination.name}
                                src={destination.image}
                            />
                            <div className="p-6 inset-0 z-20 absolute bg-black/15  group-hover:bg-black/25   rounded-md  transition-all duration-200">
                                <h3 className="text-xl font-bold text-white mb-2">
                                    {destination.name}
                                </h3>
                                <div className=" text-gray-100   text-sm group-hover:opacity-100 opacity-0 transition-all duration-100">
                                    <div className="flex space-x-1 ">
                                        <span className="font-bold">{destination.hotels}</span>
                                        <span className="">Hotels</span>
                                    </div>
                                    <div className="flex space-x-1 ">
                                        <span className="font-bold ">{destination.cars}</span>
                                        <span className="">Cars</span>
                                    </div>
                                    <div className="flex space-x-1 ">
                                        <span className="font-bold ">{destination.activities}</span>
                                        <span className="">Activities</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}