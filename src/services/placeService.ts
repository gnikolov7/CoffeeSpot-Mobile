import {
    supabase,
} from '../lib/supabase';

import {
    Place,
    PlaceDetails,
} from '../types/models';


type PlaceInput = {
    name: string;
    description: string;
    category: string;
    city: string;
    address: string | null;
    image_url?: string | null;
};


export async function getAllPlaces() {
    const {
        data,
        error,
    } = await supabase
        .from('places')
        .select(`
            *,
            reviews (
                rating
            )
        `)
        .order(
            'created_at',
            {
                ascending: false,
            }
        );


    if (error) {
        throw error;
    }


    return (
        data ?? []
    ) as Place[];
}


export async function getPlacesByOwner(
    ownerId: string
) {
    const {
        data,
        error,
    } = await supabase
        .from('places')
        .select(`
            *,
            reviews (
                rating
            )
        `)
        .eq(
            'owner_id',
            ownerId
        )
        .order(
            'created_at',
            {
                ascending: false,
            }
        );


    if (error) {
        throw error;
    }


    return (
        data ?? []
    ) as Place[];
}


export async function getPlaceById(
    placeId: string
) {
    const {
        data,
        error,
    } = await supabase
        .from('places')
        .select(`
            *,
            reviews (
                id,
                user_id,
                rating,
                comment,
                created_at,
                profiles (
                    username
                )
            )
        `)
        .eq(
            'id',
            placeId
        )
        .single();


    if (error) {
        throw error;
    }


    return data as PlaceDetails;
}


export async function createPlace(
    ownerId: string,
    placeData: PlaceInput
) {
    const {
        data,
        error,
    } = await supabase
        .from('places')
        .insert({
            ...placeData,

            owner_id:
                ownerId,
        })
        .select('*')
        .single();


    if (error) {
        throw error;
    }


    return data as Place;
}


export async function updatePlace(
    placeId: string,
    placeData: PlaceInput
) {
    const {
        data,
        error,
    } = await supabase
        .from('places')
        .update(
            placeData
        )
        .eq(
            'id',
            placeId
        )
        .select('*')
        .single();


    if (error) {
        throw error;
    }


    return data as Place;
}


export async function deletePlace(
    placeId: string
) {
    const {
        error,
    } = await supabase
        .from('places')
        .delete()
        .eq(
            'id',
            placeId
        );


    if (error) {
        throw error;
    }
}
