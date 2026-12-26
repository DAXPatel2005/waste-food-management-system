import react from "react";
declare const PaginationContext: react.Context<{
    visitedPagesDonor: Set<number>;
    visitedPagesServiceWorker: Set<number>;
    visitedPagesFood: Set<number>;
    getVisitedPagesData: (visitedPage: Set<number>) => {
        page: number;
        totalPages: number;
    };
    addVisitedPagesDonor: (page: number) => void;
    deleteVisitedPagesDonor: (page: number) => void;
    clearVisitedPagesDonor: () => void;
    addVisitedPagesServiceWorker: (page: number) => void;
    deleteVisitedPagesServiceWorker: (page: number) => void;
    clearVisitedPagesServiceWorker: () => void;
    addVisitedPagesFood: (page: number) => void;
    deleteVisitedPagesFood: (page: number) => void;
    clearVisitedPagesFood: () => void;
} | null>;
export default PaginationContext;
