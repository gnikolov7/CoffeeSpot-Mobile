export type AuthStackParamList = {
    Login: undefined;
    Register: undefined;
};


export type ExploreStackParamList = {
    Explore: undefined;

    PlaceDetails: {
        placeId: string;
    };

    EditPlace: {
        placeId: string;
    };
};


export type MainTabsParamList = {
    ExploreTab: undefined;
    AddPlace: undefined;
    Profile: undefined;
};
