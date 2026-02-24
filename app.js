require('dotenv').config();
const express = require('express');
const helmet = require('helmet'); // Sécurité des headers HTTP
const path = require('path');
const app = express();

const PORT = process.env.PORT || 3000;

// --- SÉCURITÉ ---
app.use(helmet()); // Protège contre les vulnérabilités web courantes
app.disable('x-powered-by'); // Cache que tu utilises Express

// --- CONFIGURATION ---
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({ extended: true }));


// --- DONNÉES COMPLÈTES ---
const skills = {
    security: ["Pentesting", "Burp Suite", "Kali Linux", "Cryptographie"],
    ai: ["TensorFlow", "PyTorch", "NLP", "Scikit-learn"],
    network: ["Cisco CCNA", "Routing/Switching", "VLAN", "Firewall (PfSense)", "Wireshark"],
    sysadmin: ["Linux (Debian/RedHat)", "Windows Server", "Active Directory", "Bash Scripting"],
    // 👇 NOUVELLE CATÉGORIE WEB
    webdev: [
        "Node.js / Express", 
        "HTML5 / CSS3", 
        "Bootstrap / Tailwind",
        "REST API / GraphQL",
        "MongoDB / PostgreSQL",
        "Git / CI/CD",
        "WebSockets / Socket.io"
    ]
};

const certifications = [
    { name: "CCNA Networking", issuer: "Cisco", year: "2026", level: "En cours" },
    { name: "Security+", issuer: "CompTIA", year: "2026", level: "En cours" },
    { name: "Certified Ethical Hacker (CEH)", issuer: "EC-Council", year: "2026", level: "En cours" },
    { name: "AWS Cloud Practitioner", issuer: "Amazon", year: "2026", level: "En cours" }
];

const schoolProjects = [
    {
        title: "Architecture Réseau Sécurisée",
        desc: "Conception d'un réseau d'entreprise avec segmentation VLAN et DMZ.",
        tech: ["Packet Tracer", "Cisco IOS", "ACL", "Putty"]
    },
    {
        title: "Déploiement Serveur Linux",
        desc: "Installation et configuration d'un serveur Web LAMP sécurisé.",
        tech: ["Ubuntu Server", "Apache", "MySQL", "Postgresql"]
    }
];

const ambitions = [
    "Devenir Expert en Réseaux Informatique et Securité",
    "Contribuer à des projets Open Source de cybersécurité",
    "Obtenir la certification OSCP ",
    "Obtenir la certification CCNA Networking ",
    "Obtenir la certification Security+ ",
    "Obtenir la certification Ethical Hacker (CEH)",
    "Obtenir la certification AWS Cloud Practitioner"
];

const interests = [
    "Veille Technologique (Zero-Day)",
    "Capture The Flag (CTF)",
    "Domotique & IoT",
    "Hardware Hacking"
];

const projects = [
    {
        title: "Détection d'Intrusions par IA",
        category: "AI & Securite",
        desc: "Modèle de Machine Learning analysant les logs réseau pour détecter des anomalies en temps réel.",
        tags: ["Python", "TensorFlow", "Wireshark"]
    },
    {
        title: "Audit de Sécurité API",
        category: "Cybersécurité",
        desc: "Audit complet d'une API RESTful, identification de vulnérabilités IDOR et Rate Limiting.",
        tags: ["Node.js", "Postman", "OWASP"]
    },
    {
        title: "Chatbot Sécurisé",
        category: "Intelligence Artificiel",
        desc: "Assistant virtuel avec chiffrement de bout en bout des conversations.",
        tags: ["NLP", "Crypto", "Express"]
    },
    {
        title: "🏆 SecureNet AI - Hackathon Cyber 2023",
        category: "Hackathon",
        type: "hackathon", // 👈 Type spécial
        desc: "Prototype de détection de phishing en temps réel développé en 48h. Prix du 'Meilleur Projet IA'.",
        tags: ["Nodejs", "Flask", "NLP"],
        link: "#",
        // Données spécifiques aux hackathons :
        hackathon: {
            name: "Hackathon Cyber Africa 2023",
            duration: "48h",
            teamSize: 4,
            prize: "🥇 1er Prix - Catégorie IA",
            role: "Lead Security & Backend"
        }
    },
    {
        title: "🌐 Portfolio CyberSec",
        category: "Développement Web",
        type: "professional",
        desc: "Site personnel développé avec Node.js, Express et EJS. Sécurisé avec Helmet, design responsive et optimisé pour le SEO.",
        tags: ["Node.js", "Express", "EJS", "CSS3", "Helmet"],
        link: "#",
        features: ["HTTPS", "Security Headers", "Performance 95+ Lighthouse"]
    },
    {
        title: "🛒 E-commerce Sécurisé",
        category: "Développement Web",
        type: "professional",
        desc: "Plateforme de vente en ligne avec authentification JWT, paiement Stripe et protection contre les injections SQL.",
        tags: ["React", "Node.js", "MongoDB", "Stripe", "JWT"],
        link: "#",
        features: ["Auth 2FA", "PCI-DSS Compliant", "Rate Limiting"]
    }
];

const commonData = {
    skills,
    projects,
    schoolProjects,
    certifications,
    ambitions,
    interests,
    currentYear: new Date().getFullYear()
};

// --- ROUTES ---
app.get('/', (req, res) => {
    res.render('index', { 
        title: "Accueil", 
        ...commonData
    });
});

// Route dédiée pour /projets
app.get('/projets', (req, res) => {
    res.render('index', { 
        title: "Projets",
        page: 'projects',
        ...commonData
    });
});

// Route pour simuler un login (démo)
app.post('/login', (req, res) => {
    // Ici, tu mettrais ta logique d'auth sécurisée
    res.send("Accès autorisé. Bienvenue dans la matrice.");
});

app.listen(PORT, () => {
    console.log(`[SYSTEM] Serveur sécurisé lancé sur le port ${PORT}`);
});