type CountState = {
    donorCounts: [];
    foodCounts: [];
    serviceWorkerCounts: [];
};
export declare const CountState: import("@reduxjs/toolkit").Slice<CountState, {
    setDonorStateCounts: (state: import("immer").WritableDraft<CountState>, action: {
        payload: any;
        type: string;
    }) => void;
    setFoodStateCounts: (state: import("immer").WritableDraft<CountState>, action: {
        payload: any;
        type: string;
    }) => void;
    setServiceWorkerStateCounts: (state: import("immer").WritableDraft<CountState>, action: {
        payload: any;
        type: string;
    }) => void;
    clearAllCounts: (state: import("immer").WritableDraft<CountState>) => void;
}, "count", "count", import("@reduxjs/toolkit").SliceSelectors<CountState>>;
export declare const setDonorStateCounts: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "count/setDonorStateCounts">, setFoodStateCounts: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "count/setFoodStateCounts">, setServiceWorkerStateCounts: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "count/setServiceWorkerStateCounts">, clearAllCounts: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<"count/clearAllCounts">;
declare const _default: import("redux").Reducer<CountState>;
export default _default;
