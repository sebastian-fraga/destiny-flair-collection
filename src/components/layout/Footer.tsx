import Key from "../ui/Key";

interface Props {
    onNavigateHome: () => void;
}

export default function Footer({ onNavigateHome }: Props) {
    return (
        <footer className="fixed bottom-0 bg-black w-full pt-4 px-22 pb-8 flex justify-end items-center">
            <div className="flex items-center gap-2.5">
                <Key
                    label="esc"
                    textColor="text-black/80"
                    onPress={onNavigateHome}
                />
                <span className="text-white/90 tracking-wide">Atrás</span>
            </div>
        </footer>
    );
}
