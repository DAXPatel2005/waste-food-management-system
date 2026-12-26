interface LocationPickerProps {
    coors: {
        lat: number;
        lng: number;
    };
    setCoors: (coords: {
        lat: number;
        lng: number;
    }) => void;
}
export default function LocationPicker({ coors, setCoors, }: LocationPickerProps): import("react/jsx-runtime").JSX.Element;
export {};
