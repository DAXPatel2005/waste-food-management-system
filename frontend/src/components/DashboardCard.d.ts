type DashboardCardPropTypes = {
    text: string;
    data: number;
    dropdownItems?: Array<{
        label: string;
        handler: (callback?: () => void) => void;
    }>;
    showDropdown?: boolean;
    who: "users" | "service-workers" | "donations" | "foods";
    resetDropdown?: () => void;
    Icon?: React.ElementType;
};
declare const DashboardCard: ({ text, data, dropdownItems, showDropdown, who, resetDropdown, Icon, }: DashboardCardPropTypes) => import("react/jsx-runtime").JSX.Element;
export default DashboardCard;
