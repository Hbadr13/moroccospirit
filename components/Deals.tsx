// 'use client';

// import { Phone } from 'lucide-react';

// export default function Deals() {
//     return (
//         <section className="py-16  text-gray-800">
//             <div className="container mx-auto px-4">
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
//                     <div>
//                         <h2 className="text-3xl md:text-4xl font-bold mb-6">
//                             Today&apos;s Top Deals
//                         </h2>
//                         <p className="text-blue-100 text-lg mb-8 max-w-md">
//                             Don&apos;t miss out on our exclusive offers and last-minute deals for amazing travel experiences across Morocco.
//                         </p>

//                         <div className="space-y-4">
//                             <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
//                                 <div>
//                                     <h3 className="font-semibold">Marrakech Luxury Stay</h3>
//                                     <p className="text-blue-200 text-sm">5-star riad with pool</p>
//                                 </div>
//                                 <div className="text-right">
//                                     <span className="line-through text-blue-200">$480</span>
//                                     <div className="text-xl font-bold">$350</div>
//                                 </div>
//                             </div>

//                             <div className="flex items-center justify-between p-4 bg-white/10 rounded-lg">
//                                 <div>
//                                     <h3 className="font-semibold">Desert Tour Package</h3>
//                                     <p className="text-blue-200 text-sm">3 days, 2 nights</p>
//                                 </div>
//                                 <div className="text-right">
//                                     <span className="line-through text-blue-200">$890</span>
//                                     <div className="text-xl font-bold">$699</div>
//                                 </div>
//                             </div>
//                         </div>

//                         <div className="mt-8">
//                             <h3 className="text-xl font-semibold mb-4">Need My Travel Help?</h3>
//                             <p className="text-blue-100 mb-4">Got Questions? Call us 24/7!</p>
//                             <div className="flex items-center">
//                                 <Phone className="w-6 h-6 mr-3" />
//                                 <span className="text-2xl font-bold">+212 522 123 456</span>
//                             </div>
//                         </div>
//                     </div>

//                     <div className="relative">
//                         <div
//                             className="h-96 rounded-2xl bg-cover bg-center"
//                             style={{
//                                 backgroundImage: 'url(https://images.unsplash.com/photo-1543349689-9a4d426bee8e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80)'
//                             }}
//                         />
//                     </div>
//                 </div>
//             </div>
//         </section>
//     );
// }




'use client';

import { JSX, useState } from 'react';
import { trendingItems } from '@/lib/data';
import { Star, MapPin, Clock, Bed, Bath, Square } from 'lucide-react';
import { TrendingItem, TrendingType } from '@/types';
import { Swiper } from './ui/Swiper';

const trendingTypes: string[] = ['Tour', 'Hotel', 'Activity', 'Rental', 'Car'];

export default function Deals() {
    const [activeType, setActiveType] = useState<string>('Tour');
    const renderTrendingItems = (): JSX.Element[] => {

        return trendingItems.tour.map((item: TrendingItem) => (
            <div
                key={item.id}

                className="bg-white  max-w-[310px] group/child relative w-[90vw]   transition-transform "
            >
                <div className="relative rounded-sm  overflow-hidden">
                    <div
                        className="h-64 bg-cover bg-center "
                        style={{ backgroundImage: `url(${item.image})` }}
                    />
                </div>

                <div className="pt-4">
                    <h3 className="text-sm font-bold text-gray-700 mb-1">
                        {item.title}
                    </h3>
                    <div className="text-gray-600 text-sm font-medium mb-2">
                        {item.category}
                    </div>

                </div>
            </div>
        ));
    };

    return (
        <section className="py-16">
            <div className="container mx-auto px-4">
                <div className=" mb-2 ">
                    <h2 className=" text-gray-700 text-3xl text-center md:text-4xl font-bold  mb-4">
                        Today's Top Deals
                    </h2>
                    <div className="w-full flex justify-center">

                        <div className="w-10 h-0.5 rounded-xl bg-sky-600" />
                    </div>
                </div>



                <div className=" ">
                    <Swiper
                        items={renderTrendingItems()}
                    >
                    </Swiper>
                </div>
            </div>
        </section>
    );
}