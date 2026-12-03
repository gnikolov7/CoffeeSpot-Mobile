import {
    ActivityIndicator,
    StyleSheet,
    View,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';

import { useAuth } from '../hooks/useAuth';
import AuthNavigator from './AuthNavigator';
import MainTabsNavigator from './MainTabsNavigator';
import { colors } from '../theme/colors';

export default function AppNavigator() {
    const { session, isLoading } = useAuth();

    if (isLoading) {
        return (
            <View style={styles.loading}>
                <ActivityIndicator
                    size="large"
                    color={colors.primary}
                />
            </View>
        );
    }

    return (
        <NavigationContainer>
            {session ? (
                <MainTabsNavigator />
            ) : (
                <AuthNavigator />
            )}
        </NavigationContainer>
    );
}

const styles = StyleSheet.create({
    loading: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: colors.background,
    },
});
