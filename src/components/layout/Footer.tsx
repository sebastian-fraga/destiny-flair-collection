import { useTranslation } from "../../i18n";
import Key from "../ui/Key";

interface Props {
    onNavigateHome: () => void;
}

export default function Footer({ onNavigateHome }: Props) {
    const { t } = useTranslation();
    return (
        <footer className="hidden lg:flex z-20 fixed bottom-0 bg-black w-full pt-6 px-22 pb-8 justify-end items-center">
            <div className="flex items-center gap-2.5">
                <Key
                    label="Esc"
                    textColor="text-black/80"
                    onPress={onNavigateHome}
                />
                <span className="text-white/90 tracking-wide">
                    {t.common.ui.back}
                </span>
            </div>
        </footer>
    );
}
