export default function TravelTips() {
    return (
        <section className="py-16 bg-white">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Travel Tips for Morocco
                        </h2>
                        <p className="text-gray-600 text-lg leading-relaxed">
                            Northern Ireland&apos;s is now contingent. Britain is getting a divorce Northern Ireland
                            is being offered a trial separation for Britain there is a one. Discover the rich culture,
                            stunning landscapes, and warm hospitality that make Morocco a must-visit destination.
                        </p>
                        <ul className="mt-6 space-y-3 text-gray-600">
                            <li className="flex items-center">
                                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                                Best time to visit: Spring and Autumn
                            </li>
                            <li className="flex items-center">
                                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                                Local currency: Moroccan Dirham (MAD)
                            </li>
                            <li className="flex items-center">
                                <span className="w-2 h-2 bg-blue-600 rounded-full mr-3"></span>
                                Languages: Arabic, French, Berber
                            </li>
                        </ul>
                    </div>
                    <div className="relative">
                        <div
                            className="h-96 rounded-2xl bg-cover bg-center"
                            style={{
                                backgroundImage: 'url(https://images.unsplash.com/photo-1552733407-5d5c46c3bb3b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80)'
                            }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}