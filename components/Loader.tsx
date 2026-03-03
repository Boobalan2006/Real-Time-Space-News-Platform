export default function Loader() {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6">
            <div className="relative h-16 w-16">
                <div className="absolute inset-0 animate-spin rounded-full border-4 border-gray-700 border-t-cyan-400" />
                <div className="absolute inset-2 animate-spin rounded-full border-4 border-gray-800 border-t-blue-400 [animation-direction:reverse] [animation-duration:1.5s]" />
            </div>
            <p className="animate-pulse text-sm font-medium text-gray-400">
                Loading space news…
            </p>
        </div>
    );
}
