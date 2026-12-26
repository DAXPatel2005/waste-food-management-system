import "../assets/css/imageShowAnimation.css";
type DashboardTablePropTypes<T> = {
    data: T[];
    pagination: {
        page: number;
        totalPages: number;
    };
    onPageChange: (page: number) => void;
    actions: Record<string, {
        label: string | ((row: T) => string);
        color?: string | ((row: T) => string);
        handler: (row: T, extraArg?: Record<string, unknown>) => void;
        extraArg?: Record<string, unknown>;
    }>;
    who?: "DONOR" | "SERVICE" | "ORGANIZATION" | "ADMIN" | "ANY";
};
declare const DashboardTable: import("react").MemoExoticComponent<(<T extends Record<string, unknown>>({ data, pagination, onPageChange, actions, who, }: DashboardTablePropTypes<T>) => import("react/jsx-runtime").JSX.Element)>;
export default DashboardTable;
