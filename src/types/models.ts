export type ReviewRating = {
    rating: number;
};

export type PlaceReview = {
    id: string;
    user_id: string;
    rating: number;
    comment: string;
    created_at: string;
    profiles?: {
        username: string;
    } | null;
};

export type Place = {
    id: string;
    owner_id: string;
    name: string;
    description: string;
    category: string;
    city: string;
    address: string | null;
    image_url: string | null;
    created_at: string;
    reviews?: ReviewRating[];
};

export type PlaceDetails = Place & {
    reviews?: PlaceReview[];
};
