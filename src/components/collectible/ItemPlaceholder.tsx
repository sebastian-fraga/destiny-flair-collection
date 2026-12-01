export default function ItemPlaceholder() {
    return (
        <div className="relative aspect-square w-full bg-transparent">
            <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-black/10" />
            <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-black/10" />
            <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-black/10" />
            <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-black/10" />
        </div>
    );
}
