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
    NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {
    Picker,
} from '@react-native-picker/picker';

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
        user,
    } = useAuth();

    const {
        placeId,
    } = route.params;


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
            user?.id,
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
                    'You can only edit your own places.'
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
                place.address ?? ''
            );

            setImageUrl(
                place.image_url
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
        const cleanName =
            name.trim();

        const cleanDescription =
            description.trim();

        const cleanCity =
            city.trim();


        if (!cleanName) {
            return (
                'Name is required.'
            );
        }


        if (
            cleanName.length < 2
        ) {
            return (
                'Name must be at least '
                + '2 characters.'
            );
        }


        if (!cleanDescription) {
            return (
                'Description is required.'
            );
        }


        if (
            cleanDescription.length
            < 10
        ) {
            return (
                'Description must be at least '
                + '10 characters.'
            );
        }


        if (!cleanCity) {
            return (
                'City is required.'
            );
        }


        if (
            cleanCity.length < 2
        ) {
            return (
                'City must be at least '
                + '2 characters.'
            );
        }


        return '';
    }


    async function handleSave() {
        if (
            !user
        ) {
            return;
        }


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

        setIsSaving(
            true
        );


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
                'Your changes were saved.',
                [
                    {
                        text: 'OK',

                        onPress:
                            () =>
                                navigation
                                    .goBack(),
                    },
                ]
            );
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


    if (
        error
        === 'You can only edit your own places.'
    ) {
        return (
            <View
                style={
                    styles.center
                }
            >
                <Text
                    style={
                        styles.error
                    }
                >
                    {error}
                </Text>
            </View>
        );
    }


    return (
        <SafeAreaView
            style={
                styles.safeArea
            }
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
                        YOUR PLACE
                    </Text>

                    <Text
                        style={
                            styles.title
                        }
                    >
                        Edit place.
                    </Text>

                    <Text
                        style={
                            styles.subtitle
                        }
                    >
                        Update the information
                        shown to the CoffeeSpot
                        community.
                    </Text>


                    <View
                        style={
                            styles.form
                        }
                    >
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
                            placeholder={
                                'What makes it worth visiting?'
                            }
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
                                style={
                                    styles.picker
                                }
                                dropdownIconColor={
                                    colors.text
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
                                            color={
                                                colors.text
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
                            placeholder="Sofia"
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


                        {error ? (
                            <Text
                                style={
                                    styles.error
                                }
                            >
                                {error}
                            </Text>
                        ) : null}


                        <Pressable
                            disabled={
                                isSaving
                            }
                            onPress={
                                handleSave
                            }
                            style={({
                                pressed,
                            }) => [
                                styles.button,

                                pressed
                                    && styles.buttonPressed,

                                isSaving
                                    && styles.buttonDisabled,
                            ]}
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
                    </View>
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

            padding: 24,
        },

        loadingText: {
            color:
                colors.muted,

            marginTop: 12,
        },

        content: {
            padding: 22,

            paddingBottom: 60,
        },

        eyebrow: {
            color:
                colors.accent,

            fontSize: 12,

            fontWeight:
                '900',

            letterSpacing:
                1.4,
        },

        title: {
            color:
                colors.text,

            fontSize: 36,

            fontWeight:
                '900',

            marginTop: 9,
        },

        subtitle: {
            color:
                colors.muted,

            fontSize: 16,

            lineHeight: 23,

            marginTop: 12,
        },

        form: {
            marginTop: 20,
        },

        label: {
            color:
                colors.text,

            fontWeight:
                '800',

            marginTop: 16,

            marginBottom: 8,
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

        picker: {
            color:
                colors.text,

            backgroundColor:
                colors.surface,
        },

        error: {
            color:
                colors.danger,

            marginTop: 18,

            textAlign:
                'center',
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
    