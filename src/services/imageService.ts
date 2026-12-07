import {
    decode,
} from 'base64-arraybuffer';

import {
    supabase,
} from '../lib/supabase';


type PlaceImage = {
    base64: string;
    fileName?: string | null;
    mimeType?: string | null;
};


export async function uploadPlaceImage(
    userId: string,
    image: PlaceImage
) {
    const extension =
        getImageExtension(
            image.fileName,
            image.mimeType
        );

    const uniquePart =
        Math.random()
            .toString(36)
            .slice(2, 8);

    const filePath =
        `${userId}/`
        + `${Date.now()}-`
        + `${uniquePart}.`
        + extension;

    const contentType =
        image.mimeType
        ?? getContentType(
            extension
        );


    const {
        error,
    } = await supabase
        .storage
        .from('place-images')
        .upload(
            filePath,
            decode(
                image.base64
            ),
            {
                contentType,
                upsert: false,
            }
        );


    if (error) {
        throw error;
    }


    const {
        data,
    } = supabase
        .storage
        .from('place-images')
        .getPublicUrl(
            filePath
        );


    return data.publicUrl;
}


function getImageExtension(
    fileName?: string | null,
    mimeType?: string | null
) {
    const extension =
        fileName
            ?.split('.')
            .pop()
            ?.toLowerCase();


    if (
        extension === 'jpg'
        || extension === 'jpeg'
        || extension === 'png'
        || extension === 'webp'
        || extension === 'heic'
    ) {
        return extension;
    }


    if (
        mimeType === 'image/png'
    ) {
        return 'png';
    }

    if (
        mimeType === 'image/webp'
    ) {
        return 'webp';
    }

    if (
        mimeType === 'image/heic'
    ) {
        return 'heic';
    }


    return 'jpg';
}


function getContentType(
    extension: string
) {
    if (
        extension === 'png'
    ) {
        return 'image/png';
    }

    if (
        extension === 'webp'
    ) {
        return 'image/webp';
    }

    if (
        extension === 'heic'
    ) {
        return 'image/heic';
    }


    return 'image/jpeg';
}
