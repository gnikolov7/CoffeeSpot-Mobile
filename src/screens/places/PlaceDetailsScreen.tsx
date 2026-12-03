import {
    ActivityIndicator,
    ScrollView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useEffect, useState } from 'react';

import { ExploreStackParamList } from '../../types/navigation';
import { PlaceDetails } from '../../types/models';
import { getPlaceById } from '../../services/placeService';
import { colors } from '../../theme/colors';

type Props = NativeStackScreenProps<ExploreStackParamList, 'PlaceDetails'>;

export default function PlaceDetailsScreen({ route }: Props) {
    const { placeId } = route.params;

    const [place, setPlace] = useState<PlaceDetails | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let isActive = true;

        async function loadPlace() {
            setIsLoading(true);
            setError('');

            try {
                const loadedPlace = await getPlaceById(placeId);

                if (isActive) {
                    setPlace(loadedPlace);
                }
            } catch (loadError) {
                const message =
                    loadError instanceof Error
                        ? loadError.message
                        : 'Could not load place.';

                if (isActive) {
                    setError(message);
                }
            } finally {
                if (isActive) {
                    setIsLoading(false);
                }
            }
        }

        loadPlace();

        return () => {
            isActive = false;
        };
    }, [placeId]);

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={colors.primary} />
            </View>
        );
    }

    if (error || !place) {
        return (
            <View style={styles.center}>
                <Text style={styles.error}>{error || 'Place not found.'}</Text>
            </View>
        );
    }

    const reviews = place.reviews ?? [];
    const average = getAverageRating(reviews);

    return (
        <ScrollView
            style={styles.screen}
            contentContainerStyle={styles.content}
        >
            <Text style={styles.meta}>
                {place.category} · {place.city}
            </Text>

            <Text style={styles.title}>{place.name}</Text>

            <View style={styles.ratingRow}>
                <Text style={styles.rating}>
                    {reviews.length > 0
                        ? `★ ${average.toFixed(1)}`
                        : 'No rating yet'}
                </Text>

                <Text style={styles.reviewCount}>
                    {reviews.length} {reviews.length === 1 ? 'review' : 'reviews'}
                </Text>
            </View>

            <Text style={styles.description}>{place.description}</Text>

            {place.address ? (
                <View style={styles.infoBox}>
                    <Text style={styles.infoLabel}>ADDRESS</Text>
                    <Text style={styles.infoValue}>{place.address}</Text>
                </View>
            ) : null}

            <View style={styles.reviewsSection}>
                <Text style={styles.sectionTitle}>Reviews</Text>

                {reviews.length === 0 ? (
                    <Text style={styles.emptyText}>No reviews yet.</Text>
                ) : (
                    reviews.map((review) => (
                        <View key={review.id} style={styles.reviewCard}>
                            <View style={styles.reviewHeader}>
                                <Text style={styles.reviewAuthor}>
                                    {review.profiles?.username ?? 'CoffeeSpot user'}
                                </Text>

                                <Text style={styles.reviewRating}>
                                    ★ {review.rating}
                                </Text>
                            </View>

                            <Text style={styles.reviewComment}>
                                {review.comment}
                            </Text>
                        </View>
                    ))
                )}
            </View>
        </ScrollView>
    );
}

function getAverageRating(reviews: { rating: number }[]) {
    if (reviews.length === 0) {
        return 0;
    }

    const total = reviews.reduce(
        (sum, review) => sum + Number(review.rating),
        0
    );

    return total / reviews.length;
}

const styles = StyleSheet.create({
    screen: { flex: 1, backgroundColor: colors.background },
    content: { padding: 22, paddingBottom: 50 },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background,
        padding: 24,
    },
    error: { color: colors.danger, textAlign: 'center' },
    meta: {
        color: colors.accent,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 1,
        fontSize: 12,
    },
    title: { color: colors.text, fontWeight: '900', fontSize: 38, marginTop: 8 },
    ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 12, marginTop: 14 },
    rating: { color: colors.primary, fontWeight: '900' },
    reviewCount: { color: colors.muted },
    description: { color: colors.text, fontSize: 17, lineHeight: 26, marginTop: 24 },
    infoBox: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 18,
        padding: 18,
        marginTop: 24,
    },
    infoLabel: { color: colors.muted, fontSize: 11, fontWeight: '900', letterSpacing: 1.2 },
    infoValue: { color: colors.text, fontSize: 16, fontWeight: '700', marginTop: 6 },
    reviewsSection: { marginTop: 38 },
    sectionTitle: { color: colors.text, fontSize: 28, fontWeight: '900', marginBottom: 16 },
    emptyText: { color: colors.muted },
    reviewCard: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 18,
        padding: 17,
        marginBottom: 12,
    },
    reviewHeader: { flexDirection: 'row', justifyContent: 'space-between' },
    reviewAuthor: { color: colors.text, fontWeight: '900' },
    reviewRating: { color: colors.accent, fontWeight: '900' },
    reviewComment: { color: colors.text, lineHeight: 21, marginTop: 10 },
});
