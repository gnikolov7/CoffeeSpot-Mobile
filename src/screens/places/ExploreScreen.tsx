import {
    ActivityIndicator,
    FlatList,
    Pressable,
    RefreshControl,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useCallback, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';

import { ExploreStackParamList } from '../../types/navigation';
import { Place } from '../../types/models';
import { getAllPlaces } from '../../services/placeService';
import { colors } from '../../theme/colors';

type Props = NativeStackScreenProps<ExploreStackParamList, 'Explore'>;

export default function ExploreScreen({ navigation }: Props) {
    const [places, setPlaces] = useState<Place[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isRefreshing, setIsRefreshing] = useState(false);
    const [error, setError] = useState('');

    const loadPlaces = useCallback(async (refresh = false) => {
        if (refresh) {
            setIsRefreshing(true);
        } else {
            setIsLoading(true);
        }

        setError('');

        try {
            const loadedPlaces = await getAllPlaces();
            setPlaces(loadedPlaces);
        } catch (loadError) {
            const message =
                loadError instanceof Error
                    ? loadError.message
                    : 'Could not load places.';

            setError(message);
        } finally {
            setIsLoading(false);
            setIsRefreshing(false);
        }
    }, []);

    useFocusEffect(
        useCallback(() => {
            loadPlaces();
        }, [loadPlaces])
    );

    if (isLoading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color={colors.primary} />
                <Text style={styles.loadingText}>Finding good places...</Text>
            </View>
        );
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <FlatList
                data={places}
                keyExtractor={(place) => place.id}
                contentContainerStyle={styles.content}
                refreshControl={
                    <RefreshControl
                        refreshing={isRefreshing}
                        onRefresh={() => loadPlaces(true)}
                        tintColor={colors.primary}
                    />
                }
                ListHeaderComponent={
                    <View style={styles.header}>
                        <Text style={styles.eyebrow}>COFFEESPOT</Text>
                        <Text style={styles.title}>
                            Find your next{`\n`}favorite place.
                        </Text>
                        <Text style={styles.subtitle}>
                            Restaurants, cafés, bakeries and bars worth discovering.
                        </Text>

                        {error ? (
                            <Text style={styles.error}>{error}</Text>
                        ) : null}
                    </View>
                }
                ListEmptyComponent={
                    <View style={styles.empty}>
                        <Text style={styles.emptyTitle}>No places yet.</Text>
                        <Text style={styles.emptyText}>
                            Add the first CoffeeSpot place.
                        </Text>
                    </View>
                }
                renderItem={({ item }) => {
                    const reviews = item.reviews ?? [];
                    const average = getAverageRating(reviews);

                    return (
                        <Pressable
                            onPress={() =>
                                navigation.navigate('PlaceDetails', {
                                    placeId: item.id,
                                })
                            }
                            style={({ pressed }) => [
                                styles.card,
                                pressed && styles.cardPressed,
                            ]}
                        >
                            <Text style={styles.meta}>
                                {item.category} · {item.city}
                            </Text>

                            <Text style={styles.cardTitle}>{item.name}</Text>

                            <Text numberOfLines={2} style={styles.description}>
                                {item.description}
                            </Text>

                            <View style={styles.ratingRow}>
                                <Text style={styles.rating}>
                                    {reviews.length > 0
                                        ? `★ ${average.toFixed(1)}`
                                        : 'New'}
                                </Text>

                                <Text style={styles.reviewCount}>
                                    {reviews.length} reviews
                                </Text>
                            </View>
                        </Pressable>
                    );
                }}
            />
        </SafeAreaView>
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
    safeArea: { flex: 1, backgroundColor: colors.background },
    center: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background,
    },
    loadingText: { color: colors.muted, marginTop: 14 },
    content: { padding: 20, paddingBottom: 40 },
    header: { paddingTop: 16, paddingBottom: 26 },
    eyebrow: {
        color: colors.accent,
        fontSize: 13,
        fontWeight: '900',
        letterSpacing: 1.5,
        marginBottom: 12,
    },
    title: { color: colors.text, fontSize: 38, fontWeight: '900', lineHeight: 42 },
    subtitle: {
        color: colors.muted,
        fontSize: 16,
        lineHeight: 23,
        marginTop: 14,
        maxWidth: 320,
    },
    error: { color: colors.danger, marginTop: 18 },
    empty: { alignItems: 'center', paddingVertical: 60 },
    emptyTitle: { color: colors.text, fontSize: 22, fontWeight: '800' },
    emptyText: { color: colors.muted, marginTop: 8 },
    card: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 22,
        padding: 18,
        marginBottom: 16,
    },
    cardPressed: { opacity: 0.82 },
    meta: {
        color: colors.accent,
        fontWeight: '800',
        fontSize: 12,
        textTransform: 'uppercase',
        marginBottom: 8,
    },
    cardTitle: { color: colors.text, fontWeight: '900', fontSize: 23 },
    description: { color: colors.muted, fontSize: 15, lineHeight: 21, marginTop: 8 },
    ratingRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 16,
    },
    rating: { color: colors.primary, fontWeight: '900' },
    reviewCount: { color: colors.muted, fontSize: 12 },
});
