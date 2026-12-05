import {
    Alert,
    Pressable,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import Slider
    from '@react-native-community/slider';

import {
    useState,
} from 'react';

import {
    PlaceReview,
} from '../types/models';

import {
    deleteReview,
    updateReview,
} from '../services/reviewService';

import {
    colors,
} from '../theme/colors';


type ReviewCardProps = {
    review: PlaceReview;
    isOwner: boolean;
    onReviewChanged: () => void;
};


export default function ReviewCard({
    review,
    isOwner,
    onReviewChanged,
}: ReviewCardProps) {
    const [
        isEditing,
        setIsEditing,
    ] = useState(false);

    const [
        rating,
        setRating,
    ] = useState(
        review.rating
    );

    const [
        comment,
        setComment,
    ] = useState(
        review.comment
    );

    const [
        error,
        setError,
    ] = useState('');

    const [
        isSaving,
        setIsSaving,
    ] = useState(false);


    function startEditing() {
        setRating(
            review.rating
        );

        setComment(
            review.comment
        );

        setError('');

        setIsEditing(true);
    }


    function cancelEditing() {
        setRating(
            review.rating
        );

        setComment(
            review.comment
        );

        setError('');

        setIsEditing(false);
    }


    async function handleSave() {
        if (
            comment
                .trim()
                .length < 5
        ) {
            setError(
                'Review must be at '
                + 'least 5 characters.'
            );

            return;
        }


        setError('');
        setIsSaving(true);


        try {
            await updateReview(
                review.id,
                {
                    rating,

                    comment:
                        comment.trim(),
                }
            );


            setIsEditing(false);

            onReviewChanged();
        } catch (updateError) {
            const message =
                updateError
                    instanceof Error
                        ? updateError.message
                        : 'Could not update review.';


            setError(message);
        } finally {
            setIsSaving(false);
        }
    }


    function confirmDelete() {
        Alert.alert(
            'Delete review?',
            'This review will be removed.',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },

                {
                    text: 'Delete',
                    style: 'destructive',

                    onPress:
                        handleDelete,
                },
            ]
        );
    }


    async function handleDelete() {
        try {
            await deleteReview(
                review.id
            );


            onReviewChanged();
        } catch (deleteError) {
            const message =
                deleteError
                    instanceof Error
                        ? deleteError.message
                        : 'Could not delete review.';


            Alert.alert(
                'Error',
                message
            );
        }
    }


    if (isEditing) {
        return (
            <View style={styles.card}>
                <View style={styles.header}>
                    <Text style={styles.author}>
                        {
                            review.profiles
                                ?.username
                            ?? 'CoffeeSpot user'
                        }
                    </Text>

                    <Text style={styles.ratingValue}>
                        ★ {rating}
                    </Text>
                </View>


                <Slider
                    minimumValue={1}
                    maximumValue={5}
                    step={1}
                    value={rating}
                    onValueChange={
                        value =>
                            setRating(
                                Number(value)
                            )
                    }
                    minimumTrackTintColor={
                        colors.primary
                    }
                    maximumTrackTintColor={
                        colors.border
                    }
                    thumbTintColor={
                        colors.accent
                    }
                />


                <TextInput
                    value={comment}
                    onChangeText={
                        setComment
                    }
                    multiline
                    textAlignVertical="top"
                    style={styles.textArea}
                />


                {error ? (
                    <Text style={styles.error}>
                        {error}
                    </Text>
                ) : null}


                <View style={styles.editActions}>
                    <Pressable
                        disabled={
                            isSaving
                        }
                        onPress={
                            handleSave
                        }
                        style={styles.saveButton}
                    >
                        <Text
                            style={
                                styles.saveButtonText
                            }
                        >
                            {isSaving
                                ? 'Saving...'
                                : 'Save'}
                        </Text>
                    </Pressable>


                    <Pressable
                        disabled={
                            isSaving
                        }
                        onPress={
                            cancelEditing
                        }
                        style={styles.cancelButton}
                    >
                        <Text
                            style={
                                styles.cancelButtonText
                            }
                        >
                            Cancel
                        </Text>
                    </Pressable>
                </View>
            </View>
        );
    }


    return (
        <View style={styles.card}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.author}>
                        {
                            review.profiles
                                ?.username
                            ?? 'CoffeeSpot user'
                        }
                    </Text>

                    <Text style={styles.date}>
                        {
                            new Date(
                                review.created_at
                            )
                                .toLocaleDateString()
                        }
                    </Text>
                </View>


                <Text style={styles.ratingValue}>
                    ★ {review.rating}
                </Text>
            </View>


            <Text style={styles.comment}>
                {review.comment}
            </Text>


            {isOwner ? (
                <View style={styles.actions}>
                    <Pressable
                        onPress={
                            startEditing
                        }
                    >
                        <Text style={styles.editText}>
                            Edit
                        </Text>
                    </Pressable>


                    <Pressable
                        onPress={
                            confirmDelete
                        }
                    >
                        <Text style={styles.deleteText}>
                            Delete
                        </Text>
                    </Pressable>
                </View>
            ) : null}
        </View>
    );
}


const styles =
    StyleSheet.create({
        card: {
            backgroundColor:
                colors.surface,

            borderWidth: 1,

            borderColor:
                colors.border,

            borderRadius: 18,

            padding: 17,

            marginBottom: 12,
        },

        header: {
            flexDirection: 'row',

            justifyContent:
                'space-between',

            alignItems: 'center',
        },

        author: {
            color: colors.text,

            fontWeight: '900',

            fontSize: 15,
        },

        date: {
            color: colors.muted,

            fontSize: 11,

            marginTop: 3,
        },

        ratingValue: {
            color: colors.accent,

            fontWeight: '900',

            fontSize: 17,
        },

        comment: {
            color: colors.text,

            fontSize: 15,

            lineHeight: 22,

            marginTop: 14,
        },

        actions: {
            flexDirection: 'row',

            gap: 20,

            marginTop: 18,
        },

        editText: {
            color: colors.primary,

            fontWeight: '900',
        },

        deleteText: {
            color: colors.danger,

            fontWeight: '900',
        },

        textArea: {
            minHeight: 105,

            backgroundColor:
                colors.background,

            borderWidth: 1,

            borderColor:
                colors.border,

            borderRadius: 14,

            padding: 14,

            color: colors.text,

            marginTop: 12,

            lineHeight: 21,
        },

        error: {
            color: colors.danger,

            marginTop: 12,
        },

        editActions: {
            flexDirection: 'row',

            gap: 10,

            marginTop: 16,
        },

        saveButton: {
            flex: 1,

            minHeight: 46,

            alignItems: 'center',

            justifyContent:
                'center',

            backgroundColor:
                colors.primary,

            borderRadius: 14,
        },

        saveButtonText: {
            color: colors.white,

            fontWeight: '900',
        },

        cancelButton: {
            flex: 1,

            minHeight: 46,

            alignItems: 'center',

            justifyContent:
                'center',

            borderWidth: 1,

            borderColor:
                colors.border,

            borderRadius: 14,
        },

        cancelButtonText: {
            color: colors.text,

            fontWeight: '800',
        },
    });
    