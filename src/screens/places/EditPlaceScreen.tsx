import {
    ActivityIndicator,
    Alert,
    KeyboardAvoidingView,
    Platform,
    Pressable,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    View,
} from 'react-native';

import {
    SafeAreaView,
} from 'react-native-safe-area-context';

import {
    Picker,
} from '@react-native-picker/picker';

import {
    NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {
    useEffect,
    useState,
} from 'react';

import {
    ExploreStackParamList,
} from '../../types/navigation';

import {
    getPlaceById,
    updatePlace,
} from '../../services/placeService';

import {
    useAuth,
} from '../../hooks/useAuth';

import {
    colors,
} from '../../theme/colors';


type Props =
    NativeStackScreenProps<
        ExploreStackParamList,
        'EditPlace'
    >;


const categories = [
    'Restaurant',
    'Cafe',
    'Bakery',
    'Bar',
];


export default function EditPlaceScreen({
    route,
    navigation,
}: Props) {
    const {
        placeId,
    } = route.params;

    const {
        user,
    } = useAuth();

    const [
        name,
        setName,
    ] = useState('');

    const [
        description,
        setDescription,
    ] = useState('');

    const [
        category,
        setCategory,
    ] = useState(
        'Restaurant'
    );

    const [
        city,
        setCity,
    ] = useState('');

    const [
        address,
        setAddress,
    ] = useState('');

    const [
        imageUrl,
        setImageUrl,
    ] = useState<
        string | null
    >(null);

    const [
        isLoading,
        setIsLoading,
    ] = useState(true);

    const [
        isSaving,
        setIsSaving,
    ] = useState(false);

    const [
        error,
        setError,
    ] = useState('');


    useEffect(
        () => {
            loadPlace();
        },
        [
            placeId,
        ]
    );


    async function loadPlace() {
        setIsLoading(
            true
        );

        setError('');


        try {
            const place =
                await getPlaceById(
                    placeId
                );


            if (
                !user
                || place.owner_id
                !== user.id
            ) {
                setError(
                    'You can only edit '
                    + 'your own places.'
                );

                return;
            }


            setName(
                place.name
            );

            setDescription(
                place.description
            );

            setCategory(
                place.category
            );

            setCity(
                place.city
            );

            setAddress(
                place.address
                ?? ''
            );

            setImageUrl(
                place.image_url
                ?? null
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
            setIsLoading(
                false
            );
        }
    }


    function validateForm() {
        if (
            !name.trim()
        ) {
            return (
                'Name is required.'
            );
        }


        if (
            name.trim().length
            < 2
        ) {
            return (
                'Name must be at '
                + 'least 2 characters.'
            );
        }


        if (
            description
                .trim()
                .length < 10
        ) {
            return (
                'Description must be at '
                + 'least 10 characters.'
            );
        }


        if (
            city.trim().length
            < 2
        ) {
            return (
                'City must be at '
                + 'least 2 characters.'
            );
        }


        return '';
    }


    async function handleSave() {
        const validationError =
            validateForm();


        if (
            validationError
        ) {
            setError(
                validationError
            );

            return;
        }


        setError('');
        setIsSaving(true);


        try {
            await updatePlace(
                placeId,
                {
                    name:
                        name.trim(),

                    description:
                        description.trim(),

                    category,

                    city:
                        city.trim(),

                    address:
                        address.trim()
                        || null,

                    image_url:
                        imageUrl,
                }
            );


            Alert.alert(
                'Place updated',
                'Your changes were saved.'
            );


            navigation.goBack();
        } catch (saveError) {
            const message =
                saveError
                    instanceof Error
                    ? saveError.message
                    : 'Could not update place.';


            setError(
                message
            );
        } finally {
            setIsSaving(
                false
            );
        }
    }


    if (
        isLoading
    ) {
        return (
            <View
                style={
                    styles.center
                }
            >
                <ActivityIndicator
                    size="large"
                    color={
                        colors.primary
                    }
                />

                <Text
                    style={
                        styles.loadingText
                    }
                >
                    Loading place...
                </Text>
            </View>
        );
    }


    return (
        <SafeAreaView
            style={
                styles.safeArea
            }
            edges={[
                'bottom',
            ]}
        >
            <KeyboardAvoidingView
                style={
                    styles.flex
                }
                behavior={
                    Platform.OS
                        === 'ios'
                        ? 'padding'
                        : undefined
                }
            >
                <ScrollView
                    contentContainerStyle={
                        styles.content
                    }
                    keyboardShouldPersistTaps="handled"
                >
                    <Text
                        style={
                            styles.eyebrow
                        }
                    >
                        EDIT PLACE
                    </Text>

                    <Text
                        style={
                            styles.title
                        }
                    >
                        Update the details.
                    </Text>


                    {error ? (
                        <Text
                            style={
                                styles.error
                            }
                        >
                            {error}
                        </Text>
                    ) : null}


                    <Text
                        style={
                            styles.label
                        }
                    >
                        Name
                    </Text>

                    <TextInput
                        value={
                            name
                        }
                        onChangeText={
                            setName
                        }
                        placeholder="Place name"
                        placeholderTextColor="#9B9B93"
                        style={
                            styles.input
                        }
                    />


                    <Text
                        style={
                            styles.label
                        }
                    >
                        Description
                    </Text>

                    <TextInput
                        value={
                            description
                        }
                        onChangeText={
                            setDescription
                        }
                        multiline
                        textAlignVertical="top"
                        placeholder="Description"
                        placeholderTextColor="#9B9B93"
                        style={[
                            styles.input,
                            styles.textArea,
                        ]}
                    />


                    <Text
                        style={
                            styles.label
                        }
                    >
                        Category
                    </Text>

                    <View
                        style={
                            styles.pickerWrap
                        }
                    >
                        <Picker
                            selectedValue={
                                category
                            }
                            onValueChange={
                                value =>
                                    setCategory(
                                        value
                                    )
                            }
                        >
                            {categories.map(
                                item => (
                                    <Picker.Item
                                        key={
                                            item
                                        }
                                        label={
                                            item
                                        }
                                        value={
                                            item
                                        }
                                    />
                                )
                            )}
                        </Picker>
                    </View>


                    <Text
                        style={
                            styles.label
                        }
                    >
                        City
                    </Text>

                    <TextInput
                        value={
                            city
                        }
                        onChangeText={
                            setCity
                        }
                        placeholder="City"
                        placeholderTextColor="#9B9B93"
                        style={
                            styles.input
                        }
                    />


                    <Text
                        style={
                            styles.label
                        }
                    >
                        Address
                    </Text>

                    <TextInput
                        value={
                            address
                        }
                        onChangeText={
                            setAddress
                        }
                        placeholder="Optional"
                        placeholderTextColor="#9B9B93"
                        style={
                            styles.input
                        }
                    />


                    <Pressable
                        disabled={
                            isSaving
                            || error
                                === 'You can only edit your own places.'
                        }
                        onPress={
                            handleSave
                        }
                        style={
                            ({ pressed }) => [
                                styles.button,

                                pressed
                                    && styles.buttonPressed,

                                isSaving
                                    && styles.buttonDisabled,
                            ]
                        }
                    >
                        <Text
                            style={
                                styles.buttonText
                            }
                        >
                            {
                                isSaving
                                    ? 'Saving...'
                                    : 'Save changes'
                            }
                        </Text>
                    </Pressable>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}


const styles =
    StyleSheet.create({
        flex: {
            flex: 1,
        },

        safeArea: {
            flex: 1,
            backgroundColor:
                colors.background,
        },

        center: {
            flex: 1,
            alignItems:
                'center',
            justifyContent:
                'center',
            backgroundColor:
                colors.background,
        },

        loadingText: {
            color:
                colors.muted,
            marginTop: 14,
        },

        content: {
            padding: 22,
            paddingBottom: 50,
        },

        eyebrow: {
            color:
                colors.accent,
            fontWeight:
                '900',
            letterSpacing:
                1.4,
            fontSize: 12,
        },

        title: {
            color:
                colors.text,
            fontSize: 32,
            fontWeight:
                '900',
            marginTop: 9,
            marginBottom: 10,
        },

        label: {
            color:
                colors.text,
            fontWeight:
                '800',
            marginBottom: 8,
            marginTop: 16,
        },

        input: {
            minHeight: 54,
            backgroundColor:
                colors.surface,
            borderWidth: 1,
            borderColor:
                colors.border,
            borderRadius: 16,
            paddingHorizontal: 16,
            color:
                colors.text,
            fontSize: 16,
        },

        textArea: {
            minHeight: 120,
            paddingTop: 16,
        },

        pickerWrap: {
            backgroundColor:
                colors.surface,
            borderWidth: 1,
            borderColor:
                colors.border,
            borderRadius: 16,
            overflow: 'hidden',
        },

        error: {
            color:
                colors.danger,
            marginTop: 14,
            lineHeight: 20,
        },

        button: {
            minHeight: 56,
            alignItems:
                'center',
            justifyContent:
                'center',
            backgroundColor:
                colors.primary,
            borderRadius: 16,
            marginTop: 28,
        },

        buttonPressed: {
            opacity: 0.85,
        },

        buttonDisabled: {
            opacity: 0.55,
        },

        buttonText: {
            color:
                colors.white,
            fontWeight:
                '900',
            fontSize: 16,
        },
    });
