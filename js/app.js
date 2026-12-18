(() => {
    const nav = document.getElementById('nav');
    const toggleBtn = document.querySelector('.menu-toggle');
    const main = document.getElementById('main');
    const navItems = document.querySelectorAll('.nav-item');

    // Mobile menu toggle
    if (toggleBtn) {
        toggleBtn.addEventListener('click', () => {
            const expanded = toggleBtn.getAttribute('aria-expanded') === 'true' || false;
            toggleBtn.setAttribute('aria-expanded', !expanded);
            nav.classList.toggle('open');
        });
    }

    // Simple module templates
    const modules = {
        dashboard: `<div class="module-card"><h2>Dashboard</h2><p>Welcome to the School Management System.</p></div>`,
        students: `<div class="module-card"><h2>Students</h2><p>Manage student records here.</p></div>`,
        parents: `<div class="module-card"><h2>Parents</h2><p>Parent information and contacts.</p></div>`,
        admissions: `<div class="module-card"><h2>Admissions</h2><p>New admissions workflow.</p></div>`,
        classes: `<div class="module-card"><h2>Classes & Sections</h2><p>Define classes and sections.</p></div>`,
        subjects: `<div class="module-card"><h2>Subjects</h2><p>Subject catalog.</p></div>`,
        teachers: `<div class="module-card"><h2>Teachers</h2><p>Teacher profiles and assignments.</p></div>`,
        timetable: `<div class="module-card"><h2>Timetable</h2><p>Create class timetables.</p></div>`,
        "student-attendance": `<div class="module-card"><h2>Student Attendance</h2><p>Mark daily attendance.</p></div>`,
        "staff-attendance": `<div class="module-card"><h2>Staff Attendance</h2><p>Track staff presence.</p></div>`,
        homework: `<div class="module-card"><h2>Homework</h2><p>Assign and review homework.</p></div>`,
        exams: `<div class="module-card"><h2>Exams</h2><p>Schedule exams and rooms.</p></div>`,
        results: `<div class="module-card"><h2>Marks & Results</h2><p>Publish result cards.</p></div>`,
        "fees-structures": `<div class="module-card"><h2>Fee Structures</h2><p>Define fee categories.</p></div>`,
        "fee-challans": `<div class="module-card"><h2>Fee Challans</h2><p>Generate fee challans.</p></div>`,
        "fee-payments": `<div class="module-card"><h2>Fee Payments</h2><p>Record payments.</p></div>`,
        scholarships: `<div class="module-card"><h2>Scholarships</h2><p>Manage discounts.</p></div>`,
        library: `<div class="module-card"><h2>Library Books</h2><p>Catalog library inventory.</p></div>`,
    };
})();
        transport: `<div class="module-card"><h2>Transport Routes</h2><p>Define bus routes.</p></div>`
    };

    // Load last visited module or dashboard
    const loadModule = (name) => {
        const html = modules[name] || modules.dashboard;
        main.innerHTML = html;
        main.focus();
        localStorage.setItem('lastModule', name);
        // Highlight active nav
        navItems.forEach(item => item.classList.toggle('active', item.dataset.module===name));
    };

    // Nav click handling
    navItems.forEach(btn => {
        btn.addEventListener('click', () => {
            loadModule(btn.dataset.module);
            if (nav.classList.contains('open')) {
                nav.classList.remove('open');
                toggleBtn.setAttribute('aria-expanded', false);
            }
        });
    });

    // Initial load
    const initial = localStorage.getItem('lastModule') || 'dashboard';
    loadModule(initial);
})();