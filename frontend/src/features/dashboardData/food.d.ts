type FoodState = {
    data: FoodType[];
};
export declare const foodState: import("@reduxjs/toolkit").Slice<FoodState, {
    addFood: (state: import("immer").WritableDraft<FoodState>, action: {
        payload: any;
        type: string;
    }) => void;
    updateFood: (state: import("immer").WritableDraft<FoodState>, action: {
        payload: any;
        type: string;
    }) => void;
    deleteFood: (state: import("immer").WritableDraft<FoodState>, action: {
        payload: any;
        type: string;
    }) => void;
    updateDonorDetailsInFood: (state: import("immer").WritableDraft<FoodState>, action: {
        payload: any;
        type: string;
    }) => void;
    updateServiceWorkerDetailsInFood: (state: import("immer").WritableDraft<FoodState>, action: {
        payload: any;
        type: string;
    }) => void;
    clearDataFood: (state: import("immer").WritableDraft<FoodState>) => void;
}, "food", "food", import("@reduxjs/toolkit").SliceSelectors<FoodState>>;
export declare const addFood: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "food/addFood">, updateFood: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "food/updateFood">, deleteFood: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "food/deleteFood">, updateDonorDetailsInFood: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "food/updateDonorDetailsInFood">, updateServiceWorkerDetailsInFood: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "food/updateServiceWorkerDetailsInFood">, clearDataFood: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<"food/clearDataFood">;
declare const _default: import("redux").Reducer<FoodState>;
export default _default;
