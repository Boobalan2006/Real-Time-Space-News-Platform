"use client";

import { useState, type FormEvent } from "react";
import { HiRocketLaunch } from "react-icons/hi2";
import { LuMail, LuMapPin, LuClock, LuCheckCircle } from "react-icons/lu";

export default function ContactPage() {
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
            {/* Page Header */}
            <section className="mb-16 text-center">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-cyan-400">
                    Get In Touch
                </p>
                <h1 className="mb-4 text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                    Contact{" "}
                    <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent">
                        Us
                    </span>
                </h1>
                <p className="mx-auto max-w-2xl text-lg text-gray-400">
                    Have a question, feedback, or just want to say hello? We&apos;d love
                    to hear from you.
                </p>
            </section>

            <div className="grid gap-12 lg:grid-cols-2">
                {/* Contact Info Cards */}
                <div className="flex flex-col gap-6">
                    <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-500/10">
                            <LuMail className="h-6 w-6 text-cyan-400" />
                        </div>
                        <h2 className="mb-2 text-xl font-bold text-white">Email Us</h2>
                        <p className="mb-3 text-sm text-gray-400">
                            For general inquiries or partnership opportunities, drop us an
                            email.
                        </p>
                        <a
                            href="mailto:contact@aeroinspace.com"
                            className="text-sm font-medium text-cyan-400 transition-colors hover:text-cyan-300"
                        >
                            contact@aeroinspace.com
                        </a>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/10">
                            <LuMapPin className="h-6 w-6 text-purple-400" />
                        </div>
                        <h2 className="mb-2 text-xl font-bold text-white">Our Location</h2>
                        <p className="mb-3 text-sm text-gray-400">
                            We&apos;re headquartered in the heart of India&apos;s tech
                            ecosystem.
                        </p>
                        <p className="text-sm font-medium text-cyan-400">
                            Aeroin SpaceTech Pvt. Ltd.
                            <br />
                            Bangalore, Karnataka, India
                        </p>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10">
                            <LuClock className="h-6 w-6 text-blue-400" />
                        </div>
                        <h2 className="mb-2 text-xl font-bold text-white">Working Hours</h2>
                        <p className="mb-3 text-sm text-gray-400">
                            Our team is available during standard business hours.
                        </p>
                        <p className="text-sm font-medium text-cyan-400">
                            Mon – Fri: 9:00 AM – 6:00 PM IST
                            <br />
                            Sat – Sun: Closed
                        </p>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm sm:p-10">
                    {submitted ? (
                        <div className="flex h-full flex-col items-center justify-center gap-4 text-center">
                            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-green-500/10">
                                <LuCheckCircle className="h-8 w-8 text-green-400" />
                            </div>
                            <h2 className="text-2xl font-bold text-white">
                                Message Sent!
                            </h2>
                            <p className="max-w-sm text-gray-400">
                                Thank you for reaching out. Our team will get back to you within
                                24–48 hours.
                            </p>
                            <button
                                onClick={() => setSubmitted(false)}
                                className="mt-4 rounded-full border border-white/10 bg-white/5 px-6 py-2 text-sm font-medium text-gray-300 transition-colors hover:bg-white/10 hover:text-white"
                            >
                                Send Another Message
                            </button>
                        </div>
                    ) : (
                        <>
                            <h2 className="mb-6 text-2xl font-bold text-white">
                                Send a Message
                            </h2>
                            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-2 block text-sm font-medium text-gray-300"
                                    >
                                        Full Name
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        placeholder="John Doe"
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="email"
                                        className="mb-2 block text-sm font-medium text-gray-300"
                                    >
                                        Email Address
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        placeholder="john@example.com"
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="subject"
                                        className="mb-2 block text-sm font-medium text-gray-300"
                                    >
                                        Subject
                                    </label>
                                    <input
                                        id="subject"
                                        type="text"
                                        required
                                        placeholder="How can we help?"
                                        className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="message"
                                        className="mb-2 block text-sm font-medium text-gray-300"
                                    >
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        required
                                        rows={5}
                                        placeholder="Tell us more about your inquiry..."
                                        className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder-gray-500 outline-none transition-colors focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 py-3 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40"
                                >
                                    <HiRocketLaunch className="h-4 w-4" />
                                    Send Message
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
