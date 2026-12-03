import {
    Alert,
    Pressable,
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { useState } from 'react';

import { useAuth } from '../../hooks/useAuth';
import { colors } from '../../theme/colors';

export default function ProfileScreen() {
    const { user, logout } = useAuth();
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    async function handleLogout() {
        setIsLoggingOut(true);

        try {
            await logout();
        } catch (logoutError) {
            const message =
                logoutError instanceof Error
                    ? logoutError.message
                    : 'Could not log out.';

            Alert.alert('Error', message);
        } finally {
            setIsLoggingOut(false);
        }
    }

    const username = user?.user_metadata?.username ?? 'CoffeeSpot user';

    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.content}>
                <Text style={styles.eyebrow}>PROFILE</Text>
                <Text style={styles.title}>{username}</Text>
                <Text style={styles.email}>{user?.email}</Text>

                <View style={styles.card}>
                    <Text style={styles.cardLabel}>COFFEESPOT ACCOUNT</Text>
                    <Text style={styles.cardText}>
                        Your Supabase session is persisted and restored after app restart.
                    </Text>
                </View>

                <Pressable
                    disabled={isLoggingOut}
                    onPress={handleLogout}
                    style={({ pressed }) => [
                        styles.button,
                        pressed && styles.buttonPressed,
                    ]}
                >
                    <Text style={styles.buttonText}>
                        {isLoggingOut ? 'Logging out...' : 'Log out'}
                    </Text>
                </Pressable>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: colors.background },
    content: { flex: 1, padding: 24, paddingTop: 42 },
    eyebrow: {
        color: colors.accent,
        fontWeight: '900',
        letterSpacing: 1.4,
        fontSize: 12,
    },
    title: { color: colors.text, fontSize: 38, fontWeight: '900', marginTop: 10 },
    email: { color: colors.muted, fontSize: 16, marginTop: 8 },
    card: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 20,
        padding: 20,
        marginTop: 30,
    },
    cardLabel: {
        color: colors.muted,
        fontWeight: '900',
        fontSize: 11,
        letterSpacing: 1.2,
    },
    cardText: { color: colors.text, fontSize: 16, lineHeight: 23, marginTop: 10 },
    button: {
        minHeight: 54,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 16,
        borderWidth: 1,
        borderColor: colors.danger,
        marginTop: 24,
    },
    buttonText: { color: colors.danger, fontWeight: '900' },
    buttonPressed: { opacity: 0.7 },
});
