import {
    supabase,
} from '../lib/supabase';


type ReviewInput = {
    place_id: string;
    user_id: string;
    rating: number;
    comment: string;
};


type ReviewUpdate = {
    rating: number;
    comment: string;
};


export async function createReview(
    reviewData: ReviewInput
) {
    const {
        data,
        error,
    } = await supabase
        .from('reviews')
        .insert(
            reviewData
        )
        .select('*')
        .single();


    if (error) {
        throw error;
    }


    return data;
}


export async function updateReview(
    reviewId: string,
    reviewData: ReviewUpdate
) {
    const {
        data,
        error,
    } = await supabase
        .from('reviews')
        .update(
            reviewData
        )
        .eq(
            'id',
            reviewId
        )
        .select('*')
        .single();


    if (error) {
        throw error;
    }


    return data;
}


export async function deleteReview(
    reviewId: string
) {
    const {
        error,
    } = await supabase
        .from('reviews')
        .delete()
        .eq(
            'id',
            reviewId
        );


    if (error) {
        throw error;
    }
}
