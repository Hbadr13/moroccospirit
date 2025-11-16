'use client';

import { features } from '@/lib/data';
import { DollarSign, Award, Map } from 'lucide-react';
import { Feature } from '@/types';

const iconMap = {
    DollarSign,
    Award,
    Map
};

export default function WhyChoose() {
    return (
        <section className="py-16 ">
            <div className="container mx-auto px-4">
                <div className=" mb-2 ">
                    <h2 className=" text-gray-700 text-3xl text-center md:text-4xl font-bold  mb-4">
                        Why Choose MoroccoSpirit.com
                    </h2>
                    <div className="w-full flex justify-center">

                        <div className="w-10 h-0.5 rounded-xl bg-sky-600" />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature: Feature) => {
                        const IconComponent = iconMap[feature.icon];
                        return (
                            <div
                                key={feature.id}
                                className="bg-white p-8 rounded-xl  text-center"
                            >
                                <div className="w-16 h-16  rounded-full flex items-center justify-center mx-auto mb-6">
                                    <IconComponent className="w-14 h-14 text-sky-600" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-600 mb-4">
                                    {feature.title}
                                </h3>


                                <p className="text-gray-600 text-xs">
                                    {feature.description}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}