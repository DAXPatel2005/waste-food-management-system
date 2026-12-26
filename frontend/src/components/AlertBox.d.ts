declare const icons: {
    success: import("react/jsx-runtime").JSX.Element;
    info: import("react/jsx-runtime").JSX.Element;
    warning: import("react/jsx-runtime").JSX.Element;
    error: import("react/jsx-runtime").JSX.Element;
};
interface AlertBoxPropTypes {
    message: string;
    onClose: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
    messageType: keyof typeof icons;
}
export default function AlertBox({ message, onClose, messageType, }: AlertBoxPropTypes): import("react/jsx-runtime").JSX.Element;
export {};
