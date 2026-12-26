type ServiceWorkerState = {
    data: ServiceWorkerType[];
};
export declare const ServiceWorkerState: import("@reduxjs/toolkit").Slice<ServiceWorkerState, {
    addServiceWorker: (state: import("immer").WritableDraft<ServiceWorkerState>, action: {
        payload: any;
        type: string;
    }) => void;
    updateServiceWorker: (state: import("immer").WritableDraft<ServiceWorkerState>, action: {
        payload: any;
        type: string;
    }) => void;
    deleteServiceWorker: (state: import("immer").WritableDraft<ServiceWorkerState>, action: {
        payload: any;
        type: string;
    }) => void;
    clearDataServiceWorker: (state: import("immer").WritableDraft<ServiceWorkerState>) => void;
}, "serviceWorker", "serviceWorker", import("@reduxjs/toolkit").SliceSelectors<ServiceWorkerState>>;
export declare const addServiceWorker: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "serviceWorker/addServiceWorker">, updateServiceWorker: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "serviceWorker/updateServiceWorker">, deleteServiceWorker: import("@reduxjs/toolkit").ActionCreatorWithPayload<any, "serviceWorker/deleteServiceWorker">, clearDataServiceWorker: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<"serviceWorker/clearDataServiceWorker">;
declare const _default: import("redux").Reducer<ServiceWorkerState>;
export default _default;
