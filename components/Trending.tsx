'use client';

import { JSX, useState } from 'react';
import { trendingItems } from '@/lib/data';
import { Star, MapPin, Clock, Bed, Bath, Square } from 'lucide-react';
import { TrendingItem, TrendingType } from '@/types';
import Image from 'next/image';

const trendingTypes: string[] = ['Tour', 'Hotel', 'Activity', 'Rental', 'Car'];

export default function Trending() {
    const [activeType, setActiveType] = useState<string>('Tour');

    const renderTrendingItems = (): JSX.Element[] => {
        const items: TrendingItem[] = trendingItems[activeType.toLowerCase() as TrendingType] || [];

        return items.map((item: TrendingItem) => (
            <div
                key={item.id}
                className=" group  relative rounded-xl shadow-lg w-[90vw] min-w-[300px]   max-w-[300px]    transition-transform  "
            >
                <div className=" relative z-10  h-[200px]  w-full">
                    <Image
                        // width={1000}
                        // height={400}
                        fill
                        className=" relative z-10   rounde-t-md  object-cover"
                        alt={item.title}
                        src={item.image}
                    />
                    <div className=" flex justify-between flex-col p-3 h-full absolute z-20 inset-0  top-0  bg-gradient-to-t from-black/50 via-black/30 to-black/20   rounded-md  transition-all duration-200">
                        <div className="">

                            {!!item.discount && item.discount > 0 && (
                                <div className="absolute top-4 right-4 bg-red-500 text-white px-2 text-xs py-1 rounded-lg font-semibold">
                                    {item.discount}% OFF
                                </div>
                            )}
                        </div>
                        <div className="text-white text-xs">
                            <h3 className=" font-bold ">
                                {item.title}
                            </h3>
                            <div className="  font-medium ">
                                {item.category}
                            </div>

                        </div>
                    </div>
                </div>

                <div className="p-6">
                    <div className="text-blue-600 text-sm font-medium mb-2">
                        {item.category}
                    </div>

                    <h3 className="text-lg font-bold text-gray-900 mb-3">
                        {item.title}
                    </h3>

                    <div className="flex items-center text-gray-600 text-sm mb-3">
                        <MapPin className="w-4 h-4 mr-1" />
                        {item.location}
                    </div>

                    <div className="flex items-center mb-4">
                        <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-4 h-4 ${i < Math.floor(item.rating)
                                        ? 'text-yellow-400 fill-current'
                                        : 'text-gray-300'
                                        }`}
                                />
                            ))}
                        </div>
                        <span className="text-sm text-gray-600 ml-2">
                            {item.rating}/5.0 ({item.reviews} reviews)
                        </span>
                    </div>

                    {activeType === 'Hotel' && (
                        <div className="flex justify-between text-sm text-gray-600 mb-4">
                            <div className="flex items-center">
                                <Square className="w-4 h-4 mr-1" />
                                {item.size}
                            </div>
                            <div className="flex items-center">
                                <Bed className="w-4 h-4 mr-1" />
                                {item.rooms} rooms
                            </div>
                            <div className="flex items-center">
                                <Bath className="w-4 h-4 mr-1" />
                                {item.bathrooms} baths
                            </div>
                        </div>
                    )}

                    <div className="flex justify-between items-center">
                        <div>
                            {item.originalPrice && (
                                <span className="text-gray-500 line-through text-sm mr-2">
                                    ${item.originalPrice}
                                </span>
                            )}
                            <span className="text-xl font-bold text-blue-600">
                                {item.originalPrice ? `$${item.price}` : `From $${item.price}`}
                            </span>
                        </div>
                        {item.duration && (
                            <div className="flex items-center text-gray-600 text-sm">
                                <Clock className="w-4 h-4 mr-1" />
                                {item.duration}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        ));
    };

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Trending in Morocco
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto">
                        Discover the most popular tours, hotels and activities
                    </p>
                </div>

                <div className="flex flex-wrap justify-center gap-2 mb-8">
                    {trendingTypes.map((type: string) => (
                        <button
                            key={type}
                            onClick={() => setActiveType(type)}
                            className={`px-6 font-semibold text-sm py-2 rounded-full transition-colors ${activeType === type
                                ? 'bg-sky-600 text-white'
                                : '  text-gray-700  '
                                }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                <div className="flex overflow-x-auto pb-8 gap-6 scrollbar-thin scrollbar-thumb-blue-600 scrollbar-track-gray-200">
                    {renderTrendingItems()}
                </div>
            </div>
        </section>
    );
}