declare const rootReducer: import("redux").Reducer<{
    theme: ThemeState;
    food: {
        data: FoodType[];
    };
    donor: {
        data: UserType[];
    };
    serviceWorker: {
        data: ServiceWorkerType[];
    };
    count: {
        donorCounts: [];
        foodCounts: [];
        serviceWorkerCounts: [];
    };
}, import("redux").UnknownAction, Partial<{
    theme: ThemeState | undefined;
    food: {
        data: FoodType[];
    } | undefined;
    donor: {
        data: UserType[];
    } | undefined;
    serviceWorker: {
        data: ServiceWorkerType[];
    } | undefined;
    count: {
        donorCounts: [];
        foodCounts: [];
        serviceWorkerCounts: [];
    } | undefined;
}>>;
export declare const foodStore: import("@reduxjs/toolkit").EnhancedStore<{
    theme: ThemeState;
    food: {
        data: FoodType[];
    };
    donor: {
        data: UserType[];
    };
    serviceWorker: {
        data: ServiceWorkerType[];
    };
    count: {
        donorCounts: [];
        foodCounts: [];
        serviceWorkerCounts: [];
    };
}, import("redux").UnknownAction, import("@reduxjs/toolkit").Tuple<[import("redux").StoreEnhancer<{
    dispatch: import("redux-thunk").ThunkDispatch<{
        theme: ThemeState;
        food: {
            data: FoodType[];
        };
        donor: {
            data: UserType[];
        };
        serviceWorker: {
            data: ServiceWorkerType[];
        };
        count: {
            donorCounts: [];
            foodCounts: [];
            serviceWorkerCounts: [];
        };
    }, undefined, import("redux").UnknownAction>;
}>, import("redux").StoreEnhancer]>>;
export type RootState = ReturnType<typeof rootReducer>;
export {};
