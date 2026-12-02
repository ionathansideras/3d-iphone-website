import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Highlights from "./components/Highlights";
import Model from "./components/Model";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import Footer from "./components/Footer";

function App() {
    const [showNotice, setShowNotice] = useState(true);

    return (
        <main className="bg-black">
            {showNotice && (
                <div className="w-full bg-yellow-500 text-black px-4 py-3 text-sm sm:text-base">
                    <div className="max-w-7xl mx-auto flex items-start justify-between gap-4">
                        <p>
                            This is not a real Apple website. It is a static site
                            for development practice and portfolio showcase only.
                        </p>
                        <button
                            type="button"
                            onClick={() => setShowNotice(false)}
                            className="self-center cursor-pointer font-bold leading-none hover:opacity-70"
                            aria-label="Close notice"
                        >
                            ×
                        </button>
                    </div>
                </div>
            )}
            <Navbar />
            <Hero />
            <Highlights />
            <Model />
            <Features />
            <HowItWorks />
            <Footer />
        </main>
    );
}

export default App;
