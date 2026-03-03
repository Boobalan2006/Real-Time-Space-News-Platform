"use client";

import { HiExclamationTriangle } from "react-icons/hi2";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <div className="flex min-h-[60vh] flex-col items-center justify-center gap-6 px-4 text-center">
            <div className="rounded-full bg-red-500/10 p-5">
                <HiExclamationTriangle className="h-10 w-10 text-red-400" />
            </div>

            <h2 className="text-2xl font-bold text-white">Something went wrong</h2>
            <p className="max-w-md text-sm text-gray-400">{error.message}</p>

            <button
                onClick={reset}
                className="rounded-lg bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-cyan-600"
            >
                Try Again
            </button>
        </div>
    );
}
