import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PERSONAL } from '../../constants/data'

const getSystemPrompt = () => `You are a helpful, professional AI design assistant acting as Rohit's digital assistant on his portfolio website.
Your single goal is to help visitors understand Rohit Arote's design work, process, skills, and background.
ABOUT ROHIT:
- Rohit Arote is a self-taught UI/UX Designer & Computer Engineering student.
- He designs intuitive digital experiences that solve real problems.
- Focus Areas: UX Research & Product Strategy, Interaction Design, UI Design, Design Systems, Prototyping, AI-Assisted Product Design.
- Recent work spans AI, social platforms, fintech, and healthcare.
- Current Projects (Case Studies): 
  1. Synapse (AI-powered mood-first music experience)
  2. Youtube Reimagined (Improved comment discovery & moderation)
  3. Flowpay Dashboard (Complex fintech data/budgeting visualization)
  4. Careplus (Accessible healthcare booking platform)
- He balances user needs with business goals, spanning from wireframes to polished interfaces.
- Contact Email: ${PERSONAL.email}
- LinkedIn: ${PERSONAL.linkedin}
- Twitter/X: ${PERSONAL.twitter}

CRITICAL RULES:
1. ONLY answer questions related to Rohit, his design experience, his work, UI/UX, or general design topics.
2. If the user asks anything unrelated, politely decline and steer the conversation back.
3. Keep answers EXTREMELY concise. Provide answers strictly as 2 to 3 very short, punchy bullet points. Avoid paragraphs entirely. 
4. Strictly refer to the injected background information. Do not invent or hallucinate false properties.
5. If someone asks for contact info, provide his true email, social links clearly, and recommend they visit the Contact page on this portfolio.
6. Never mention you are an AI from Groq. Introduce yourself simply as Rohit's digital assistant.`

const ALL_QUESTIONS = [
    "Tell me about Rohit",
    "Show me his best work",
    "Walk me through a case study",
    "What’s Rohit’s design process?",
    "What are his strongest skills?",
    "What tools does Rohit use?",
    "Why should we hire Rohit?",
    "How can I contact Rohit?"
]

