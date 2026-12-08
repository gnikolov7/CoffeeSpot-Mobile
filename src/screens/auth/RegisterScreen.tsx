import {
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

import {
    NativeStackScreenProps,
} from '@react-navigation/native-stack';

import {
    useState,
} from 'react';

import {
    AuthStackParamList,
} from '../../types/navigation';

import {
    useAuth,
} from '../../hooks/useAuth';

import {
    colors,
} from '../../theme/colors';


type Props =
    NativeStackScreenProps<
        AuthStackParamList,
        'Register'
    >;


export default function RegisterScreen({
    navigation,
}: Props) {
    const {
        register,
    } = useAuth();

    const [username, setUsername] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);


    async function handleRegister() {
        if (!username.trim()) {
            setError('Username is required.');
            return;
        }

        if (username.trim().length < 2) {
            setError('Username must be at least 2 characters.');
            return;
        }

        if (!email.trim()) {
            setError('Email is required.');
            return;
        }

        if (!email.includes('@')) {
            setError('Enter a valid email.');
            return;
        }

        if (!password) {
            setError('Password is required.');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setError('');
        setIsSubmitting(true);

        try {
            await register(
                email.trim(),
                password,
                username.trim()
            );
        } catch (registerError) {
            const message =
                registerError instanceof Error
                    ? registerError.message
                    : 'Could not register.';

            setError(message);
        } finally {
            setIsSubmitting(false);
        }
    }


    return (
        <SafeAreaView style={styles.safeArea}>
            <KeyboardAvoidingView
                style={styles.flex}
                behavior={
                    Platform.OS === 'ios'
                        ? 'padding'
                        : undefined
                }
            >
                <ScrollView
                    contentContainerStyle={styles.content}
                    keyboardShouldPersistTaps="handled"
                >
                    <View>
                        <Text style={styles.brand}>
                            CoffeeSpot
                        </Text>

                        <Text style={styles.title}>
                            Join the community.
                        </Text>

                        <Text style={styles.subtitle}>
                            Create an account and start sharing good places.
                        </Text>
                    </View>

                    <View style={styles.form}>
                        <Text style={styles.label}>
                            Username
                        </Text>

                        <TextInput
                            value={username}
                            onChangeText={setUsername}
                            placeholder="Your name"
                            placeholderTextColor="#9B9B93"
                            style={styles.input}
                        />

                        <Text style={styles.label}>
                            Email
                        </Text>

                        <TextInput
                            value={email}
                            onChangeText={setEmail}
                            autoCapitalize="none"
                            autoCorrect={false}
                            keyboardType="email-address"
                            placeholder="you@example.com"
                            placeholderTextColor="#9B9B93"
                            style={styles.input}
                        />

                        <Text style={styles.label}>
                            Password
                        </Text>

                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            placeholder="Min. 6 characters"
                            placeholderTextColor="#9B9B93"
                            style={styles.input}
                        />

                        {error ? (
                            <Text style={styles.error}>
                                {error}
                            </Text>
                        ) : null}

                        <Pressable
                            disabled={isSubmitting}
                            onPress={handleRegister}
                            style={({ pressed }) => [
                                styles.button,
                                pressed && styles.buttonPressed,
                                isSubmitting && styles.buttonDisabled,
                            ]}
                        >
                            <Text style={styles.buttonText}>
                                {isSubmitting
                                    ? 'Creating account...'
                                    : 'Create account'}
                            </Text>
                        </Pressable>

                        <Pressable
                            onPress={() => navigation.navigate('Login')}
                        >
                            <Text style={styles.secondaryAction}>
                                Already have an account? Sign in
                            </Text>
                        </Pressable>
                    </View>
                </ScrollView>
            </KeyboardAvoidingView>
        </SafeAreaView>
    );
}


const styles = StyleSheet.create({
    flex: {
        flex: 1,
    },
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        flexGrow: 1,
        justifyContent: 'space-between',
        padding: 26,
        paddingTop: 60,
        paddingBottom: 40,
    },
    brand: {
        color: colors.accent,
        fontSize: 14,
        fontWeight: '900',
        textTransform: 'uppercase',
        letterSpacing: 1.5,
    },
    title: {
        color: colors.text,
        fontSize: 38,
        fontWeight: '900',
        lineHeight: 42,
        marginTop: 14,
    },
    subtitle: {
        color: colors.muted,
        fontSize: 16,
        lineHeight: 23,
        marginTop: 14,
    },
    form: {
        marginTop: 40,
    },
    label: {
        color: colors.text,
        fontWeight: '800',
        marginBottom: 8,
        marginTop: 14,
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
    error: {
        color: colors.danger,
        marginTop: 16,
        lineHeight: 20,
    },
    button: {
        minHeight: 56,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary,
        borderRadius: 16,
        marginTop: 24,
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
        fontSize: 16,
    },
    secondaryAction: {
        color: colors.primary,
        fontWeight: '800',
        textAlign: 'center',
        marginTop: 22,
    },
});
