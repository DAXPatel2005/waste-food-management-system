interface Donation {
    image: string;
    title: string;
    location: string;
}
declare function FeaturedDonationsCard({ donation }: {
    donation: Donation;
}): import("react/jsx-runtime").JSX.Element;
export default FeaturedDonationsCard;
