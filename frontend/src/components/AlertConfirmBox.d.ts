declare const icons: {
    success: import("react/jsx-runtime").JSX.Element;
    info: import("react/jsx-runtime").JSX.Element;
    warning: import("react/jsx-runtime").JSX.Element;
    error: import("react/jsx-runtime").JSX.Element;
};
interface AlertConfirmBoxPropTypes {
    message: string;
    onClose: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
    messageType: keyof typeof icons;
    cancelText?: string;
    confirmText?: string;
    onCancel: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
    onConfirm: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => void;
}
export default function AlertConfirmBox({ message, onClose, onCancel, onConfirm, messageType, cancelText, confirmText, }: AlertConfirmBoxPropTypes): import("react/jsx-runtime").JSX.Element;
export {};
