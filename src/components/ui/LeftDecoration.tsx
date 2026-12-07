import DestinyVaultIcon from "../icons/DestinyVaultIcon";

export default function LeftDecoration() {
    return (
        <div className="absolute top-full z-20 -left-50 h-[70dvh] border-x-2 border-white/30 bg-linear-180 from-black/20 flex items-start pt-50 px-2 justify-center">
            <DestinyVaultIcon className="size-20 text-gray-200/90" />
        </div>
    );
}
