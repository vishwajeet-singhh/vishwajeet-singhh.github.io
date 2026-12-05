import About from "@/components/About";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import GitHubContributions from "@/components/GitHubContributions";
import Hero from "@/components/Hero";
import ProblemSolving from "@/components/ProblemSolving";
import Projects from "@/components/Projects";
import SiteHeader from "@/components/SiteHeader";
import Stack from "@/components/Stack";
import StatsProvider from "@/components/StatsProvider";
import VisitorLogger from "@/components/VisitorLogger";
import {SHOW_PROBLEM_SOLVING} from "@/data/features";

const App = () => (
    <StatsProvider>
        <VisitorLogger/>
        <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-full focus:bg-primary focus:px-4 focus:py-2 focus:text-on-primary"
        >
            Skip to content
        </a>
        <SiteHeader/>
        <main id="main" tabIndex={-1} className="focus:outline-none">
            <Hero/>
            <About/>
            <Projects/>
            <Experience/>
            <Stack/>
            {SHOW_PROBLEM_SOLVING && <ProblemSolving/>}
            <GitHubContributions/>
            <Contact/>
        </main>
        <Footer/>
    </StatsProvider>
);

export default App;
