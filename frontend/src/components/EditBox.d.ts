type EditBoxPropTypes<T> = {
    data: T;
    actions?: Record<string, {
        label: string;
        color?: string;
        handler?: (data?: Partial<T>) => void;
    }>;
    readOnlyFields?: string[];
    isNullValuesAllowed?: boolean;
    onUpdate: (data: T) => void;
    onClose: () => void;
};
declare const EditBox: <T extends Record<string, unknown>>({ data, actions, readOnlyFields, isNullValuesAllowed, onUpdate, onClose, }: EditBoxPropTypes<T>) => import("react/jsx-runtime").JSX.Element;
export default EditBox;
