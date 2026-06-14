document.addEventListener('DOMContentLoaded', () => {
    // Inject Portfolio Data First
    if (typeof portfolioData !== 'undefined') {
        injectData();
    }

    // 1. Setup Navbar Scroll Effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(11, 12, 16, 0.8)';
            navbar.style.backdropFilter = 'blur(16px)';
            navbar.style.borderBottom = '1px solid rgba(255, 255, 255, 0.1)';
            navbar.style.padding = '0.75rem 0';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.03)';
            navbar.style.backdropFilter = 'blur(12px)';
            navbar.style.borderBottom = '1px solid transparent';
            navbar.style.padding = '1rem 0';
        }
    });

    // 2. Smooth Scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // 3. Mouse move effect for blobs
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        document.querySelectorAll('.blob').forEach((blob, index) => {
            const speed = (index + 1) * 20;
            blob.style.transform = `translate(${(x - 0.5) * speed}px, ${(y - 0.5) * speed}px)`;
        });
    });

    // 4. Setup Intersection Observer after data injection
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
});

function injectData() {
    // Doc Meta
    document.getElementById('doc-title').textContent = `${portfolioData.personal.name} | ${portfolioData.personal.title}`;
    
    // Navbar
    document.getElementById('nav-email-btn').href = `mailto:${portfolioData.links.email}`;
    
    // Hero Title
    const titleParts = portfolioData.personal.heroTitle;
    document.getElementById('hero-title').innerHTML = `${titleParts[0]} <span class="gradient-text">${titleParts[1]}</span>${titleParts[2]}`;
    document.getElementById('hero-desc').innerHTML = portfolioData.personal.description;

    // Calculate dynamic years of experience
    const startDate = new Date(portfolioData.personal.careerStartDate);
    let diffYears = new Date().getFullYear() - startDate.getFullYear();
    const m = new Date().getMonth() - startDate.getMonth();
    if (m < 0 || (m === 0 && new Date().getDate() < startDate.getDate())) diffYears--;
    
    // Hero CTA
    let ctaHtml = `<a href="#projects" class="btn btn-primary">Explore Projects</a>\n`;
    if(portfolioData.links.cv) ctaHtml += `<a href="${portfolioData.links.cv}" target="_blank" class="btn btn-primary">Download CV</a>\n`;
    if(portfolioData.links.linkedin) ctaHtml += `<a href="${portfolioData.links.linkedin}" target="_blank" class="btn btn-secondary">LinkedIn</a>\n`;
    if(portfolioData.links.github) ctaHtml += `<a href="${portfolioData.links.github}" target="_blank" class="btn btn-secondary">GitHub</a>\n`;
    if(portfolioData.links.naukri) ctaHtml += `<a href="${portfolioData.links.naukri}" target="_blank" class="btn btn-secondary">Naukri</a>\n`;
    document.getElementById('hero-cta').innerHTML = ctaHtml;

    // Hero Stats
    let statsHtml = '';
    portfolioData.personal.stats.forEach(s => {
        let val = s.id === 'years-exp-stat' ? diffYears + '+' : s.number;
        statsHtml += `
            <div class="stat-item">
                <h3 class="stat-num" ${s.id ? `id="${s.id}"` : ''}>${val}</h3>
                <p class="stat-label">${s.label}</p>
            </div>
            <div class="stat-divider"></div>
        `;
    });
    // Remove last divider
    statsHtml = statsHtml.replace(/<div class="stat-divider"><\/div>\s*$/, '');
    document.getElementById('hero-stats').innerHTML = statsHtml;
    
    // Inject calculated years into description if placeholder exists
    const expDesc = document.getElementById('years-exp-desc');
    if(expDesc) expDesc.textContent = diffYears;

    // Experience
    let expHtml = '';
    portfolioData.experience.forEach(exp => {
        let tasksHtml = exp.responsibilities.map(r => `<li>${r}</li>`).join('');
        expHtml += `
            <div class="timeline-item glass reveal">
                <div class="timeline-header">
                    <div>
                        <h3 class="role">${exp.role}</h3>
                        <h4 class="company">${exp.company}</h4>
                    </div>
                    <div class="duration">${exp.duration}</div>
                </div>
                <ul class="timeline-details">${tasksHtml}</ul>
            </div>
        `;
    });
    document.getElementById('experience-container').innerHTML = expHtml;

    // Skills
    let skillsHtml = '';
    portfolioData.skills.forEach(skill => {
        let tagsHtml = skill.tags.map(t => `<span class="tag">${t}</span>`).join('');
        skillsHtml += `
            <div class="skill-category glass reveal">
                <h3 class="skill-cat-title">${skill.category}</h3>
                <div class="skill-tags">${tagsHtml}</div>
            </div>
        `;
    });
    document.getElementById('skills-container').innerHTML = skillsHtml;

    // Projects
    let projHtml = '';
    portfolioData.projects.forEach(proj => {
        let techHtml = proj.techStack.map(t => `<span>${t}</span>`).join('');
        let linksHtml = proj.links.map(l => `<a href="${l.url}" target="_blank" class="btn btn-outline" style="padding: 0.25rem 0.75rem; font-size: 0.8rem;">${l.label}</a>`).join('\n');
        
        projHtml += `
            <div class="project-card glass reveal">
                <div class="project-content">
                    <span class="project-category">${proj.category}</span>
                    <h3 class="project-title">${proj.title}</h3>
                    <p class="project-desc">${proj.description}</p>
                    <div class="project-tech">${techHtml}</div>
                    <div style="margin-top: 1rem;">${linksHtml}</div>
                </div>
            </div>
        `;
    });
    document.getElementById('projects-container').innerHTML = projHtml;

    // Footer
    const fi = portfolioData.personal.footer;
    document.getElementById('footer-info').innerHTML = `
        <h2>${portfolioData.personal.name}</h2>
        <p>${fi.education}</p>
        <p>${fi.phone} | ${fi.email}</p>
        <p>${fi.location}</p>
    `;
    
    document.getElementById('footer-links').innerHTML = `
        ${portfolioData.links.linkedin ? `<a href="${portfolioData.links.linkedin}" target="_blank" class="social-link">LinkedIn</a>` : ''}
        ${portfolioData.links.github ? `<a href="${portfolioData.links.github}" target="_blank" class="social-link">GitHub</a>` : ''}
        ${portfolioData.links.naukri ? `<a href="${portfolioData.links.naukri}" target="_blank" class="social-link">Naukri</a>` : ''}
        <a href="mailto:${portfolioData.links.email}" class="social-link">Email</a>
    `;
    
    document.getElementById('footer-copyright').innerHTML = `&copy; 2026 ${portfolioData.personal.name}. All rights reserved and secured by <a href="https://sethji-solutions.vercel.app/" target="_blank" style="color: inherit; text-decoration: underline;">Sethji Solutions Private Limited</a>`;
}
