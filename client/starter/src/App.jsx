import remarkGfm from "remark-gfm";
import ReactMarkdown from "react-markdown";
import { useEffect, useMemo, useRef, useState } from "react";
import { FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
    ArrowRight,
    Award,
    Bold,
    Bot,
    Building2,
    CalendarCheck,
    Check,
    ChevronDown,
    Clock,
    Home,
    Layers3,
    Leaf,
    Mail,
    MapPin,
    Menu,
    MessageCircle,
    Palette,
    PenTool,
    Plus,
    Send,
    Sparkles,
    Star,
    Users,
    X,
} from "lucide-react";

const API_URL = "http://localhost:3000/api/chat";
const SESSIONS_KEY = "nord-ai-chat-sessions-v1";
const CURRENT_SESSION_KEY = "nord-ai-current-session-id-v1";

const heroImage = "https://images.unsplash.com/photo-1600210492493-0946911123ea?auto=format&fit=crop&w=2200&q=80";

const projects = [
    {
        title: "Serene Family Residence",
        category: "Residential Design",
        location: "BSD City",
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "Warm Minimal Apartment",
        category: "Apartment Styling",
        location: "South Jakarta",
        image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80",
    },
    {
        title: "Nord Workspace",
        category: "Commercial Design",
        location: "Tangerang",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80",
    },
];

const services = [
    {
        title: "Residential Design",
        icon: Home,
        text: "Layered homes shaped around routines, comfort, and personal style.",
    },
    {
        title: "Commercial Design",
        icon: Building2,
        text: "Thoughtful workspaces and hospitality interiors that feel refined and useful.",
    },
    {
        title: "Renovation",
        icon: PenTool,
        text: "Practical planning for layouts, finishes, lighting, and construction decisions.",
    },
    {
        title: "Furniture Styling",
        icon: Palette,
        text: "Furniture, decor, and material selections that make every room feel complete.",
    },
    {
        title: "2D & 3D Visualization",
        icon: Layers3,
        text: "Clear plans and visuals so decisions feel confident before work begins.",
    },
];

const reasons = [
    {
        title: "Experienced Designers",
        icon: Award,
        text: "A senior team with a precise eye for proportion, detail, and daily function.",
    },
    {
        title: "Personalized Approach",
        icon: Users,
        text: "Every proposal starts with your lifestyle, budget, and sense of home.",
    },
    {
        title: "Sustainable Materials",
        icon: Leaf,
        text: "Responsible finishes and durable materials selected with long-term value in mind.",
    },
    {
        title: "On-time Delivery",
        icon: Clock,
        text: "Clear milestones and practical coordination from concept through completion.",
    },
];

const testimonials = [
    {
        name: "Maya Santoso",
        role: "Homeowner",
        quote: "Nord Studio turned our compact apartment into a calm, functional home. Every detail feels considered.",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&q=80",
    },
    {
        name: "Dimas Pratama",
        role: "Cafe Owner",
        quote: "The team understood our brand immediately and delivered a warm commercial space our guests love.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=160&q=80",
    },
    {
        name: "Anita Wijaya",
        role: "Renovation Client",
        quote: "They balanced beauty, budget, and timelines with impressive care. The process felt transparent.",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&q=80",
    },
];

const stats = [
    ["180+", "Projects Completed"],
    ["140+", "Happy Clients"],
    ["9", "Years Experience"],
];

function App() {
    return (
        <div className="min-h-screen overflow-x-hidden bg-ivory text-walnut">
            <Navbar />
            <main>
                <Hero />
                <FeaturedProjects />
                <Services />
                <WhyChooseUs />
                <Testimonials />
                <AboutStudio />
                <ContactCta />
            </main>
            <Footer />
            <ChatWidget />
        </div>
    );
}

