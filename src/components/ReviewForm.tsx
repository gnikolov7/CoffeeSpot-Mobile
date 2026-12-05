import {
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
    createReview,
} from '../services/reviewService';

import {
    colors,
} from '../theme/colors';


type ReviewFormProps = {
    placeId: string;
    userId: string;
    onReviewCreated: () => void;
};


export default function ReviewForm({
    placeId,
    userId,
    onReviewCreated,
}: ReviewFormProps) {
    const [
        rating,
        setRating,
    ] = useState(5);

    const [
        comment,
        setComment,
    ] = useState('');

    const [
        error,
        setError,
    ] = useState('');

    const [
        isSubmitting,
        setIsSubmitting,
    ] = useState(false);


    async function handleSubmit() {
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
        setIsSubmitting(true);


        try {
            await createReview({
                place_id:
                    placeId,

                user_id:
                    userId,

                rating,

                comment:
                    comment.trim(),
            });


            setRating(5);
            setComment('');


            onReviewCreated();
        } catch (reviewError: any) {
            if (
                reviewError?.code
                === '23505'
            ) {
                setError(
                    'You have already '
                    + 'reviewed this place.'
                );

                return;
            }


            const message =
                reviewError
                    instanceof Error
                        ? reviewError.message
                        : 'Could not create review.';


            setError(message);
        } finally {
            setIsSubmitting(false);
        }
    }


    return (
        <View style={styles.container}>
            <Text style={styles.eyebrow}>
                YOUR REVIEW
            </Text>


            <View style={styles.ratingHeader}>
                <Text style={styles.label}>
                    Rating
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


            <View style={styles.ratingLabels}>
                <Text style={styles.ratingLabel}>
                    1
                </Text>

                <Text style={styles.ratingLabel}>
                    5
                </Text>
            </View>


            <Text style={styles.label}>
                Comment
            </Text>

            <TextInput
                value={comment}
                onChangeText={
                    setComment
                }
                multiline
                textAlignVertical="top"
                placeholder={
                    'What did you think '
                    + 'about this place?'
                }
                placeholderTextColor={
                    '#9B9B93'
                }
                style={styles.textArea}
            />


            {error ? (
                <Text style={styles.error}>
                    {error}
                </Text>
            ) : null}


            <Pressable
                disabled={
                    isSubmitting
                }
                onPress={
                    handleSubmit
                }
                style={
                    ({ pressed }) => [
                        styles.button,

                        pressed
                            && styles.buttonPressed,

                        isSubmitting
                            && styles.buttonDisabled,
                    ]
                }
            >
                <Text style={styles.buttonText}>
                    {isSubmitting
                        ? 'Publishing...'
                        : 'Publish review'}
                </Text>
            </Pressable>
        </View>
    );
}


const styles =
    StyleSheet.create({
        container: {
            backgroundColor:
                colors.surface,

            borderWidth: 1,

            borderColor:
                colors.border,

            borderRadius: 22,

            padding: 20,

            marginTop: 24,
        },

        eyebrow: {
            color: colors.accent,

            fontSize: 11,

            fontWeight: '900',

            letterSpacing: 1.3,

            marginBottom: 18,
        },

        ratingHeader: {
            flexDirection: 'row',

            alignItems: 'center',

            justifyContent:
                'space-between',

            marginBottom: 4,
        },

        label: {
            color: colors.text,

            fontWeight: '800',

            marginTop: 12,

            marginBottom: 8,
        },

        ratingValue: {
            color: colors.accent,

            fontSize: 20,

            fontWeight: '900',
        },

        ratingLabels: {
            flexDirection: 'row',

            justifyContent:
                'space-between',

            marginHorizontal: 14,

            marginTop: -4,

            marginBottom: 10,
        },

        ratingLabel: {
            color: colors.muted,

            fontSize: 11,
        },

        textArea: {
            minHeight: 120,

            backgroundColor:
                colors.background,

            borderWidth: 1,

            borderColor:
                colors.border,

            borderRadius: 16,

            padding: 16,

            color: colors.text,

            fontSize: 16,

            lineHeight: 22,
        },

        error: {
            color: colors.danger,

            marginTop: 14,

            lineHeight: 20,
        },

        button: {
            minHeight: 54,

            alignItems: 'center',

            justifyContent:
                'center',

            backgroundColor:
                colors.primary,

            borderRadius: 16,

            marginTop: 18,
        },

        buttonPressed: {
            opacity: 0.85,
        },

        buttonDisabled: {
            opacity: 0.55,
        },

        buttonText: {
            color: colors.white,

            fontWeight: '900',

            fontSize: 15,
        },
    });
    