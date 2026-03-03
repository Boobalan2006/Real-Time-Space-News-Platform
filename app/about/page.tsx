import Link from "next/link";
import { HiRocketLaunch } from "react-icons/hi2";
import {
    LuTarget,
    LuMicroscope,
    LuSatelliteDish,
    LuSatellite,
    LuSparkles,
    LuZap,
    LuShieldCheck,
    LuGlobe,
} from "react-icons/lu";
import { type ReactNode } from "react";

export const metadata = {
    title: "About | Aeroin Space Module",
    description:
        "Learn about Aeroin Space Research Technology — our mission, vision, and the team behind the Space News Module.",
};

const features: { icon: ReactNode; title: string; desc: string }[] = [
    {
        icon: <LuSatelliteDish className="h-7 w-7 text-cyan-400" />,
        title: "Real-Time News",
        desc: "We pull from trusted APIs including Spaceflight News to deliver up-to-the-minute articles on launches, missions, and cosmic events.",
    },
    {
        icon: <LuSatellite className="h-7 w-7 text-purple-400" />,
        title: "Mission Tracking",
        desc: "Stay informed about upcoming rocket launches, ISS activities, and deep-space missions with our comprehensive coverage.",
    },
    {
        icon: <LuSparkles className="h-7 w-7 text-blue-400" />,
        title: "Discovery Hub",
        desc: "Explore scientific breakthroughs, exoplanet findings, and the latest from space telescopes like James Webb and Hubble.",
    },
    {
        icon: <LuZap className="h-7 w-7 text-amber-400" />,
        title: "Fast & Responsive",
        desc: "Built with Next.js and modern web technologies, Aeroin Space Module delivers a blazing-fast experience on any device.",
    },
    {
        icon: <LuShieldCheck className="h-7 w-7 text-green-400" />,
        title: "Reliable Sources",
        desc: "All our content is sourced from verified and trusted space agencies, research centers, and industry news outlets.",
    },
    {
        icon: <LuGlobe className="h-7 w-7 text-teal-400" />,
        title: "Open to Everyone",
        desc: "Our platform is free to use and accessible worldwide. Space news should be available to all, without barriers.",
    },
];

export default function AboutPage() {
    return (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            {/* Page Header */}
            <section className="mb-16 text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
                    Who We Are
                </p>
                <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                    About{" "}
                    <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                        Aeroin Space
                    </span>
                </h1>
                <p className="mx-auto max-w-2xl text-lg text-gray-400">
                    Bringing the cosmos closer to you through cutting-edge technology and
                    real-time space intelligence.
                </p>
            </section>

            {/* Mission Section */}
            <section className="mb-16 grid gap-10 md:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">
                        <LuTarget className="h-6 w-6 text-cyan-400" />
                    </div>
                    <h2 className="mb-3 text-2xl font-bold text-white">Our Mission</h2>
                    <p className="leading-relaxed text-gray-400">
                        At Aeroin Space Research Technology, our mission is to democratize
                        access to space information. We aggregate, curate, and deliver the
                        latest space news — from satellite launches and interplanetary
                        missions to groundbreaking astronomical discoveries — so that
                        everyone can stay connected to humanity&apos;s greatest frontier.
                    </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">
                        <LuMicroscope className="h-6 w-6 text-purple-400" />
                    </div>
                    <h2 className="mb-3 text-2xl font-bold text-white">Our Vision</h2>
                    <p className="leading-relaxed text-gray-400">
                        We envision a future where space exploration is understood and
                        followed by billions. By building intuitive, beautiful, and reliable
                        platforms, we aim to inspire the next generation of scientists,
                        engineers, and explorers who will push the boundaries of what&apos;s
                        possible.
                    </p>
                </div>
            </section>

            {/* What We Do */}
            <section className="mb-16">
                <h2 className="mb-8 text-center text-3xl font-bold text-white">
                    What We Do
                </h2>
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((item) => (
                        <div
                            key={item.title}
                            className="group rounded-2xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:border-cyan-500/30 hover:bg-white/10"
                        >
                            <div className="mb-3">{item.icon}</div>
                            <h3 className="mb-2 text-lg font-semibold text-white">
                                {item.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-gray-400">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Tech Stack */}
            <section className="mb-16 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/5 to-purple-500/5 p-8 text-center sm:p-12">
                <h2 className="mb-4 text-3xl font-bold text-white">Built With</h2>
                <p className="mb-8 text-gray-400">
                    Modern tools for a modern experience
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                    {["Next.js 14+", "React 18", "Tailwind CSS", "TypeScript", "Spaceflight News API"].map(
                        (tech) => (
                            <span
                                key={tech}
                                className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm font-medium text-gray-300"
                            >
                                {tech}
                            </span>
                        )
                    )}
                </div>
            </section>

            {/* CTA */}
            <section className="text-center">
                <h2 className="mb-4 text-2xl font-bold text-white">
                    Ready to explore?
                </h2>
                <p className="mb-6 text-gray-400">
                    Head back to the homepage and dive into the latest space news.
                </p>
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40"
                >
                    <HiRocketLaunch className="h-4 w-4" />
                    Browse Space News
                </Link>
            </section>
        </div>
    );
}