function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const navItems = ["Projects", "Services", "About", "Contact"];

    useEffect(() => {
        const onScroll = () => setIsScrolled(window.scrollY > 24);
        onScroll();
        window.addEventListener("scroll", onScroll);
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    return (
        <header
            className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
                isScrolled ? "bg-ivory/90 shadow-sm shadow-stone-900/5 backdrop-blur-xl" : "bg-transparent"
            }`}>
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
                <a href="#home" className="group flex items-center gap-3" aria-label="Nord Studio home">
                    <div
                        className={`grid size-11 place-items-center rounded-full border transition-colors ${
                            isScrolled ? "border-walnut" : "border-white/70"
                        }`}>
                        <span
                            className={`font-serif text-xl font-semibold ${isScrolled ? "text-walnut" : "text-white"}`}>
                            N
                        </span>
                    </div>
                    <span
                        className={`text-lg font-semibold tracking-[0.18em] ${isScrolled ? "text-walnut" : "text-white"}`}>
                        NORD
                    </span>
                </a>

                <div className="hidden items-center gap-8 md:flex">
                    {navItems.map((item) => (
                        <a
                            key={item}
                            href={`#${item.toLowerCase()}`}
                            className={`text-sm font-medium transition hover:text-clay ${
                                isScrolled ? "text-walnut" : "text-white"
                            }`}>
                            {item}
                        </a>
                    ))}
                </div>

                <button
                    type="button"
                    className={`grid size-11 place-items-center rounded-full border md:hidden ${
                        isScrolled
                            ? "border-walnut/15 bg-white/70 text-walnut"
                            : "border-white/30 bg-white/10 text-white"
                    }`}
                    aria-label="Open navigation"
                    aria-expanded={isOpen}
                    onClick={() => setIsOpen(true)}>
                    <Menu size={20} />
                </button>
            </nav>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-walnut/40 p-4 backdrop-blur-sm md:hidden"
                        onClick={() => setIsOpen(false)}>
                        <motion.div
                            initial={{ y: -16, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: -16, opacity: 0 }}
                            className="rounded-[2rem] bg-ivory p-5 shadow-2xl"
                            onClick={(event) => event.stopPropagation()}>
                            <div className="flex items-center justify-between">
                                <span className="font-semibold tracking-[0.18em]"></span>
                                <button
                                    type="button"
                                    className="grid size-10 place-items-center rounded-full bg-linen"
                                    onClick={() => setIsOpen(false)}
                                    aria-label="Close navigation">
                                    <X size={18} />
                                </button>
                            </div>
                            <div className="mt-6 grid gap-3">
                                {navItems.map((item) => (
                                    <a
                                        key={item}
                                        href={`#${item.toLowerCase()}`}
                                        className="rounded-2xl px-4 py-3 text-lg font-medium hover:bg-linen"
                                        onClick={() => setIsOpen(false)}>
                                        {item}
                                    </a>
                                ))}
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}

