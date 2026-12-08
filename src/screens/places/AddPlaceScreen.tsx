import {
    Alert,
    Image,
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
    BottomTabScreenProps,
} from '@react-navigation/bottom-tabs';

import {
    Picker,
} from '@react-native-picker/picker';

import * as ImagePicker
    from 'expo-image-picker';

import {
    useState,
} from 'react';

import {
    MainTabsParamList,
} from '../../types/navigation';

import {
    useAuth,
} from '../../hooks/useAuth';

import {
    createPlace,
} from '../../services/placeService';

import {
    uploadPlaceImage,
} from '../../services/imageService';

import {
    colors,
} from '../../theme/colors';


type Props =
    BottomTabScreenProps<
        MainTabsParamList,
        'AddPlace'
    >;


const categories = [
    'Restaurant',
    'Cafe',
    'Bakery',
    'Bar',
];


export default function AddPlaceScreen({
    navigation,
}: Props) {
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
    ] = useState(
        'Sofia'
    );

    const [
        address,
        setAddress,
    ] = useState('');

    const [
        selectedImage,
        setSelectedImage,
    ] =
        useState<
            ImagePicker.ImagePickerAsset
            | null
        >(null);

    const [
        error,
        setError,
    ] = useState('');

    const [
        isSubmitting,
        setIsSubmitting,
    ] = useState(false);


    function validateForm() {
        const cleanName =
            name.trim();

        const cleanDescription =
            description.trim();

        const cleanCity =
            city.trim();


        if (!cleanName) {
            return 'Name is required.';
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
            cleanDescription.length < 10
        ) {
            return (
                'Description must be at least '
                + '10 characters.'
            );
        }


        if (!cleanCity) {
            return 'City is required.';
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


    async function handlePickImage() {
        setError('');


        try {
            const result =
                await ImagePicker
                    .launchImageLibraryAsync({
                        mediaTypes: [
                            'images',
                        ],

                        allowsEditing: true,

                        aspect: [
                            4,
                            3,
                        ],

                        quality: 0.7,

                        base64: true,
                    });


            if (
                result.canceled
            ) {
                return;
            }


            const image =
                result.assets[0];


            if (
                !image.base64
            ) {
                setError(
                    'Could not read the selected image.'
                );

                return;
            }


            setSelectedImage(
                image
            );
        } catch (imageError) {
            const message =
                imageError
                    instanceof Error
                    ? imageError.message
                    : 'Could not select image.';


            setError(
                message
            );
        }
    }


    async function handleCreate() {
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

        setIsSubmitting(
            true
        );


        try {
            let imageUrl:
                string | null =
                null;


            if (
                selectedImage
            ) {
                if (
                    !selectedImage.base64
                ) {
                    throw new Error(
                        'Image data is missing.'
                    );
                }


                imageUrl =
                    await uploadPlaceImage(
                        user.id,
                        {
                            base64:
                                selectedImage
                                    .base64,

                            fileName:
                                selectedImage
                                    .fileName,

                            mimeType:
                                selectedImage
                                    .mimeType,
                        }
                    );
            }


            await createPlace(
                user.id,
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


            setName('');

            setDescription('');

            setCategory(
                'Restaurant'
            );

            setCity(
                'Sofia'
            );

            setAddress('');

            setSelectedImage(
                null
            );


            Alert.alert(
                'Place created',
                'Your place is now live.'
            );


            navigation.navigate(
                'ExploreTab'
            );
        } catch (createError) {
            const message =
                createError
                    instanceof Error
                    ? createError.message
                    : 'Could not create place.';


            setError(
                message
            );
        } finally {
            setIsSubmitting(
                false
            );
        }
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
                        ADD A PLACE
                    </Text>

                    <Text
                        style={
                            styles.title
                        }
                    >
                        Know somewhere good?
                    </Text>

                    <Text
                        style={
                            styles.subtitle
                        }
                    >
                        Add a new spot and share it
                        with the CoffeeSpot community.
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
                            Photo
                        </Text>


                        {selectedImage ? (
                            <>
                                <Image
                                    source={{
                                        uri:
                                            selectedImage
                                                .uri,
                                    }}
                                    style={
                                        styles.imagePreview
                                    }
                                />

                                <View
                                    style={
                                        styles.imageActions
                                    }
                                >
                                    <Pressable
                                        onPress={
                                            handlePickImage
                                        }
                                        style={
                                            styles.imageButton
                                        }
                                    >
                                        <Text
                                            style={
                                                styles.imageButtonText
                                            }
                                        >
                                            Change photo
                                        </Text>
                                    </Pressable>

                                    <Pressable
                                        onPress={
                                            () =>
                                                setSelectedImage(
                                                    null
                                                )
                                        }
                                        style={
                                            styles.removeButton
                                        }
                                    >
                                        <Text
                                            style={
                                                styles.removeButtonText
                                            }
                                        >
                                            Remove
                                        </Text>
                                    </Pressable>
                                </View>
                            </>
                        ) : (
                            <Pressable
                                onPress={
                                    handlePickImage
                                }
                                style={
                                    styles.imagePicker
                                }
                            >
                                <Text
                                    style={
                                        styles.imagePlus
                                    }
                                >
                                    +
                                </Text>

                                <Text
                                    style={
                                        styles.imageTitle
                                    }
                                >
                                    Choose a photo
                                </Text>

                                <Text
                                    style={
                                        styles.imageSubtitle
                                    }
                                >
                                    Select an image
                                    from your phone
                                </Text>
                            </Pressable>
                        )}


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
                                isSubmitting
                            }
                            onPress={
                                handleCreate
                            }
                            style={({
                                pressed,
                            }) => [
                                styles.button,

                                pressed
                                    && styles.buttonPressed,

                                isSubmitting
                                    && styles.buttonDisabled,
                            ]}
                        >
                            <Text
                                style={
                                    styles.buttonText
                                }
                            >
                                {
                                    isSubmitting
                                        ? 'Creating...'
                                        : 'Create place'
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

        content: {
            padding: 22,

            paddingTop: 28,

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
            marginTop: 24,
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

        picker: {
            color:
                colors.text,

            backgroundColor:
                colors.surface,
        },

        imagePicker: {
            minHeight: 160,

            backgroundColor:
                colors.surface,

            borderWidth: 1,

            borderStyle:
                'dashed',

            borderColor:
                colors.primary,

            borderRadius: 20,

            alignItems:
                'center',

            justifyContent:
                'center',

            padding: 20,
        },

        imagePlus: {
            color:
                colors.primary,

            fontSize: 36,

            fontWeight:
                '600',
        },

        imageTitle: {
            color:
                colors.text,

            fontSize: 17,

            fontWeight:
                '900',

            marginTop: 5,
        },

        imageSubtitle: {
            color:
                colors.muted,

            marginTop: 4,
        },

        imagePreview: {
            width: '100%',

            height: 220,

            borderRadius: 20,

            backgroundColor:
                colors.surface,
        },

        imageActions: {
            flexDirection:
                'row',

            gap: 10,

            marginTop: 10,
        },

        imageButton: {
            flex: 1,

            minHeight: 46,

            borderRadius: 14,

            backgroundColor:
                colors.primary,

            alignItems:
                'center',

            justifyContent:
                'center',
        },

        imageButtonText: {
            color:
                colors.white,

            fontWeight:
                '800',
        },

        removeButton: {
            minHeight: 46,

            paddingHorizontal: 18,

            borderRadius: 14,

            borderWidth: 1,

            borderColor:
                colors.danger,

            alignItems:
                'center',

            justifyContent:
                'center',
        },

        removeButtonText: {
            color:
                colors.danger,

            fontWeight:
                '800',
        },

        error: {
            color:
                colors.danger,

            marginTop: 18,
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

        buttonText: {
            color:
                colors.white,

            fontWeight:
                '900',

            fontSize: 16,
        },

        buttonPressed: {
            opacity: 0.85,
        },

        buttonDisabled: {
            opacity: 0.55,
        },
    });
    