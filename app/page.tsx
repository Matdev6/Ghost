"use client"

import Header from "./components/header";
import HomeSection from "./components/HomeSection";
import BeatsExclusivos from "./components/BeatsExclusivos";
import Services from "./components/Services";
import About from "./components/About";
import Footer from "./components/Footer";
import NaoExclusivos from "./components/NãoExclusivo";


export default function Home() {
	return (
		<div className="min-h-screen w-full flex flex-col bg-black text-neutral-50 relative overflow-hidden">
			<Header />

			<HomeSection />

			<BeatsExclusivos />

			<Services />

			<NaoExclusivos />

			<About />

			<Footer />
		</div>
	);
}
