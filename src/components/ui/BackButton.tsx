import ArrowLeftIcon from "../icons/ArrowLeftIcon";

interface Props {
    onNavigateHome: () => void;
}

export default function BackButton({ onNavigateHome }: Props) {
    return (
        <button
            type="button"
            onClick={onNavigateHome}
            className="-mb-4 self-start text-sm uppercase tracking-wide text-white/70 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white flex items-center gap-2"
        >
            <ArrowLeftIcon />
            <span>Inicio</span>
        </button>
    );
}
