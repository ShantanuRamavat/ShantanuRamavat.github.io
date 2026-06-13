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
    aboutme: "I architect and ship end-to-end AI systems — from data pipelines and model training to multi-agent orchestration and production deployment. M.S. Applied Machine Learning, University of Maryland (May 2027). AWS Certified Solutions Architect & Cloud Practitioner.\n\nRecent work: Built Nexus Research, a production multi-agent pipeline (FastAPI, LangGraph, Llama 3.3 70B) orchestrating Researcher → Fact-Checker → Critic → Writer agents with a quality-gate feedback loop, RAG retrieval via Qdrant, and an independent LLM-as-judge evaluation harness. Previously shipped AI Therapist (voice-enabled RAG mental health assistant) and AutoInsight AI (LLM-powered analytics for SMEs on AWS).\n\nI work across the full stack — scalable data pipelines, ML model deployment, LLM integration, and cloud infrastructure — and am actively targeting roles where engineering depth meets customer impact.\n\nOpen to AI/ML Engineering, Data Engineering, and forward-deployed roles — Full-time 2027.",
};

const worktimeline = [
    {
        jobtitle: "M.S. Applied Machine Learning",
        where: "University of Maryland, College Park",
        date: "2025 - 2027",
    },
    {
        jobtitle: "B.S. Computer Science",
        where: "Vellore Institute of Technology",
        date: "2021 - 2025",
    },
    {
        jobtitle: "Machine Learning Intern",
        where: "United Software Technology",
        date: "2023",
    },
];

const skills = [
  // AI & LLM Engineering
  { name: "LLMs & Generative AI", level: "Advanced", category: "AI Engineering" },
  { name: "LangChain / LangGraph", level: "Advanced", category: "AI Engineering" },
  { name: "RAG Architectures", level: "Advanced", category: "AI Engineering" },
  { name: "Multi-Agent Systems", level: "Advanced", category: "AI Engineering" },
  { name: "Prompt Engineering", level: "Advanced", category: "AI Engineering" },
  { name: "Vector Databases (Qdrant / ChromaDB / Pinecone)", level: "Advanced", category: "AI Engineering" },
  { name: "Embeddings & Semantic Search", level: "Advanced", category: "AI Engineering" },
  { name: "OpenAI / Anthropic / Groq APIs", level: "Advanced", category: "AI Engineering" },
  { name: "Multimodal AI (Vision, Audio, Speech)", level: "Intermediate", category: "AI Engineering" },
  { name: "AI Evaluation & LLM-as-Judge", level: "Intermediate", category: "AI Engineering" },

  // ML Engineering
  { name: "Python", level: "Advanced", category: "ML Engineering" },
  { name: "Machine Learning", level: "Advanced", category: "ML Engineering" },
  { name: "Deep Learning", level: "Advanced", category: "ML Engineering" },
  { name: "PyTorch / TensorFlow", level: "Advanced", category: "ML Engineering" },
  { name: "NLP", level: "Advanced", category: "ML Engineering" },
  { name: "Feature Engineering", level: "Advanced", category: "ML Engineering" },
  { name: "Model Evaluation & Optimization", level: "Advanced", category: "ML Engineering" },
  { name: "Computer Vision (OpenCV)", level: "Intermediate", category: "ML Engineering" },
  { name: "Scikit-Learn", level: "Intermediate", category: "ML Engineering" },
  { name: "Reinforcement Learning", level: "Intermediate", category: "ML Engineering" },

  // Data Engineering
  { name: "SQL / PostgreSQL", level: "Advanced", category: "Data Engineering" },
  { name: "ETL Pipeline Design", level: "Advanced", category: "Data Engineering" },
  { name: "Apache Kafka", level: "Intermediate", category: "Data Engineering" },
  { name: "Apache Spark", level: "Intermediate", category: "Data Engineering" },
  { name: "Apache Airflow", level: "Intermediate", category: "Data Engineering" },
  { name: "dbt", level: "Intermediate", category: "Data Engineering" },
  { name: "Data Warehousing (Snowflake / Redshift / BigQuery)", level: "Intermediate", category: "Data Engineering" },
  { name: "Streaming vs Batch Pipelines", level: "Intermediate", category: "Data Engineering" },
  { name: "Redis", level: "Intermediate", category: "Data Engineering" },

  // Infrastructure & DevOps
  { name: "FastAPI", level: "Advanced", category: "Infrastructure" },
  { name: "Docker", level: "Advanced", category: "Infrastructure" },
  { name: "AWS", level: "Advanced", category: "Infrastructure" },
  { name: "Kubernetes", level: "Intermediate", category: "Infrastructure" },
  { name: "CI/CD (GitHub Actions)", level: "Intermediate", category: "Infrastructure" },
  { name: "Terraform / IaC", level: "Intermediate", category: "Infrastructure" },
  { name: "Prometheus / Datadog (Monitoring)", level: "Intermediate", category: "Infrastructure" },
];

const services = [
    {
        title: "AI & LLM Engineering",
        description: "Designing and deploying end-to-end AI systems — from fine-tuned open-source models and multimodal pipelines to production RAG architectures, multi-agent orchestration, and vector search  — built to run in production, not just demos.",
    },
    {
        title: "ML Engineering", 
        description: "Taking models from experiment to production — training, evaluation, optimization, and scalable deployment of machine learning systems.",
    },
    {
        title: "Data Engineering",
        description: "Designing scalable data infrastructure — building batch and streaming pipelines, cloud data warehouses, and orchestration systems that turn raw data into reliable, queryable assets.",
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
        link: "https://github.com/ShantanuRamavat/Mental-Health-Chatbot-with-Speech-Synthesis---RAG-Based",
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
