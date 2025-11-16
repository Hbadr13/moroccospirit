'use client';

import { JSX, useState } from 'react';
import { trendingItems } from '@/lib/data';
import { Star, MapPin, Clock, Bed, Bath, Square } from 'lucide-react';
import { TrendingItem, TrendingType } from '@/types';
import Image from 'next/image';
import { Swiper } from './ui/Swiper';

const trendingTypes: string[] = ['Tour', 'Hotel', 'Activity', 'Rental', 'Car'];

export default function Trending() {
    const [activeType, setActiveType] = useState<string>('Tour');

    const renderTrendingItems = (): JSX.Element[] => {
        const items: TrendingItem[] = trendingItems[activeType.toLowerCase() as TrendingType] || [];

        return items.map((item: TrendingItem) => (
            <div
                key={item.id}
                className=" max-w-[310px] group/child relative w-[90vw]   rounded-t-md overflow-hidden  rounded-xl border border-gray-300      transition-transform  "
            >
                <div className=" relative z-10  h-[200px]  w-full">
                    <Image
                        fill
                        className=" relative z-10      object-cover"
                        alt={item.title}
                        src={item.image}
                    />
                    <div className=" flex justify-between flex-col p-3 overflow-hidden h-full absolute z-20 inset-0  top-0  bg-gradient-to-t from-gray-900/80  to-black/20   transition-all duration-200">
                        <div className="">
                            {!!item.discount && item.discount > 0 && (
                                <div className="absolute top-4 right-4 bg-red-500 text-white px-2 text-xs py-1 rounded-lg font-semibold">
                                    {item.discount}% OFF
                                </div>
                            )}
                        </div>
                        <div className="text-white text-xs">
                            <div className="  font-medium ">
                                {item.category}
                            </div>

                            <div>
                                {item.originalPrice && (
                                    <span className=" line-through text-sm mr-2">
                                        ${item.originalPrice}
                                    </span>
                                )}
                                <span className="text-xl font-bold ">
                                    {item.originalPrice ? `$${item.price}` : `From $${item.price}`}
                                </span>
                            </div>

                        </div>
                    </div>
                </div>

                <div className="p-6">
                    <div className="flex items-center text-gray-600 text-sm mb-3">
                        <MapPin className="w-4 h-4 mr-1" />
                        {item.location}
                    </div>

                    <div className="flex items-center mb-2">
                        <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                                <Star
                                    key={i}
                                    className={`w-4 h-4 ${i < Math.floor(item.rating)
                                        ? 'text-sky-300 fill-current'
                                        : 'text-gray-300'
                                        }`}
                                />
                            ))}
                        </div>
                        <span className="text-sm text-gray-600 ml-2">
                            {item.rating}/5.0 ({item.reviews} reviews)
                        </span>
                    </div>
                    <div className="">
                        {item.title}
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

                        {item.duration && (
                            <div className="flex items-center text-gray-600 text-sm">
                                <Clock className="w-4 h-4 mr-1" />
                                {item.duration}
                            </div>
                        )}
                    </div>
                </div>
            </div >
        ));
    };

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        Trending in Morocco
                    </h2>
                    <p className="text-gray-600 max-w-2xl mx-auto mb-4">
                        Discover the most popular tours, hotels and activities
                    </p>
                    <div className="w-full flex justify-center">
                        <div className="w-10 h-0.5 bg-sky-500 rounded-xl"></div>
                    </div>
                </div>

                <div className="flex overflow-x-auto pb-8 gap-2 items-center scrollbar-thin scrollbar-thumb-blue-600 scrollbar-track-gray-200">

                    {trendingTypes.map((type: string) => (
                        <button
                            key={type}
                            onClick={() => setActiveType(type)}
                            className={`px-6 font-semibold text-md py-2 rounded-full transition-colors ${activeType === type
                                ? 'bg-sky-700 text-white'
                                : '  text-gray-700  '
                                }`}
                        >
                            {type}
                        </button>
                    ))}
                </div>

                <div className="">
                    <Swiper
                        items={renderTrendingItems()}
                    />
                </div>
            </div>
        </section>
    );
}