"use client";
import React, { useState, useEffect } from 'react';
import { auth } from '@/lib/firebase';
import { onAuthStateChanged, User } from 'firebase/auth';

import Navbar from './components/Navbar';
import AuthModal from './components/AuthModal';
import Dashboard from "@/app/components/Dashboard";
import VideoSection from './components/VideoSection';
import LiveSchedule from './components/LiveSchedule';
import Services from './components/Services';
import { contentText } from '@/data';

export default function FitnessApp() {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthOpen, setAuthOpen] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    if (loading) return <div className="bg-black h-screen flex items-center justify-center text-orange-500 font-bold">LADEN...</div>;

    return (
        <div className="bg-zinc-950 text-white min-h-screen">
            <Navbar user={user} openAuth={() => setAuthOpen(true)} />
            <AuthModal isOpen={isAuthOpen} onClose={() => setAuthOpen(false)} />

            <main>
                {user ? (
                    // PRIVATNI DEO (Samo za članove)
                    <>
                        <Dashboard user={user} />
                        <VideoSection />
                        <LiveSchedule />
                        <Services />
                    </>
                ) : (
                    // JAVNI DEO (Marketing)
                    <HeroSection openAuth={() => setAuthOpen(true)} />
                )}
            </main>
        </div>
    );
}

function HeroSection({ openAuth }: any) {
    return (
        <section className="h-screen flex items-center justify-center text-center px-6">
            <div className="max-w-4xl">
                <h1 className="text-6xl md:text-8xl font-black italic mb-6">EROBERE DEINEN KÖRPER</h1>
                <button onClick={openAuth} className="bg-orange-600 px-10 py-4 font-black uppercase skew-x-[-12deg]">
                    <span className="inline-block skew-x-[12deg]">Jetzt Starten</span>
                </button>
            </div>
        </section>
    );
}