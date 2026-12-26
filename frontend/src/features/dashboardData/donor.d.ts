type DonorState = {
    data: UserType[];
};
export declare const DonorState: import("@reduxjs/toolkit").Slice<DonorState, {
    addDonor: (state: import("immer").WritableDraft<DonorState>, action: {
        payload: any;
        type: string;
    }) => void;
    updateDonor: (state: import("immer").WritableDraft<DonorState>, action: {
        payload: any;
        type: string;
    }) => void;
    deleteDonor: (state: import("immer").WritableDraft<DonorState>, action: {
        payload: any;
        type: string;
    }) => void;
    clearDataDonor: (state: import("immer").WritableDraft<DonorState>) => void;
}, "donor", "donor", import("@reduxjs/toolkit").SliceSelectors<DonorState>>;
export declare const addDonor: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "donor/addDonor">, updateDonor: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "donor/updateDonor">, deleteDonor: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "donor/deleteDonor">, clearDataDonor: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<"donor/clearDataDonor">;
declare const _default: import("redux").Reducer<DonorState>;
export default _default;
