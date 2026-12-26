export declare const themeSystem: import("@reduxjs/toolkit").Slice<ThemeState, {
    toggleTheme: (state: import("immer").WritableDraft<ThemeState>) => void;
}, "theme", "theme", import("@reduxjs/toolkit").SliceSelectors<ThemeState>>;
export declare const toggleTheme: import("@reduxjs/toolkit").ActionCreatorWithoutPayload<"theme/toggleTheme">;
declare const _default: import("redux").Reducer<ThemeState>;
export default _default;
