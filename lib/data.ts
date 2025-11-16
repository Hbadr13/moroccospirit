import { Destination, TrendingItem, Feature, SearchType } from '@/types';

export const destinations: Destination[] = [
    {
        id: 1,
        name: "Marrakech",
        description: "The Red City with vibrant souks and historic palaces",
        image: "/images/iStock-475057992-2-HEADER_MOBILE.webp",
        hotels: 120,
        cars: 45,
        activities: 78
    },
    {
        id: 2,
        name: "Casablanca",
        description: "Economic hub with stunning Hassan II Mosque",
        image: "/images/image.png",
        hotels: 95,
        cars: 60,
        activities: 52
    },
    {
        id: 3,
        name: "Fes",
        description: "Ancient city with the world's oldest university",
        image: "/images/University-of-Al-Quaraouiyine-in-Fes.jpg",
        hotels: 68,
        cars: 32,
        activities: 41
    },
    {
        id: 4,
        name: "Tangier",
        description: "Gateway to Africa with Mediterranean views",
        image: "/images/1200382320.webp",
        hotels: 54,
        cars: 28,
        activities: 35
    },
    {
        id: 5,
        name: "Agadir",
        description: "Beach resort with modern amenities",
        image: "/images/plage-riu-palace-tikida-agadir_818766_gmob.png",
        hotels: 72,
        cars: 38,
        activities: 46
    },
    {
        id: 6,
        name: "Essaouira",
        description: "Coastal town with Portuguese architecture",
        image: "/images/essaouira-morocco.jpeg",
        hotels: 42,
        cars: 22,
        activities: 29
    },
    {
        id: 6,
        name: "chafchaouen",
        description: "Blue city",
        image: "/images/1728427446_iStock-1718326393.webp",
        hotels: 42,
        cars: 22,
        activities: 29
    }
];

export const trendingItems: Record<string, TrendingItem[]> = {
    tour: [
        {
            id: 1,
            title: "5-Day Sahara Desert Tour",
            category: "Desert Tours",
            price: 634,
            location: "Merzouga, Morocco",
            image: "/images/Dakhla-MAROC.png.webp",
            rating: 4.8,
            reviews: 124,
            duration: "5 days",
            discount: 0
        },
        {
            id: 2,
            title: "Atlas Mountains Trekking",
            category: "Adventure Tours",
            price: 350,
            originalPrice: 465,
            location: "Imlil, Morocco",
            image: "/images/about-bg-dune-bash.webp",
            rating: 4.9,
            reviews: 89,
            duration: "3 days",
            discount: 25
        },
        {
            id: 3,
            title: "Imperial Cities Tour",
            category: "Cultural Tours",
            price: 890,
            location: "Marrakech, Fes, Rabat",
            image: "/images/cb2aa697-f5ef-4f6d-bcef-c59c4009b540.jpg",
            rating: 4.7,
            reviews: 156,
            duration: "7 days",
            discount: 15
        }
    ],
    hotel: [
        {
            id: 1,
            title: "Royal Mansour Marrakech",
            category: "Luxury Hotel",
            price: 480,
            location: "Marrakech, Morocco",
            image: "/images/forerika_pink_palm_studio_marrakech_photographer_173_0.jpg",
            rating: 5.0,
            reviews: 215,
            size: "4800 sq ft",
            rooms: 4,
            bathrooms: 2,
            beds: 6
        },
        {
            id: 2,
            title: "Hyatt Regency Casablanca",
            category: "Business Hotel",
            price: 220,
            location: "Casablanca, Morocco",
            image: "/images/forerika_pink_palm_studio_marrakech_photographer_173_0.jpg",
            rating: 4.5,
            reviews: 167,
            size: "3200 sq ft",
            rooms: 3,
            bathrooms: 2,
            beds: 4
        },
        {
            id: 3,
            title: "Riad Fes Maya",
            category: "Boutique Hotel",
            price: 150,
            location: "Fes, Morocco",
            image: "/images/forerika_pink_palm_studio_marrakech_photographer_173_0.jpg",
            rating: 4.8,
            reviews: 98,
            size: "2800 sq ft",
            rooms: 2,
            bathrooms: 1,
            beds: 3
        }
    ],
    activity: [
        {
            id: 1,
            title: "Camel Riding at Sunset",
            category: "Desert Activities",
            price: 45,
            location: "Merzouga, Morocco",
            image: "/images/quad-biking-in-marrakech-1.webp",
            rating: 4.7,
            reviews: 89,
            duration: "2 hours"
        },
        {
            id: 2,
            title: "Moroccan Cooking Class",
            category: "Cultural Activities",
            price: 65,
            location: "Marrakech, Morocco",
            image: "/images/quad-biking-in-marrakech-1.webp",
            rating: 4.9,
            reviews: 134,
            duration: "3 hours"
        }
    ],
    rental: [
        {
            id: 1,
            title: "Luxury Villa with Pool",
            category: "Vacation Rental",
            price: 320,
            location: "Marrakech, Morocco",
            image: "/images/experience-prestige-2.jpg",
            rating: 4.8,
            reviews: 76,
            size: "5200 sq ft",
            rooms: 5,
            bathrooms: 3,
            beds: 8
        }
    ],
    car: [
        {
            id: 1,
            title: "SUV Rental - 7 Seater",
            category: "Car Rental",
            price: 85,
            location: "Casablanca, Morocco",
            image: "/images/experience-prestige-2.jpg",
            rating: 4.6,
            reviews: 203,
            duration: "per day"
        }
    ]
};

export const features: Feature[] = [
    {
        id: 1,
        title: "Competitive Pricing",
        description: "With 500+ suppliers and the purchasing power of 300 million members, mytravel.com can save you more!",
        icon: "DollarSign"
    },
    {
        id: 2,
        title: "Award-Winning Service",
        description: "Travel worry-free knowing that we're here if you need us, 24 hours a day",
        icon: "Award"
    },
    {
        id: 3,
        title: "Morocco Coverage",
        description: "Over 1,200 hotels in more than 20 cities across Morocco & flights to all major destinations",
        icon: "Map"
    }
];

export const searchTypes: SearchType[] = [
    { id: 'hotel', label: 'Hotel' },
    { id: 'tour', label: 'Tour' },
    { id: 'activity', label: 'Activity' },
    { id: 'rental', label: 'Rental' },
    { id: 'car', label: 'Car' }
];

export const moroccanCities: string[] = [
    'Marrakech', 'Casablanca', 'Fes', 'Tangier', 'Agadir',
    'Essaouira', 'Chefchaouen', 'Rabat', 'Meknes', 'Ouarzazate'
];