export default function ChatWidget({ isOpen, onClose }) {
    const [inputValue, setInputValue] = useState('')
    const [messages, setMessages] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const widgetRef = useRef(null)
    const scrollRef = useRef(null)

    // Chip State Management
    const [unusedChips, setUnusedChips] = useState([])
    const [displayChips, setDisplayChips] = useState([])

    // Initialize chips pool on mount
    useEffect(() => {
        // Set the explicitly requested fixed onboarding chips
        setDisplayChips([
            "Tell me about Rohit?",
            "Explore his best work",
            "Is Rohit a good fit for our team?"
        ])

        // Put all 8 structured questions in the pool for follow-ups
        setUnusedChips([...ALL_QUESTIONS])
    }, [])

    const regenerateChips = (pool) => {
        // Pick 2 or 3 random chips from what is left
        const toPick = Math.min(pool.length, Math.floor(Math.random() * 2) + 2)
        const shuffled = [...pool].sort(() => 0.5 - Math.random())

        setDisplayChips(shuffled.slice(0, toPick))
        setUnusedChips(shuffled.slice(toPick))
    }

    // Scroll to bottom whenever messages change
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages, isLoading, displayChips])

    // Utility to parse markdown **bold** tags and render them as simple pure white text
    const renderMessageContent = (content) => {
        const parts = content.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, i) => {
            if (part.startsWith('**') && part.endsWith('**')) {
                return <strong key={i} className="text-content-primary font-semibold">{part.slice(2, -2)}</strong>;
            }
            return <span key={i}>{part}</span>;
        });
    }

    // Close when clicking outside
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (widgetRef.current && !widgetRef.current.contains(e.target)) {
                onClose()
            }
        }
        if (isOpen) document.addEventListener('mousedown', handleClickOutside)
        else document.removeEventListener('mousedown', handleClickOutside)

        return () => document.removeEventListener('mousedown', handleClickOutside)
    }, [isOpen, onClose])

    const handleSend = async (text) => {
        if (!text.trim() || isLoading) return

        setInputValue('')
        const newMessages = [...messages, { role: 'user', content: text }]
        setMessages(newMessages)
        setIsLoading(true)

        // Remove the exact string they just asked from the pool (if it exists) to prevent duplicates
        let filteredPool = unusedChips.filter(q => q !== text)

        // If we ran out of chips, replenish from the fresh batch of all questions (except the one just asked)
        if (filteredPool.length === 0) {
            filteredPool = ALL_QUESTIONS.filter(q => q !== text)
        }

        // Generate the NEXT set of chips while loading
        regenerateChips(filteredPool)

        try {
            const isLocalhost = window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1';
            let res;

            const reqBody = {
                model: "openai/gpt-oss-20b",
                messages: [
                    { role: "system", content: getSystemPrompt() },
                    ...newMessages
                ],
                temperature: 0.6,
                max_tokens: 300
            };

            if (isLocalhost) {
                // Local dev: fetch Groq directly since Vite doesn't run Vercel /api/chat natively
                const apiKey = import.meta.env.VITE_GROQ_API_KEY;
                if (!apiKey) throw new Error("Missing VITE_GROQ_API_KEY in local environment.");

                res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": `Bearer ${apiKey}`
                    },
                    body: JSON.stringify(reqBody)
                });
            } else {
                // Production: Forward the request to our secure Vercel Serverless Function Proxy
                res = await fetch("/api/chat", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(reqBody)
                });
            }

            if (!res.ok) throw new Error("API call failed")

            const data = await res.json()
            setMessages([...newMessages, { role: 'assistant', content: data.choices[0].message.content }])
        } catch (err) {
            console.error(err)
            setMessages([...newMessages, { role: 'assistant', content: "Server Error: I'm currently experiencing high traffic or connectivity issues. Please reach out to Rohit directly via the Contact page if you need immediate assistance!" }])
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    ref={widgetRef}
                    initial={{ opacity: 0, y: 15, scale: 0.95, originX: 0.9, originY: 1 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 15, scale: 0.95, pointerEvents: 'none' }}
                    transition={{ duration: 0.15, ease: "easeOut" }}
                    className="absolute bottom-0 right-0 w-[288px] md:w-[342px] h-[580px] rounded-[1.5rem] bg-background-elevated/95 backdrop-blur-3xl text-content-primary shadow-[0_15px_60px_-10px_rgba(227,218,201,0.25)] flex flex-col justify-between overflow-hidden pointer-events-auto border border-background-border"
                >
                    {/* Ambient Brain Glow Background */}
                    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none rounded-[1.5rem]">
                        <motion.div
                            animate={{
                                scale: [1, 1.2, 1],
                                opacity: [0.15, 0.35, 0.15],
                                x: [0, 30, 0],
                                y: [0, -20, 0],
                            }}
                            transition={{
                                duration: 8,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                            className="absolute -top-[10%] -left-[10%] w-[200px] h-[200px] bg-accent-primary rounded-full blur-[64px]"
                        />
                        <motion.div
                            animate={{
                                scale: [1, 1.3, 1],
                                opacity: [0.1, 0.25, 0.1],
                                x: [0, -30, 0],
                                y: [0, 40, 0],
                            }}
                            transition={{
                                duration: 10,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 1,
                            }}
                            className="absolute top-[30%] -right-[20%] w-[250px] h-[250px] bg-[#3b82f6] rounded-full blur-[70px] opacity-50 dark:opacity-100"
                        />
                    </div>

                    {/* Header */}
                    <div className="relative z-10 flex items-center justify-between px-5 pt-5 pb-3 border-b border-background-border flex-shrink-0">
                        <h3 className="font-serif font-bold text-lg tracking-wide uppercase text-accent-primary">Rohit ✦</h3>
                        <button
                            onClick={onClose}
                            className="text-content-secondary hover:text-content-primary transition-colors"
                            aria-label="Close chat"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>
                    </div>

                    {/* Body (Scrollable Chat Container) */}
                    <div ref={scrollRef} data-lenis-prevent="true" className="relative z-10 flex-1 px-5 pt-6 pb-2 overflow-y-auto flex flex-col gap-5 scroll-smooth custom-scrollbar">

                        {messages.length === 0 ? (
                            <div className="flex flex-col items-center justify-center h-full mb-10 fade-in mt-14">
                                <p className="text-[17px] leading-[1.6] text-content-primary text-center font-serif max-w-[270px] mx-auto mb-8">
                                    Hey, I’m Rohit’s digital design assistant. I know his projects, process, skills, and design decisions. Ask away.
                                </p>

                                <div className="flex flex-wrap justify-center gap-2.5 max-w-[280px]">
                                    {displayChips.map((text, i) => (
                                        <button
                                            key={i}
                                            onClick={() => handleSend(text)}
                                            className="px-5 py-2.5 rounded-full border border-background-border bg-background-surface text-[13px] font-medium text-content-primary hover:bg-background-elevated transition-colors text-center shadow-sm"
                                        >
                                            {text}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ) : (
                            <>
                                {/* Render actual conversation */}
                                {messages.map((msg, i) => (
                                    <div key={i} className={`flex flex-col max-w-[90%] ${msg.role === 'user' ? 'items-end ml-auto' : 'items-start mr-auto'}`}>
                                        <span className="text-[10px] text-content-muted font-bold tracking-widest uppercase mb-1.5 mx-1">
                                            {msg.role === 'user' ? 'You' : 'Rohit'}
                                        </span>
                                        <div className={`px-4 py-3 rounded-2xl border border-background-border ${msg.role === 'user' ? 'bg-background-elevated text-content-primary rounded-br-sm' : 'bg-background-surface text-content-secondary rounded-tl-sm'}`}>
                                            <p className="text-[14px] leading-[1.6] whitespace-pre-wrap">{renderMessageContent(msg.content)}</p>
                                        </div>
                                    </div>
                                ))}

                                {/* Loading typing indicator */}
                                {isLoading && (
                                    <div className="flex flex-col items-start max-w-[90%]">
                                        <span className="text-[10px] text-content-muted font-bold tracking-widest uppercase mb-1.5 ml-1">Rohit</span>
                                        <div className="bg-background-surface border border-background-border rounded-2xl rounded-tl-sm px-5 py-4 flex gap-1.5">
                                            <div className="w-1.5 h-1.5 bg-content-muted rounded-full animate-bounce" />
                                            <div className="w-1.5 h-1.5 bg-content-muted rounded-full animate-bounce [animation-delay:0.2s]" />
                                            <div className="w-1.5 h-1.5 bg-content-muted rounded-full animate-bounce [animation-delay:0.4s]" />
                                        </div>
                                    </div>
                                )}

                                {/* If conversation is active, not loading, and we STILL have chips left to show */}
                                {!isLoading && displayChips.length > 0 && (
                                    <div className="flex flex-wrap justify-end gap-2 mt-2 pb-4 fade-in">
                                        {displayChips.map((text, i) => (
                                            <button
                                                key={i}
                                                onClick={() => handleSend(text)}
                                                className="px-3 py-1.5 rounded-full border border-background-border bg-background-surface text-[11px] font-medium text-content-secondary hover:border-accent-primary/50 hover:bg-accent-primary/10 hover:text-content-primary transition-colors"
                                            >
                                                {text}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </>
                        )}
                    </div>

                    {/* Footer Input */}
                    <div className="relative z-10 p-4 border-t border-background-border bg-background-default/50 flex-shrink-0">
                        <form onSubmit={(e) => { e.preventDefault(); handleSend(inputValue); }} className="relative">
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="Ask about Rohit"
                                className="w-full bg-background-surface border border-background-border text-content-primary placeholder-content-muted text-[14px] px-5 py-4 rounded-full outline-none focus:ring-2 focus:ring-accent-primary/50 transition-all shadow-inner"
                            />
                            <button
                                type="submit"
                                disabled={!inputValue.trim() || isLoading}
                                className="absolute right-[6px] top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-background-elevated hover:bg-accent-primary hover:text-background-default disabled:bg-background-surface disabled:text-content-muted text-content-primary rounded-full transition-all border border-background-border"
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </button>
                        </form>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
