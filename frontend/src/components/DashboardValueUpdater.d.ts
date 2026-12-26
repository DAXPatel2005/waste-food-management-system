type DashboardValueUpdaterPropTypes<T> = {
    title: string;
    fields: Array<{
        text: string;
        asValue: keyof T;
    }>;
    onSubmit: (data: Partial<T>) => void;
    type: string;
    onClose: () => void;
};
declare const DashboardValueUpdater: <T extends Record<string, unknown>>({ title, fields, onSubmit, onClose, type, }: DashboardValueUpdaterPropTypes<T>) => import("react/jsx-runtime").JSX.Element;
export default DashboardValueUpdater;
