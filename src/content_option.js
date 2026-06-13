import profilePhoto from "./assets/images/profile.jpg";
import nexusLogo from "./assets/images/nexus-logo.png";
import aiTherapistLogo from "./assets/images/ai-therapist-logo.jfif";

const logotext = "SR";
const meta = {
    title: "Shantanu Ramavat",
    description: "I'm Shantanu Ramavat, an Applied Machine Learning student and AI/ML Engineer specializing in LLMs, multi-agent systems, and computer vision.",
};

const introdata = {
    title: "Shantanu Ramavat",
    animated: {
        first: "Architecting AI systems.",
        second: "Building everyday tools for not so everyday problems.",
        third: "Intregrating state-of-the-art techniques with cutting-edge solutions.",
    },
    description: "Applied ML student at the University of Maryland with hands-on experience building multi-agent pipelines, RAG systems, and real-time computer vision applications.",
    your_img_url: profilePhoto,
};

const dataabout = {
    title: "A bit about myself",
    aboutme: "I build and ship AI systems end-to-end — from model design to deployable infrastructure. M.S. in Applied Machine Learning at the University of Maryland (May 2027), B.S. Computer Science from VIT Vellore.\n\nRecent work: built Nexus Research, a production multi-agent research pipeline (FastAPI, LangGraph, Llama 3.3 70B via Groq) that orchestrates Researcher → Fact-Checker → Critic → Writer agents with a quality-gate feedback loop, RAG retrieval via Qdrant, and an independent LLM-as-judge evaluation harness — backed by PostgreSQL, Redis, and Docker Compose. Earlier, developed AI Therapist, a voice-enabled RAG mental health assistant using LangChain, Groq LLaMA-3.3, and ChromaDB, and AutoInsight AI, an LLM-powered analytics platform for SMEs on AWS.\n\nStack: Python, PyTorch, FastAPI, LangChain/LangGraph, Qdrant, Docker, AWS (Cloud Practitioner & Solutions Architect Associate certified).\n\nOpen to AI/ML Engineering, Data Engineering, and forward-deployed/applied roles for Summer 2026/2027.",
};

const worktimeline = [
    {
        jobtitle: "AI/ML Engineer Intern",
        where: "AutoInsight AI",
        date: "2024",
    },
    {
        jobtitle: "Machine Learning Intern",
        where: "United Software Technology",
        date: "2023",
    },
];

const skills = [
    { name: "Python", level: "Advanced" },
    { name: "Machine Learning", level: "Advanced" },
    { name: "LLMs & Generative AI", level: "Advanced" },
    { name: "LangChain / LangGraph", level: "Advanced" },
    { name: "Deep Learning", level: "Advanced" },
    { name: "FastAPI", level: "Intermediate" },
    { name: "PyTorch / TensorFlow", level: "Intermediate" },
    { name: "NLP", level: "Intermediate" },
    { name: "Computer Vision (OpenCV)", level: "Intermediate" },
    { name: "AWS", level: "Intermediate" },
    { name: "Docker", level: "Intermediate" },
    { name: "SQL / PostgreSQL", level: "Intermediate" },
    { name: "Java", level: "Beginner" },
    { name: "C / C++", level: "Beginner" },
];

const services = [
    {
        title: "AI & LLM Engineering",
        description: "Building production-grade multi-agent systems, RAG pipelines, and LLM-powered applications using LangGraph, FastAPI, Groq, and leading open-source models.",
    },
    {
        title: "Machine Learning & Data Science",
        description: "Designing and deploying ML pipelines for classification, time-series forecasting, anomaly detection, and predictive analytics using Scikit-Learn, Keras, and PyTorch.",
    },
    {
        title: "Computer Vision",
        description: "Developing real-time vision systems for facial expression recognition, gesture detection, and landmark tracking using OpenCV, MediaPipe, and deep learning.",
    },
];

const dataportfolio = [
    {
        img: nexusLogo,
        description: "Nexus Research — Production-grade multi-agent research pipeline using FastAPI, LangGraph, and Llama 3.3 70B with RAG via Qdrant and an LLM-as-judge evaluation harness.",
        link: "#",
    },
    {
        img: aiTherapistLogo,
        description: "AI Therapist — RAG-based mental health assistant with real-time voice interaction using LangChain, Groq LLaMA-3.3-70B, ChromaDB, and a Flask backend.",
        link: "#",
    },
];

const contactConfig = {
    YOUR_EMAIL: "shantanu.ramavat0324@gmail.com",
    YOUR_FONE: "+1-240-960-9310",
    description: "Feel free to reach out for collaborations, opportunities, or just a chat about AI and machine learning!",
    // create an emailjs.com account
    // check out this tutorial https://www.emailjs.com/docs/examples/reactjs/
    YOUR_SERVICE_ID: "service_e7lnaql",
    YOUR_TEMPLATE_ID: "template_2dzsz8i",
    YOUR_USER_ID: "QNLWvD7suNH_rAjMk",
};

const socialprofils = {
    github: "https://github.com/ShantanuRamavat",
    linkedin: "https://www.linkedin.com/in/shantanu-ramavat-8297aa221/",
};

export {
    meta,
    dataabout,
    dataportfolio,
    worktimeline,
    skills,
    services,
    introdata,
    contactConfig,
    socialprofils,
    logotext,
};
