import {
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { Picker } from '@react-native-picker/picker';
import { useState } from 'react';

import { MainTabsParamList } from '../../types/navigation';
import { useAuth } from '../../hooks/useAuth';
import { createPlace } from '../../services/placeService';
import { colors } from '../../theme/colors';

type Props = BottomTabScreenProps<MainTabsParamList, 'AddPlace'>;

const categories = [
    'Restaurant',
    'Cafe',
    'Bakery',
    'Bar',
];

export default function AddPlaceScreen({ navigation }: Props) {
    const { user } = useAuth();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('Restaurant');
    const [city, setCity] = useState('Sofia');
    const [address, setAddress] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    function validateForm() {
        if (name.trim().length < 2) {
            return 'Name must be at least 2 characters.';
        }

        if (description.trim().length < 10) {
            return 'Description must be at least 10 characters.';
        }

        if (city.trim().length < 2) {
            return 'City must be at least 2 characters.';
        }

        return '';
    }

    async function handleCreate() {
        if (!user) {
            return;
        }

        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        setError('');
        setIsSubmitting(true);

        try {
            await createPlace(
                user.id,
                {
                    name: name.trim(),
                    description: description.trim(),
                    category,
                    city: city.trim(),
                    address: address.trim() || null,
                    image_url: null,
                }
            );

            setName('');
            setDescription('');
            setCategory('Restaurant');
            setCity('Sofia');
            setAddress('');

            Alert.alert('Place created', 'Your place is now live.');
            navigation.navigate('ExploreTab');
        } catch (createError) {
            const message =
                createError instanceof Error
                    ? createError.message
                    : 'Could not create place.';

            setError(message);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={Platform.OS === 'ios' ? 'padding' : undefined}
            >
                <ScrollView
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                >
                    <Text style={styles.eyebrow}>ADD A PLACE</Text>
                    <Text style={styles.title}>Know somewhere good?</Text>
                    <Text style={styles.subtitle}>
                        Add it to CoffeeSpot. Photo upload comes next.
                    </Text>

                    <View style={styles.form}>
                        <Text style={styles.label}>Name</Text>
                        <TextInput
                            value={name}
                            onChangeText={setName}
                            placeholder="Place name"
                            placeholderTextColor="#9B9B93"
                            style={styles.input}
                        />

                        <Text style={styles.label}>Description</Text>
                        <TextInput
                            value={description}
                            onChangeText={setDescription}
                            multiline
                            textAlignVertical="top"
                            placeholder="What makes it worth visiting?"
                            placeholderTextColor="#9B9B93"
                            style={[styles.input, styles.textArea]}
                        />

                        <Text style={styles.label}>Category</Text>
                        <View style={styles.pickerWrap}>
                            <Picker
                                selectedValue={category}
                                onValueChange={(value) => setCategory(value)}
                            >
                                {categories.map((item) => (
                                    <Picker.Item
                                        key={item}
                                        label={item}
                                        value={item}
                                    />
                                ))}
                            </Picker>
                        </View>

                        <Text style={styles.label}>City</Text>
                        <TextInput
                            value={city}
                            onChangeText={setCity}
                            placeholder="Sofia"
                            placeholderTextColor="#9B9B93"
                            style={styles.input}
                        />

                        <Text style={styles.label}>Address</Text>
                        <TextInput
                            value={address}
                            onChangeText={setAddress}
                            placeholder="Optional"
                            placeholderTextColor="#9B9B93"
                            style={styles.input}
                        />

                        {error ? (
                            <Text style={styles.error}>{error}</Text>
                        ) : null}

                        <Pressable
                            disabled={isSubmitting}
                            onPress={handleCreate}
                            style={({ pressed }) => [
                                styles.button,
                                pressed && styles.buttonPressed,
                                isSubmitting && styles.buttonDisabled,
                            ]}
                        >
                            <Text style={styles.buttonText}>
                                {isSubmitting ? 'Creating...' : 'Create place'}
                            </Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    flex: { flex: 1 },
    safeArea: { flex: 1, backgroundColor: colors.background },
    content: { padding: 22, paddingTop: 28, paddingBottom: 50 },
    eyebrow: {
        color: colors.accent,
        fontWeight: '900',
        letterSpacing: 1.4,
        fontSize: 12,
    },
    title: { color: colors.text, fontSize: 36, fontWeight: '900', marginTop: 9 },
    subtitle: { color: colors.muted, fontSize: 16, lineHeight: 23, marginTop: 12 },
    form: { marginTop: 24 },
    label: {
        color: colors.text,
        fontWeight: '800',
        marginBottom: 8,
        marginTop: 16,
    },
    input: {
        minHeight: 54,
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 16,
        paddingHorizontal: 16,
        color: colors.text,
        fontSize: 16,
    },
    textArea: { minHeight: 120, paddingTop: 16 },
    pickerWrap: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 16,
        overflow: 'hidden',
    },
    error: { color: colors.danger, marginTop: 18 },
    button: {
        minHeight: 56,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary,
        borderRadius: 16,
        marginTop: 28,
    },
    buttonText: { color: colors.white, fontWeight: '900', fontSize: 16 },
    buttonPressed: { opacity: 0.85 },
    buttonDisabled: { opacity: 0.55 },
});
