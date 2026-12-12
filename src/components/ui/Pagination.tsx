import { useTranslation } from "../../i18n/index.ts";
import Key from "./Key";
import LeftDecoration from "./LeftDecoration";

interface Props {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
    ariaLabel?: string;
    label?: string;
}

export default function Pagination({
    page,
    totalPages,
    onChange,
    ariaLabel,
    label,
}: Props) {
    const { t } = useTranslation();

    if (totalPages <= 1) return null;

    const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

    const pageLabel = label ?? t.common.ui.pagination.subtitle;
    const navLabel = ariaLabel ?? t.common.ui.pagination.ariaLabel;

    return (
        <div className="relative isolate drop-shadow-2xl">
            <div className="absolute bottom-0 left-1/2 h-2 w-screen -translate-x-1/2 bg-linear-90 from-white" />
            <div className="absolute inset-y-0 left-1/2 -z-10 w-screen -translate-x-1/2 bg-[#929D9D]" />

            <nav
                aria-label={navLabel}
                className="mt-2 flex overflow-x-scroll lg:overflow-x-hidden items-center justify-start lg:justify-center gap-x-8 gap-y-2 pb-5 lg:pt-10 pt-8 sm:gap-x-12"
            >
                <div className="opacity-60 hidden md:block">
                    <Key
                        label="q"
                        disabled={page <= 1}
                        onPress={() => onChange(page - 1)}
                    />
                </div>

                {pages.map((n) => (
                    <button
                        key={n}
                        type="button"
                        aria-current={n === page ? "page" : undefined}
                        className={`${
                            n === page
                                ? "text-white"
                                : "text-white/40 cursor-pointer hover:text-white/80"
                        } transition-colors duration-300 text-base sm:text-xl relative shrink-0 lowercase`}
                        onClick={() => onChange(n)}
                    >
                        {`${pageLabel} ${n}`}
                        {n === page && (
                            <span className="absolute -bottom-5 left-0 h-2 w-full bg-white/40" />
                        )}
                    </button>
                ))}

                <div className="opacity-60">
                    <Key
                        label="e"
                        disabled={page >= totalPages}
                        onPress={() => onChange(page + 1)}
                    />
                </div>
            </nav>

            <LeftDecoration />
        </div>
    );
}
