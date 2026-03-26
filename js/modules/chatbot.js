/* ===== PERSONAL CHATBOT ===== */

(function () {
    const toggleButton = document.getElementById('chatbotToggle');
    const panel = document.getElementById('chatbotPanel');
    const closeButton = document.getElementById('chatbotClose');
    const messages = document.getElementById('chatbotMessages');
    const form = document.getElementById('chatbotForm');
    const input = document.getElementById('chatbotInput');

    if (!toggleButton || !panel || !closeButton || !messages || !form || !input) {
        return;
    }

    const quickActionButtons = panel.querySelectorAll('.chatbot-quick-actions button');

    const botReplies = [
        {
            test: /who\s+is\s+(sasi|sasibhushan)|about\s+(sasi|sasibhushan)|about\s+me|about\s+yourself|tell\s+me\s+about\s+(sasi|sasibhushan|you)|introduce\s+(sasi|yourself)|profile\s+summary/i,
            text: 'Sasibhushan Reddy is a Computer Science and Engineering student at Lovely Professional University. He works with Java, Python, JavaScript, React.js, Node.js, MySQL, and AI/ML concepts to build practical and efficient solutions.<br><a href="#home">Go to Home</a> | <a href="#contact">Go to Contact</a>'
        },
        {
            test: /opportunit|open\s+to\s+work|hire|job|role|position|available/i,
            text: 'Sasi is actively open to internships and full-time opportunities in software development and AI-enabled solution building. He is open to collaboration and practical project-driven roles.<br><a href="#contact">Go to Contact</a> | <a href="#experience">Go to Experience</a>'
        },
        {
            test: /skills|tech|stack|technology|tools|competenc/i,
            text: 'Skills summary:<br>1) Languages: Java, C, C++, Python, JavaScript.<br>2) Frameworks: React.js, Node.js, PyTorch.<br>3) Database: MySQL.<br>4) Core strengths: Data Structures and Algorithms, OOP, AI/ML concepts, modular problem solving.<br>5) Soft skills: Analytical thinking, creativity, teamwork, adaptability.<br><a href="#skills">Go to Skills</a>'
        },
        {
            test: /project|projects|case\s*study|work|portfolio|built|builds/i,
            text: 'Featured work:<br>1) Smart Resource Conservation in Home Appliance: AI-oriented monitoring and prediction to reduce water and energy wastage.<br>2) Travelling Salesman Problem Visualizer: Implemented Brute Force, Greedy, and Dynamic Programming (Held-Karp) comparisons.<br>3) Foundations and Data Structures Portfolio Track: Hands-on C, C++, Java, and core data structures practice.<br>Links are available in the Projects section.<br><a href="#projects">Go to Projects</a> | <a href="#case-study">Go to Case Study</a>'
        },
        {
            test: /experience|training|internship\s+experience|foundation|data\s*structure/i,
            text: 'Experience and training:<br>1) Foundations and Data Structure training in C, C++, and Java (July 2025), covering programming fundamentals, memory concepts, OOP, and key structures including arrays, linked lists, stacks, queues, trees, graphs, and hashing.<br>2) Artificial Intelligence Internship Work (Interns Elite) with practical AI workflow exposure, implementation-oriented tasks, and real-world problem-solving focus.<br><a href="#experience">Go to Experience</a>'
        },
        {
            test: /achievement|highlights?|accomplish/i,
            text: 'Highlights:<br>1) Completed structured foundational training in C, C++, Java, and data structures.<br>2) Built intelligent and algorithmic projects focused on optimization and practical outcomes.<br>3) Volunteered in welfare activities and continuously upskilled through AI and web development webinars.<br><a href="#achievements">Go to Highlights</a>'
        },
        {
            test: /certification|certificate|certificates?/i,
            text: 'Certifications include:<br>1) Master Generative AI & Generative AI Tools (Infosys).<br>2) Basic Python towards ML/AI (CSE PATHSHALA).<br>3) AI Internship Certificate (Interns Elite).<br>4) Foundations and Data Structures track certificate.<br>Certificate links are listed in the Certifications section.<br><a href="#certifications">Go to Certifications</a>'
        },
        {
            test: /education|college|university|study|academic/i,
            text: 'Education summary:<br>1) B.Tech in Computer Science and Engineering, Lovely Professional University, CGPA: 6.75.<br>2) Intermediate, Narayana Junior College, 91%.<br>3) Matriculation, Zilla Parishad High School, 99.1%.<br><a href="#education">Go to Education</a>'
        },
        {
            test: /learning\s+now|currently\s+learning|learning/i,
            text: 'Currently learning: advanced algorithmic optimization, AI-driven automation patterns, and practical engineering approaches for production-ready solutions.<br><a href="#learning-now">Go to Learning Now</a>'
        },
        {
            test: /resume|cv|download/i,
            text: 'You can download the latest resume here: <a href="assets/documents/SasiUpdatedCV 3.pdf" target="_blank" rel="noopener noreferrer">Download CV</a>.'
        },
        {
            test: /contact|email|phone|reach|connect|linkedin|github/i,
            text: 'Contact details:<br>Email: <a href="mailto:sasibhushanreddy098@gmail.com">sasibhushanreddy098@gmail.com</a><br>Phone: <a href="tel:+917013445218">+91 70134 45218</a><br>LinkedIn: <a href="https://www.linkedin.com/in/sasi-bhushan/" target="_blank" rel="noopener noreferrer">sasi-bhushan</a><br>GitHub: <a href="https://github.com/sasibhushanreddy" target="_blank" rel="noopener noreferrer">sasibhushanreddy</a><br><a href="#contact">Go to Contact</a>'
        },
        {
            test: /location|based|where/i,
            text: 'Sasi is based in India and open to practical project collaborations and career opportunities.'
        },
        {
            test: /hello|hi|hey/i,
            text: 'Hi! I am Sasi Assistant. Ask me about projects, skills, opportunities, experience, certifications, education, resume, or contact details.'
        }
    ];

    const fallbackReply = 'I can help with detailed summaries from every section. Try asking: "Who is Sasi?", "Explain projects", "What opportunities is he looking for?", "Tell me about skills", "Show education", or "How can I contact him?"<br>Quick links: <a href="#projects">Projects</a> | <a href="#skills">Skills</a> | <a href="#experience">Experience</a> | <a href="#contact">Contact</a>';

    function escapeHtml(text) {
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function scrollToBottom() {
        messages.scrollTop = messages.scrollHeight;
    }

    function createMessage(content, sender, allowHtml) {
        const bubble = document.createElement('div');
        bubble.className = `chatbot-message ${sender}`;

        if (allowHtml) {
            bubble.innerHTML = content;
        } else {
            bubble.textContent = content;
        }

        messages.appendChild(bubble);
        scrollToBottom();
    }

    function getReply(userText) {
        const normalized = userText.trim();
        for (let i = 0; i < botReplies.length; i += 1) {
            if (botReplies[i].test.test(normalized)) {
                return botReplies[i].text;
            }
        }
        return fallbackReply;
    }

    function handleUserMessage(rawText) {
        const trimmed = rawText.trim();
        if (!trimmed) {
            return;
        }

        createMessage(escapeHtml(trimmed), 'user', false);

        window.setTimeout(() => {
            createMessage(getReply(trimmed), 'bot', true);
        }, 260);
    }

    function openChat() {
        panel.classList.add('open');
        panel.setAttribute('aria-hidden', 'false');
        toggleButton.setAttribute('aria-expanded', 'true');
        input.focus();
    }

    function closeChat() {
        panel.classList.remove('open');
        panel.setAttribute('aria-hidden', 'true');
        toggleButton.setAttribute('aria-expanded', 'false');
        toggleButton.focus();
    }

    toggleButton.addEventListener('click', () => {
        if (panel.classList.contains('open')) {
            closeChat();
        } else {
            openChat();
        }
    });

    closeButton.addEventListener('click', closeChat);

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        handleUserMessage(input.value);
        input.value = '';
    });

    quickActionButtons.forEach((button) => {
        button.addEventListener('click', () => {
            const question = button.getAttribute('data-question') || '';
            handleUserMessage(question);
        });
    });

    messages.addEventListener('click', (event) => {
        const target = event.target;
        if (!(target instanceof HTMLAnchorElement)) {
            return;
        }

        const href = target.getAttribute('href') || '';
        if (!href.startsWith('#')) {
            return;
        }

        const section = document.querySelector(href);
        if (!section) {
            return;
        }

        event.preventDefault();
        closeChat();
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && panel.classList.contains('open')) {
            closeChat();
        }
    });

    createMessage('Hi, I am your portfolio assistant. Ask me anything about Sasi\'s profile.', 'bot', false);
})();
