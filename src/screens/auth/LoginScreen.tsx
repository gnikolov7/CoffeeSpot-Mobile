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

import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useState } from 'react';

import { AuthStackParamList } from '../../types/navigation';
import { useAuth } from '../../hooks/useAuth';
import { colors } from '../../theme/colors';

type Props = NativeStackScreenProps<AuthStackParamList, 'Login'>;

export default function LoginScreen({ navigation }: Props) {
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    async function handleLogin() {
        if (!email.trim()) {
            setError('Email is required.');
            return;
        }

        if (password.length < 6) {
            setError('Password must be at least 6 characters.');
            return;
        }

        setError('');
        setIsSubmitting(true);

        try {
            await login(email.trim(), password);
        } catch (loginError) {
            const message =
                loginError instanceof Error
                    ? loginError.message
                    : 'Could not log in.';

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
                    <View>
                        <Text style={styles.brand}>CoffeeSpot</Text>
                        <Text style={styles.title}>Welcome back.</Text>
                        <Text style={styles.subtitle}>
                            Sign in to discover and share good places.
                        </Text>
                    </View>

                    <View style={styles.form}>
                        <Text style={styles.label}>Email</Text>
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

                        <Text style={styles.label}>Password</Text>
                        <TextInput
                            value={password}
                            onChangeText={setPassword}
                            secureTextEntry
                            placeholder="Your password"
                            placeholderTextColor="#9B9B93"
                            style={styles.input}
                        />

                        {error ? (
                            <Text style={styles.error}>{error}</Text>
                        ) : null}

                        <Pressable
                            disabled={isSubmitting}
                            onPress={handleLogin}
                            style={({ pressed }) => [
                                styles.button,
                                pressed && styles.buttonPressed,
                                isSubmitting && styles.buttonDisabled,
                            ]}
                        >
                            <Text style={styles.buttonText}>
                                {isSubmitting ? 'Signing in...' : 'Sign in'}
                            </Text>
                        </Pressable>

                        <Pressable
                            onPress={() => navigation.navigate('Register')}
                        >
                            <Text style={styles.secondaryAction}>
                                New here? Create an account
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
        marginBottom: 18,
    },
    title: { color: colors.text, fontSize: 42, fontWeight: '900' },
    subtitle: {
        color: colors.muted,
        marginTop: 14,
        fontSize: 17,
        lineHeight: 24,
        maxWidth: 310,
    },
    form: { marginTop: 55 },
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
    error: { color: colors.danger, marginTop: 14 },
    button: {
        minHeight: 56,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.primary,
        borderRadius: 16,
        marginTop: 24,
    },
    buttonText: { color: colors.white, fontWeight: '900', fontSize: 16 },
    buttonPressed: { opacity: 0.85 },
    buttonDisabled: { opacity: 0.55 },
    secondaryAction: {
        color: colors.primary,
        textAlign: 'center',
        fontWeight: '800',
        marginTop: 20,
    },
});
