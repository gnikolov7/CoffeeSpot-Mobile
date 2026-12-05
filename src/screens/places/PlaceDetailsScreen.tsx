import {
    ActivityIndicator,
    Alert,
    Image,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import {
    RouteProp,
    useFocusEffect,
    useNavigation,
    useRoute,
} from '@react-navigation/native';

import {
    useCallback,
    useState,
} from 'react';

import {
    ExploreStackParamList,
} from '../../types/navigation';

import {
    PlaceDetails,
} from '../../types/models';

import {
    deletePlace,
    getPlaceById,
} from '../../services/placeService';

import {
    useAuth,
} from '../../hooks/useAuth';

import {
    colors,
} from '../../theme/colors';

import ReviewForm
    from '../../components/ReviewForm';

import ReviewCard
    from '../../components/ReviewCard';


type DetailsRoute =
    RouteProp<
        ExploreStackParamList,
        'PlaceDetails'
    >;


export default function PlaceDetailsScreen() {
    const navigation =
        useNavigation<any>();

    const route =
        useRoute<DetailsRoute>();

    const {
        user,
    } = useAuth();

    const {
        placeId,
    } = route.params;

    const [
        place,
        setPlace,
    ] = useState<PlaceDetails | null>(
        null
    );

    const [
        isLoading,
        setIsLoading,
    ] = useState(true);

    const [
        error,
        setError,
    ] = useState('');


    const loadPlace =
        useCallback(
            async () => {
                setIsLoading(true);

                setError('');


                try {
                    const loadedPlace =
                        await getPlaceById(
                            placeId
                        );


                    setPlace(
                        loadedPlace
                    );
                } catch (loadError) {
                    const message =
                        loadError
                            instanceof Error
                                ? loadError.message
                                : 'Could not load place.';


                    setError(
                        message
                    );
                } finally {
                    setIsLoading(false);
                }
            },
            [
                placeId,
            ]
        );


    useFocusEffect(
        useCallback(
            () => {
                loadPlace();
            },
            [
                loadPlace,
            ]
        )
    );


    function confirmDeletePlace() {
        Alert.alert(
            'Delete place?',
            'This cannot be undone.',
            [
                {
                    text: 'Cancel',
                    style: 'cancel',
                },

                {
                    text: 'Delete',
                    style: 'destructive',

                    onPress:
                        handleDeletePlace,
                },
            ]
        );
    }


    async function handleDeletePlace() {
        try {
            await deletePlace(
                placeId
            );


            navigation.goBack();
        } catch (deleteError) {
            const message =
                deleteError
                    instanceof Error
                        ? deleteError.message
                        : 'Could not delete place.';


            Alert.alert(
                'Error',
                message
            );
        }
    }


    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator
                    size="large"
                    color={
                        colors.primary
                    }
                />

                <Text style={styles.loadingText}>
                    Loading place...
                </Text>
            </View>
        );
    }


    if (
        error
        || !place
    ) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>
                    {
                        error
                        || 'Place not found.'
                    }
                </Text>
            </View>
        );
    }


    const reviews =
        [
            ...(place.reviews ?? []),
        ]
            .sort(
                (
                    firstReview,
                    secondReview
                ) =>
                    new Date(
                        secondReview.created_at
                    )
                        .getTime()
                    -
                    new Date(
                        firstReview.created_at
                    )
                        .getTime()
            );


    const averageRating =
        getAverageRating(
            reviews
        );


    const isPlaceOwner =
        user?.id
        === place.owner_id;


    const currentUserReview =
        reviews.find(
            review =>
                review.user_id
                === user?.id
        );


    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={
                styles.content
            }
            keyboardShouldPersistTaps="handled"
        >
            {place.image_url ? (
                <Image
                    source={{
                        uri:
                            place.image_url,
                    }}
                    style={styles.image}
                />
            ) : (
                <View
                    style={[
                        styles.image,
                        styles.placeholder,
                    ]}
                >
                    <Text
                        style={
                            styles.placeholderIcon
                        }
                    >
                        ✳
                    </Text>
                </View>
            )}


            <Text style={styles.meta}>
                {place.category}
                {' · '}
                {place.city}
            </Text>


            <Text style={styles.title}>
                {place.name}
            </Text>


            <View style={styles.ratingRow}>
                <Text style={styles.rating}>
                    {reviews.length > 0
                        ? (
                            `★ ${
                                averageRating
                                    .toFixed(1)
                            }`
                        )
                        : 'No rating yet'}
                </Text>

                <Text
                    style={
                        styles.reviewCount
                    }
                >
                    {reviews.length}
                    {' '}

                    {reviews.length === 1
                        ? 'review'
                        : 'reviews'}
                </Text>
            </View>


            <Text style={styles.description}>
                {place.description}
            </Text>


            {place.address ? (
                <View style={styles.infoBox}>
                    <Text
                        style={
                            styles.infoLabel
                        }
                    >
                        ADDRESS
                    </Text>

                    <Text
                        style={
                            styles.infoValue
                        }
                    >
                        {place.address}
                    </Text>
                </View>
            ) : null}


            {isPlaceOwner ? (
                <View style={styles.ownerActions}>
                    <Pressable
                        onPress={
                            () =>
                                navigation.navigate(
                                    'EditPlace',
                                    {
                                        placeId:
                                            place.id,
                                    }
                                )
                        }
                        style={styles.editButton}
                    >
                        <Text
                            style={
                                styles.editButtonText
                            }
                        >
                            Edit place
                        </Text>
                    </Pressable>


                    <Pressable
                        onPress={
                            confirmDeletePlace
                        }
                        style={styles.deleteButton}
                    >
                        <Text
                            style={
                                styles.deleteButtonText
                            }
                        >
                            Delete
                        </Text>
                    </Pressable>
                </View>
            ) : null}


            <View style={styles.reviewsSection}>
                <View style={styles.reviewsHeading}>
                    <View>
                        <Text style={styles.eyebrow}>
                            COMMUNITY
                        </Text>

                        <Text style={styles.sectionTitle}>
                            Reviews.
                        </Text>
                    </View>


                    {reviews.length > 0 ? (
                        <Text
                            style={
                                styles.averageBadge
                            }
                        >
                            ★ {
                                averageRating
                                    .toFixed(1)
                            }
                        </Text>
                    ) : null}
                </View>


                {
                    user
                    && !currentUserReview
                    ? (
                        <ReviewForm
                            placeId={
                                place.id
                            }
                            userId={
                                user.id
                            }
                            onReviewCreated={
                                loadPlace
                            }
                        />
                    )
                    : null
                }


                <View style={styles.reviewList}>
                    {reviews.length === 0 ? (
                        <View style={styles.emptyState}>
                            <Text
                                style={
                                    styles.emptyTitle
                                }
                            >
                                No reviews yet.
                            </Text>

                            <Text
                                style={
                                    styles.emptyText
                                }
                            >
                                Be the first person
                                to share an opinion.
                            </Text>
                        </View>
                    ) : (
                        reviews.map(
                            review => (
                                <ReviewCard
                                    key={
                                        review.id
                                    }
                                    review={
                                        review
                                    }
                                    isOwner={
                                        review.user_id
                                        === user?.id
                                    }
                                    onReviewChanged={
                                        loadPlace
                                    }
                                />
                            )
                        )
                    )}
                </View>
            </View>
        </ScrollView>
    );
}


