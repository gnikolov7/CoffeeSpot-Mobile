import {
    createNativeStackNavigator,
} from '@react-navigation/native-stack';

import ExploreScreen
    from '../screens/places/ExploreScreen';

import PlaceDetailsScreen
    from '../screens/places/PlaceDetailsScreen';

import EditPlaceScreen
    from '../screens/places/EditPlaceScreen';

import {
    ExploreStackParamList,
} from '../types/navigation';

import {
    colors,
} from '../theme/colors';


const Stack =
    createNativeStackNavigator<
        ExploreStackParamList
    >();


export default function ExploreStackNavigator() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerStyle: {
                    backgroundColor:
                        colors.background,
                },

                headerTintColor:
                    colors.text,

                headerShadowVisible:
                    false,
            }}
        >
            <Stack.Screen
                name="Explore"
                component={
                    ExploreScreen
                }
                options={{
                    headerShown:
                        false,
                }}
            />

            <Stack.Screen
                name="PlaceDetails"
                component={
                    PlaceDetailsScreen
                }
                options={{
                    title:
                        'Place',
                }}
            />

            <Stack.Screen
                name="EditPlace"
                component={
                    EditPlaceScreen
                }
                options={{
                    title:
                        'Edit place',
                }}
            />
        </Stack.Navigator>
    );
}

