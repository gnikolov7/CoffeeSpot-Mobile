import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import ExploreStackNavigator from './ExploreStackNavigator';
import AddPlaceScreen from '../screens/places/AddPlaceScreen';
import ProfileScreen from '../screens/profile/ProfileScreen';
import { MainTabsParamList } from '../types/navigation';
import { colors } from '../theme/colors';

const Tab = createBottomTabNavigator<MainTabsParamList>();

export default function MainTabsNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.primary,
                tabBarInactiveTintColor: colors.muted,
                tabBarStyle: {
                    height: 68,
                    paddingTop: 7,
                    paddingBottom: 9,
                    backgroundColor: colors.surface,
                    borderTopColor: colors.border,
                },
                tabBarLabelStyle: {
                    fontSize: 12,
                    fontWeight: '700',
                },
            }}
        >
            <Tab.Screen
                name="ExploreTab"
                component={ExploreStackNavigator}
                options={{
                    title: 'Explore',
                    tabBarIcon: () => null,
                }}
            />

            <Tab.Screen
                name="AddPlace"
                component={AddPlaceScreen}
                options={{
                    title: 'Add',
                    tabBarIcon: () => null,
                }}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
                options={{
                    title: 'Profile',
                    tabBarIcon: () => null,
                }}
            />
        </Tab.Navigator>
    );
}
