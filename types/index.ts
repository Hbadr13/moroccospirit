export interface Destination {
    id: number;
    name: string;
    description: string;
    image: string;
    hotels: number;
    cars: number;
    activities: number;
}

export interface TrendingItem {
    id: number;
    title: string;
    category: string;
    price: number;
    originalPrice?: number;
    location: string;
    image: string;
    rating: number;
    reviews: number;
    duration?: string;
    discount?: number;
    size?: string;
    rooms?: number;
    bathrooms?: number;
    beds?: number;
}

export interface Feature {
    id: number;
    title: string;
    description: string;
    icon: 'DollarSign' | 'Award' | 'Map';
}

export interface SearchType {
    id: string;
    label: string;
}

export type TrendingType = 'tour' | 'hotel' | 'activity' | 'rental' | 'car';
