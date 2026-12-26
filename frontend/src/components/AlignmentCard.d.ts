interface SectionData {
    alignment: "right" | "left";
    imgSrc: string;
    heading: string;
    paragraph: string;
    lists?: string[];
}
declare function AlignmentCard({ sectionData }: {
    sectionData: SectionData;
}): import("react/jsx-runtime").JSX.Element;
export default AlignmentCard;
