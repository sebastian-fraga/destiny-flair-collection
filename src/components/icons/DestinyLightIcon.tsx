type DestinyLightIconProps = {
    className?: string;
};

export default function DestinyLightIcon({ className }: DestinyLightIconProps) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="15 14 22 24"
            width="51"
            height="51"
            fill="currentColor"
            className={className}
        >
            <path
                fill="currentColor"
                d="M26 15 Q28.5 23.5 36 26 Q28.5 28.5 26 37 Q23.5 28.5 16 26 Q23.5 23.5 26 15 Z"
            />
        </svg>
    );
}