function getAverageRating(
    reviews: {
        rating: number;
    }[]
) {
    if (
        reviews.length === 0
    ) {
        return 0;
    }


    const total =
        reviews.reduce(
            (
                sum,
                review
            ) =>
                sum
                + Number(
                    review.rating
                ),
            0
        );


    return (
        total
        / reviews.length
    );
}


const styles =
    StyleSheet.create({
        screen: {
            flex: 1,

            backgroundColor:
                colors.background,
        },

        content: {
            padding: 20,

            paddingBottom: 60,
        },

        center: {
            flex: 1,

            alignItems: 'center',

            justifyContent:
                'center',

            backgroundColor:
                colors.background,

            padding: 24,
        },

        loadingText: {
            color: colors.muted,

            marginTop: 12,
        },

        error: {
            color: colors.danger,

            textAlign: 'center',
        },

        image: {
            width: '100%',

            height: 260,

            borderRadius: 24,

            backgroundColor:
                '#E4DDD0',

            marginBottom: 24,
        },

        placeholder: {
            alignItems: 'center',

            justifyContent:
                'center',
        },

        placeholderIcon: {
            color: colors.primary,

            fontSize: 50,
        },

        meta: {
            color: colors.accent,

            fontWeight: '900',

            textTransform:
                'uppercase',

            letterSpacing: 1,

            fontSize: 12,
        },

        title: {
            color: colors.text,

            fontWeight: '900',

            fontSize: 38,

            marginTop: 8,
        },

        ratingRow: {
            flexDirection: 'row',

            alignItems: 'center',

            gap: 12,

            marginTop: 14,
        },

        rating: {
            color: colors.primary,

            fontWeight: '900',

            fontSize: 17,
        },

        reviewCount: {
            color: colors.muted,
        },

        description: {
            color: colors.text,

            fontSize: 17,

            lineHeight: 26,

            marginTop: 24,
        },

        infoBox: {
            backgroundColor:
                colors.surface,

            borderWidth: 1,

            borderColor:
                colors.border,

            borderRadius: 18,

            padding: 18,

            marginTop: 24,
        },

        infoLabel: {
            color: colors.muted,

            fontSize: 11,

            fontWeight: '900',

            letterSpacing: 1.2,
        },

        infoValue: {
            color: colors.text,

            fontSize: 16,

            fontWeight: '700',

            marginTop: 6,
        },

        ownerActions: {
            flexDirection: 'row',

            gap: 12,

            marginTop: 24,
        },

        editButton: {
            flex: 1,

            backgroundColor:
                colors.primary,

            alignItems: 'center',

            justifyContent:
                'center',

            minHeight: 52,

            borderRadius: 16,
        },

        editButtonText: {
            color: colors.white,

            fontWeight: '900',
        },

        deleteButton: {
            minHeight: 52,

            paddingHorizontal: 18,

            alignItems: 'center',

            justifyContent:
                'center',

            borderRadius: 16,

            borderWidth: 1,

            borderColor:
                colors.danger,
        },

        deleteButtonText: {
            color: colors.danger,

            fontWeight: '900',
        },

        reviewsSection: {
            marginTop: 42,
        },

        reviewsHeading: {
            flexDirection: 'row',

            alignItems: 'flex-end',

            justifyContent:
                'space-between',

            marginBottom: 6,
        },

        eyebrow: {
            color: colors.accent,

            fontWeight: '900',

            letterSpacing: 1.3,

            fontSize: 11,
        },

        sectionTitle: {
            color: colors.text,

            fontSize: 29,

            fontWeight: '900',

            marginTop: 5,
        },

        averageBadge: {
            color: colors.primary,

            backgroundColor:
                colors.surface,

            borderWidth: 1,

            borderColor:
                colors.border,

            borderRadius: 20,

            paddingHorizontal: 13,

            paddingVertical: 8,

            fontWeight: '900',
        },

        reviewList: {
            marginTop: 20,
        },

        emptyState: {
            alignItems: 'center',

            paddingVertical: 32,
        },

        emptyTitle: {
            color: colors.text,

            fontSize: 20,

            fontWeight: '900',
        },

        emptyText: {
            color: colors.muted,

            marginTop: 7,

            textAlign: 'center',
        },
    });

    