function Hero() {
    const title = [
        ["The", "First", "Step"],
        ["to your", "Dream", "Interior"],
    ];

    return (
        <section id="home" className="relative min-h-[92svh] overflow-hidden">
            <div className="absolute inset-0">
                <img
                    src={heroImage}
                    alt="Modern living room with warm neutral furniture"
                    className="h-full w-full object-cover"
                    fetchPriority="high"
                />
                <div className="absolute inset-0 bg-black/50" />
                <div className="absolute inset-0 bg-gradient-to-r from-walnut/80 via-walnut/42 to-walnut/10" />
                <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ivory to-transparent" />
            </div>
            <div className="relative mx-auto flex min-h-[92svh] max-w-7xl items-end px-5 pb-40 pt-32 sm:px-8 lg:pb-35">
                <FadeIn className="max-w-3xl text-white">
                    <p className="mb-5 inline-flex rounded-full border border-white/25 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
                        Interior Design Studio
                    </p>
                    <motion.h1
                        className="font-serif text-5xl leading-[0.95] sm:text-6xl lg:text-7xl"
                        initial="hidden"
                        animate="visible"
                        variants={{
                            hidden: {},
                            visible: {
                                transition: {
                                    staggerChildren: 0.2,
                                },
                            },
                        }}>
                        {title.map((line, lineIndex) => (
                            <div key={lineIndex} className="overflow-hidden">
                                {line.map((word, index) => (
                                    <motion.span
                                        key={index}
                                        variants={{
                                            hidden: {
                                                opacity: 0,
                                                y: 50,
                                            },
                                            visible: {
                                                opacity: 1,
                                                y: 0,
                                            },
                                        }}
                                        transition={{
                                            duration: 0.7,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                        className="inline-block mr-4">
                                        {word}
                                    </motion.span>
                                ))}
                            </div>
                        ))}
                    </motion.h1>
                    <p className="mt-6 max-w-2xl text-lg leading-8 text-white/86">
                        Nord Studio creates warm, timeless interiors shaped around your routines, personality, and
                        future plans, from first layout ideas to the final styling layer.
                    </p>
                    <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                        <a
                            href="#contact"
                            className="inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-6 py-4 text-sm font-semibold text-walnut shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:bg-white">
                            Book Consultation <ArrowRight size={17} />
                        </a>
                        <a
                            href="#projects"
                            className="inline-flex items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-4 text-sm font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/18">
                            View Portfolio
                        </a>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}

function FeaturedProjects() {
    return (
        <Section
            id="projects"
            eyebrow="Featured Projects"
            title="Quiet luxury, crafted for real life"
            text="A closer look at homes and commercial spaces designed with balance, texture, and lasting comfort.">
            <div className="grid gap-6 lg:grid-cols-3">
                {projects.map((project) => (
                    <FadeIn key={project.title}>
                        <article className="group overflow-hidden rounded-[1.75rem] bg-white shadow-xl shadow-stone-900/5 transition duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-stone-900/10">
                            <div className="aspect-[4/5] overflow-hidden">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                    loading="lazy"
                                />
                            </div>
                            <div className="p-6">
                                <div className="flex items-center justify-between gap-4 text-sm text-ash">
                                    <span>{project.category}</span>
                                    <span className="inline-flex items-center gap-1">
                                        <MapPin size={14} /> {project.location}
                                    </span>
                                </div>
                                <h3 className="mt-3 font-serif text-2xl text-walnut">{project.title}</h3>
                            </div>
                        </article>
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}

function Services() {
    return (
        <Section
            id="services"
            eyebrow="Our Services"
            title="From first concept to final atmosphere"
            text="Choose focused support for a single room or an end-to-end interior design process for a full property.">
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-5">
                {services.map(({ title, icon: Icon, text }) => (
                    <FadeIn key={title}>
                        <article className="h-full rounded-[1.5rem] border border-walnut/10 bg-white/70 p-6 shadow-lg shadow-stone-900/4 transition hover:-translate-y-1 hover:bg-white">
                            <div className="grid size-12 place-items-center rounded-2xl bg-linen text-walnut">
                                <Icon size={21} />
                            </div>
                            <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                            <p className="mt-3 text-sm leading-6 text-ash">{text}</p>
                        </article>
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}

function WhyChooseUs() {
    return (
        <section className="bg-white py-20 sm:py-28">
            <div className="mx-auto max-w-7xl px-5 sm:px-8">
                <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                    <FadeIn>
                        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-clay">Why Choose Us</p>
                        <h2 className="mt-4 font-serif text-4xl leading-tight text-walnut sm:text-5xl">
                            Designed with calm confidence
                        </h2>
                        <p className="mt-5 text-lg leading-8 text-ash">
                            We combine refined taste with practical project discipline, so the final space feels
                            beautiful, usable, and deeply personal.
                        </p>
                    </FadeIn>
                    <div className="grid gap-5 sm:grid-cols-2">
                        {reasons.map(({ title, icon: Icon, text }) => (
                            <FadeIn key={title}>
                                <article className="rounded-[1.5rem] bg-ivory p-6 shadow-lg shadow-stone-900/4 transition hover:-translate-y-1">
                                    <div className="flex items-start gap-4">
                                        <div className="grid size-12 shrink-0 place-items-center rounded-2xl bg-walnut text-ivory">
                                            <Icon size={20} />
                                        </div>
                                        <div>
                                            <h3 className="font-semibold">{title}</h3>
                                            <p className="mt-2 text-sm leading-6 text-ash">{text}</p>
                                        </div>
                                    </div>
                                </article>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}

function Testimonials() {
    return (
        <Section
            id="testimonials"
            eyebrow="Testimonials"
            title="Clients remember how the process felt"
            text="Warm communication, clear decisions, and thoughtful details from first meeting to handover.">
            <div className="grid gap-6 lg:grid-cols-3">
                {testimonials.map((item) => (
                    <FadeIn key={item.name}>
                        <article className="h-full rounded-[1.75rem] bg-white p-7 shadow-xl shadow-stone-900/5">
                            <div className="flex gap-1 text-clay" aria-label="5 star rating">
                                {Array.from({ length: 5 }).map((_, index) => (
                                    <Star key={index} size={16} fill="currentColor" />
                                ))}
                            </div>
                            <p className="mt-6 leading-7 text-ash">"{item.quote}"</p>
                            <div className="mt-7 flex items-center gap-4">
                                <img
                                    src={item.avatar}
                                    alt={item.name}
                                    className="size-12 rounded-full object-cover"
                                    loading="lazy"
                                />
                                <div>
                                    <h3 className="font-semibold">{item.name}</h3>
                                    <p className="text-sm text-ash">{item.role}</p>
                                </div>
                            </div>
                        </article>
                    </FadeIn>
                ))}
            </div>
        </Section>
    );
}

function AboutStudio() {
    return (
        <section id="about" className="bg-white py-20 sm:py-28">
            <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:items-center">
                <FadeIn>
                    <div className="overflow-hidden rounded-[2rem] shadow-2xl shadow-stone-900/10">
                        <img
                            src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80"
                            alt="Interior designer reviewing materials in studio"
                            className="aspect-[4/5] w-full object-cover transition duration-700 hover:scale-105"
                            loading="lazy"
                        />
                    </div>
                </FadeIn>
                <FadeIn>
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-clay">About Studio</p>
                    <h2 className="mt-4 font-serif text-4xl leading-tight text-walnut sm:text-5xl">
                        A studio for timeless, livable interiors
                    </h2>
                    <p className="mt-6 text-lg leading-8 text-ash">
                        Nord Studio was founded for clients who want a home that feels intentional without feeling
                        staged. We listen closely, plan carefully, and compose spaces through natural materials, layered
                        lighting, and furniture that supports real daily life.
                    </p>
                    <div className="mt-9 grid grid-cols-3 gap-3">
                        {stats.map(([value, label]) => (
                            <div key={label} className="rounded-[1.25rem] bg-ivory p-5 text-center">
                                <div className="font-serif text-3xl text-walnut">{value}</div>
                                <div className="mt-2 text-xs font-medium uppercase leading-5 tracking-[0.12em] text-ash">
                                    {label}
                                </div>
                            </div>
                        ))}
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}

function ContactCta() {
    return (
        <section id="contact" className="px-5 py-20 sm:px-8 sm:py-28">
            <FadeIn className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-walnut px-6 py-16 text-center text-ivory shadow-2xl shadow-stone-900/15 sm:px-12">
                <Sparkles className="mx-auto text-linen" size={32} />
                <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight sm:text-5xl">
                    Ready to shape a space that feels beautifully yours?
                </h2>
                <p className="mx-auto mt-5 max-w-2xl text-ivory/78">
                    Start with a consultation and receive thoughtful guidance for layout, mood, materials, and next
                    steps.
                </p>
                <a
                    href="mailto:hello@nordstudio.co"
                    className="mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-ivory px-6 py-4 text-sm font-semibold text-walnut transition hover:-translate-y-0.5 hover:bg-white">
                    Contact Nord Studio
                </a>
            </FadeIn>
        </section>
    );
}

function Footer() {
    return (
        <footer className="border-t border-walnut/10 bg-white px-5 py-10 sm:px-8">
            <div className="mx-auto flex max-w-7xl flex-col items-center gap-5 text-center">
                <div>
                    <div className="font-semibold tracking-[0.18em]">NORD STUDIO</div>
                    <p className="mt-2 text-sm text-ash">Green Office Park 15, BSD City, South Tangerang, Indonesia</p>
                </div>
                <nav className="flex flex-wrap gap-5 text-sm text-ash">
                    {["Projects", "Services", "About", "Contact"].map((item) => (
                        <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-walnut">
                            {item}
                        </a>
                    ))}
                </nav>
                <div className="flex items-center gap-3">
                    <a
                        href="https://wa.me/628155550188"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="grid size-10 place-items-center rounded-full bg-ivory text-sm font-semibold text-walnut transition hover:bg-linen"
                        aria-label="WhatsApp">
                        <FaWhatsapp size={20} />
                    </a>
                    <a
                        href="https://instagram.com"
                        className="grid size-10 place-items-center rounded-full bg-ivory text-sm font-semibold text-walnut transition hover:bg-linen"
                        aria-label="Instagram">
                        <FaInstagram size={20} />
                    </a>
                    <a
                        href="https://linkedin.com"
                        className="grid size-10 place-items-center rounded-full bg-ivory text-sm font-semibold text-walnut transition hover:bg-linen"
                        aria-label="LinkedIn">
                        <FaLinkedin size={20} />
                    </a>
                </div>
            </div>
            <div className="mx-auto mt-8 max-w-7xl border-t border-walnut/10 pt-6 text-center text-xs text-ash">
                <b>©</b> 2026 Nord Studio. All rights reserved.
            </div>
        </footer>
    );
}

function ChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [sessions, setSessions] = useState(() => normalizeSessions(loadSessions()));
    const [currentSessionId, setCurrentSessionId] = useState(() => loadCurrentSessionId());
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const currentSession = useMemo(() => {
        return sessions.find((session) => session.id === currentSessionId) || sessions[0];
    }, [sessions, currentSessionId]);

    useEffect(() => {
        if (!sessions.length) {
            const session = createSession();
            setSessions([session]);
            setCurrentSessionId(session.id);
            return;
        }

        if (!currentSessionId || !sessions.some((session) => session.id === currentSessionId)) {
            setCurrentSessionId(sessions[0].id);
        }
    }, [sessions, currentSessionId]);

    useEffect(() => {
        localStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
    }, [sessions]);

    useEffect(() => {
        if (currentSessionId) {
            localStorage.setItem(CURRENT_SESSION_KEY, currentSessionId);
        }
    }, [currentSessionId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [currentSession?.messages, isLoading, isOpen]);

    const addMessage = (role, text) => {
        const createdAt = new Date().toISOString();
        setSessions((previous) => {
            const updated = previous.map((session) => {
                if (session.id !== currentSession.id) return session;

                const messages = [...session.messages, { role, text, createdAt }];
                const firstUserMessage =
                    role === "user" && session.messages.filter((message) => message.role === "user").length === 0;

                return {
                    ...session,
                    title: firstUserMessage ? createTitle(text) : session.title,
                    messages,
                    updatedAt: createdAt,
                };
            });

            return sortSessions(updated);
        });
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        const userMessage = input.trim();
        if (!userMessage || isLoading || !currentSession) return;

        const nextConversation = [...currentSession.messages, { role: "user", text: userMessage }];
        addMessage("user", userMessage);
        setInput("");
        setIsLoading(true);

        try {
            const response = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ conversation: nextConversation }),
            });
            const data = await response.json().catch(() => ({}));

            if (!response.ok) {
                throw new Error(data.error || "Nord AI is unavailable right now.");
            }

            addMessage("model", data.output || "Nord AI did not return a response.");
        } catch (error) {
            addMessage("model", error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const startNewChat = () => {
        const session = createSession();
        setSessions((previous) => [session, ...previous]);
        setCurrentSessionId(session.id);
    };

    const greetings = [
        {
            title: "👋 Hi there!",
            text: "May I help you today?",
        },
        {
            title: "🏡 Need design advice?",
            text: "Ask me about styles, layouts, or budgets.",
        },
        {
            title: "📅 Free Consultation",
            text: "Let's discuss your dream space!",
        },
    ];

    const [greetingIndex, setGreetingIndex] = useState(0);
    const [hasInteracted, setHasInteracted] = useState(false);

    useEffect(() => {
        if (isOpen || hasInteracted) return;

        const interval = setInterval(() => {
            setGreetingIndex((prev) => (prev + 1) % greetings.length);
        }, 3000);

        return () => clearInterval(interval);
    }, [isOpen, hasInteracted]);

    return (
        <div className="fixed bottom-5 right-5 z-50 sm:bottom-6 sm:right-6">
            <AnimatePresence>
                {isOpen && (
                    <motion.section
                        initial={{ opacity: 0, y: 24, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 24, scale: 0.96 }}
                        transition={{ duration: 0.24, ease: "easeOut" }}
                        className="mb-4 flex h-[500px] max-w-[440px] flex-col overflow-hidden rounded-[1.75rem] border border-white/70 bg-ivory shadow-2xl shadow-stone-950/20"
                        aria-label="Nord AI chat">
                        <div className="bg-walnut p-4 text-ivory">
                            <div className="flex items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className="grid size-10 place-items-center rounded-full bg-ivory/14">
                                        <Bot size={20} />
                                    </div>
                                    <div>
                                        <h2 className="font-semibold">Nord AI</h2>
                                        <p className="text-xs text-ivory/70">Virtual Interior Consultation Assistant</p>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setIsOpen(false)}
                                    className="grid size-9 place-items-center rounded-full bg-white/10 transition hover:bg-white/18"
                                    aria-label="Close chat">
                                    <X size={17} />
                                </button>
                            </div>
                            <div className="mt-4 flex gap-2">
                                <div className="relative flex-1">
                                    <select
                                        value={currentSession?.id || ""}
                                        onChange={(event) => setCurrentSessionId(event.target.value)}
                                        className="w-full appearance-none rounded-full border border-white/15 bg-white/10 px-4 py-2 pr-9 text-xs text-ivory outline-none"
                                        aria-label="Chat session">
                                        {sessions.map((session) => (
                                            <option key={session.id} value={session.id} className="text-walnut">
                                                {session.title}
                                            </option>
                                        ))}
                                    </select>

                                    <ChevronDown
                                        size={14}
                                        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-ivory/60"
                                    />
                                </div>
                                <button
                                    type="button"
                                    onClick={startNewChat}
                                    className="rounded-full bg-ivory px-3 py-2 text-xs font-semibold text-walnut transition hover:bg-white">
                                    <Plus size={14} />
                                </button>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto px-4 py-5">
                            {!currentSession?.messages.length && (
                                <div className="mr-auto max-w-[80%] rounded-3xl rounded-bl-md border border-walnut/10 bg-white px-5 py-3.5 text-sm text-walnut shadow-sm">
                                    <p className="font-semibold">Hi there! I'm Nord AI.</p>

                                    <p className="mt-3 leading-7">Let's create a space you'll love!</p>

                                    <p className="mt-3 leading-7">
                                        Tell me about your room, and I'll provide personalized design recommendations
                                        before you connect with our team.
                                    </p>
                                </div>
                            )}
                            <div className="space-y-3">
                                {currentSession?.messages.map((message, index) => (
                                    <ChatBubble key={`${message.createdAt}-${index}`} message={message} />
                                ))}
                                {isLoading && <TypingIndicator />}
                                <div ref={messagesEndRef} />
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="border-t border-walnut/10 bg-white p-3">
                            <div className="flex items-center gap-2 rounded-full bg-ivory p-2">
                                <input
                                    value={input}
                                    onChange={(event) => setInput(event.target.value)}
                                    disabled={isLoading}
                                    placeholder="Ask about your space..."
                                    className="min-w-0 flex-1 bg-transparent px-3 text-sm text-walnut placeholder:text-ash outline-none focus:outline-none focus:ring-0 disabled:opacity-60"
                                    aria-label="Message Nord AI"
                                />
                                <button
                                    type="submit"
                                    disabled={!input.trim() || isLoading}
                                    className="grid size-10 shrink-0 place-items-center rounded-full bg-clay text-white transition hover:bg-walnut disabled:cursor-not-allowed disabled:opacity-50"
                                    aria-label="Send message">
                                    <Send size={17} />
                                </button>
                            </div>
                        </form>
                    </motion.section>
                )}
            </AnimatePresence>

            <div className="relative">
                <AnimatePresence mode="wait">
                    {!isOpen && !hasInteracted && (
                        <motion.div
                            key={greetingIndex}
                            initial={{
                                opacity: 0,
                                scale: 0.7,
                                y: 20,
                                transformOrigin: "bottom right",
                            }}
                            animate={{
                                opacity: 1,
                                scale: 1,
                                y: 0,
                            }}
                            exit={{
                                opacity: 0,
                                scale: 0.8,
                                y: 10,
                            }}
                            transition={{
                                type: "spring",
                                stiffness: 450,
                                damping: 22,
                            }}
                            className="absolute bottom-20 right-0 w-64 rounded-2xl bg-white p-4 shadow-2xl">
                            <h4 className="font-semibold">{greetings[greetingIndex].title}</h4>

                            <p className="mt-1 text-sm text-ash">{greetings[greetingIndex].text}</p>

                            <div className="absolute -bottom-2 right-8 h-4 w-4 rotate-45 bg-white" />
                        </motion.div>
                    )}
                </AnimatePresence>

                <button
                    type="button"
                    onClick={() => {
                        setHasInteracted(true);
                        setIsOpen((prev) => !prev);
                    }}
                    className="ml-auto flex size-16 items-center justify-center rounded-full bg-clay text-white shadow-2xl shadow-clay/35 transition hover:-translate-y-1 hover:bg-walnut"
                    aria-label={isOpen ? "Close chat" : "Open chat"}>
                    {isOpen ? <ChevronDown size={26} /> : <MessageCircle size={26} />}
                </button>
            </div>
        </div>
    );
}

function ChatBubble({ message }) {
    const isUser = message.role === "user";

    return (
        <div
            className={`relative max-w-[80%] rounded-3xl px-5 py-3.5 text-sm transition ${
                isUser
                    ? "ml-auto rounded-br-md bg-clay text-white shadow-md shadow-clay/20"
                    : "mr-auto rounded-bl-md border border-walnut/10 bg-white text-walnut shadow-sm"
            }`}>
            {isUser ? (
                <p className="leading-7">{message.text}</p>
            ) : (
                <ReactMarkdown
                    remarkPlugins={[remarkGfm]}
                    components={{
                        p: ({ children }) => <p className="mb-3 last:mb-0 leading-7">{children}</p>,
                        h1: ({ children }) => <h1 className="mb-3 text-xl font-bold">{children}</h1>,
                        h2: ({ children }) => <h2 className="mb-2 mt-5 text-lg font-semibold">{children}</h2>,
                        ul: ({ children }) => <ul className="mb-3 list-disc space-y-1 pl-5">{children}</ul>,
                    }}>
                    {message.text}
                </ReactMarkdown>
            )}
        </div>
    );
}

function TypingIndicator() {
    return (
        <div className="flex justify-start">
            <div className="flex items-center gap-1 rounded-[1.2rem] rounded-bl-md bg-white px-4 py-3 shadow-sm">
                {[0, 1, 2].map((item) => (
                    <motion.span
                        key={item}
                        className="size-2 rounded-full bg-clay"
                        animate={{ y: [0, -4, 0], opacity: [0.45, 1, 0.45] }}
                        transition={{ duration: 0.8, repeat: Infinity, delay: item * 0.12 }}
                    />
                ))}
            </div>
        </div>
    );
}

function Section({ id, eyebrow, title, text, children }) {
    return (
        <section id={id} className="px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-7xl">
                <FadeIn className="mx-auto mb-12 max-w-3xl text-center">
                    <p className="text-sm font-semibold uppercase tracking-[0.22em] text-clay">{eyebrow}</p>
                    <h2 className="mt-4 font-serif text-4xl leading-tight text-walnut sm:text-5xl">{title}</h2>
                    <p className="mt-5 text-lg leading-8 text-ash">{text}</p>
                </FadeIn>
                {children}
            </div>
        </section>
    );
}

function FadeIn({ children, className = "" }) {
    const prefersReducedMotion = useReducedMotion();

    return (
        <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className={className}>
            {children}
        </motion.div>
    );
}

function createSession() {
    const now = new Date().toISOString();
    return {
        id: createSessionId(),
        title: "New consultation",
        messages: [],
        createdAt: now,
        updatedAt: now,
    };
}

function createSessionId() {
    if (globalThis.crypto && typeof globalThis.crypto.randomUUID === "function") {
        return globalThis.crypto.randomUUID();
    }

    return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function createTitle(text) {
    return text.length > 34 ? `${text.slice(0, 31)}...` : text;
}

function loadSessions() {
    try {
        const storedSessions = JSON.parse(localStorage.getItem(SESSIONS_KEY));
        return Array.isArray(storedSessions) ? storedSessions : [];
    } catch {
        return [];
    }
}

function loadCurrentSessionId() {
    return localStorage.getItem(CURRENT_SESSION_KEY);
}

function normalizeSessions(storedSessions) {
    if (!storedSessions.length) {
        return [createSession()];
    }

    return sortSessions(
        storedSessions.map((session) => ({
            id: session.id || createSessionId(),
            title: session.title || "New consultation",
            messages: Array.isArray(session.messages) ? session.messages : [],
            createdAt: session.createdAt || new Date().toISOString(),
            updatedAt: session.updatedAt || session.createdAt || new Date().toISOString(),
        }))
    );
}

function sortSessions(value) {
    return [...value].sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

export default App;
