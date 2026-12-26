type FilterField<T> = {
    label: string;
    key: keyof T;
    type: "text" | "select" | "date" | "email";
    options?: string[];
};
type SearchFilterTableProps<T> = {
    fields: FilterField<T>[];
    onSearch: (searchData: Partial<T>) => void;
    onClear: () => void;
};
export declare const SearchFilterTable: <T extends Record<string, unknown>>({ fields, onSearch, onClear, }: SearchFilterTableProps<T>) => import("react/jsx-runtime").JSX.Element;
export {};
