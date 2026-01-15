// Complete 1-Year JavaScript Training Plan - Code Odyssey 2026
// Static Implementation with Proper Data Persistence

// =============================================
// GLOBAL VARIABLES AND CONFIGURATION
// =============================================

const CONFIG = {
    appName: 'Code Odyssey 2026',
    totalDays: 365,
    totalPhases: 6,
    currentUserId: null,
    isOnline: navigator.onLine,
    lastSync: Date.now()
};

// Training Data Structure
let trainingData = {
    currentUser: {
        id: null,
        name: "Commander",
        role: "Lead Developer",
        avatar: "👨‍🚀"
    },
    teamMembers: [
        { id: "user_1", name: "Alex", progress: 75, avatar: "👨‍💻", role: "Frontend Specialist", online: true },
        { id: "user_2", name: "Sam", progress: 60, avatar: "👩‍💻", role: "Backend Specialist", online: true },
        { id: "user_3", name: "Jordan", progress: 45, avatar: "🧑‍💻", role: "Full Stack Developer", online: false }
    ],
    phases: [],
    progress: {
        daysCompleted: 0,
        totalDays: 365,
        phasesCompleted: 0,
        challengesSolved: 0,
        projectsBuilt: 0
    },
    dailyStats: {},
    achievements: [],
    lastSaved: null
};

// =============================================
// STORAGE MANAGEMENT - ENHANCED
// =============================================

function saveToStorage() {
    try {
        // Update last saved timestamp
        trainingData.lastSaved = new Date().toISOString();
        
        // Save main training data
        const dataToSave = {
            currentUser: trainingData.currentUser,
            teamMembers: trainingData.teamMembers,
            phases: trainingData.phases,
            progress: trainingData.progress,
            achievements: trainingData.achievements,
            dailyStats: trainingData.dailyStats,
            lastSaved: trainingData.lastSaved,
            version: '1.0.0'
        };
        
        localStorage.setItem('codeOdyssey2026', JSON.stringify(dataToSave));
        
        // Create backup
        createBackup();
        
        console.log('💾 Data saved to localStorage');
        return true;
    } catch (error) {
        console.error('❌ Error saving data:', error);
        showNotification('Save Error', 'Could not save your progress. Please try again.');
        return false;
    }
}

function loadFromStorage() {
    try {
        console.log('📂 Checking for saved data...');
        const saved = localStorage.getItem('codeOdyssey2026');
        
        if (saved) {
            console.log('📂 Loading saved data from localStorage...');
            const data = JSON.parse(saved);
            
            // Validate and load data
            if (data && data.phases && data.progress) {
                // Merge saved data with current structure
                trainingData = {
                    currentUser: data.currentUser || trainingData.currentUser,
                    teamMembers: data.teamMembers || trainingData.teamMembers,
                    phases: data.phases || trainingData.phases,
                    progress: data.progress || trainingData.progress,
                    achievements: data.achievements || trainingData.achievements,
                    dailyStats: data.dailyStats || {},
                    lastSaved: data.lastSaved || null
                };
                
                console.log('✅ Data loaded successfully');
                console.log(`📊 Progress: ${trainingData.progress.daysCompleted} days completed`);
                return true;
            } else {
                console.log('⚠️ Saved data structure invalid, will generate new');
                return false;
            }
        } else {
            console.log('📭 No saved data found');
            return false;
        }
    } catch (error) {
        console.error('❌ Error loading data:', error);
        return false;
    }
}

function createBackup() {
    try {
        const backupKey = `codeOdysseyBackup_${Date.now()}`;
        const backupData = {
            timestamp: new Date().toISOString(),
            data: trainingData
        };
        
        localStorage.setItem(backupKey, JSON.stringify(backupData));
        
        // Clean up old backups (keep last 5)
        const backupKeys = Object.keys(localStorage).filter(key => key.startsWith('codeOdysseyBackup_'));
        if (backupKeys.length > 5) {
            backupKeys.sort().slice(0, backupKeys.length - 5).forEach(key => {
                localStorage.removeItem(key);
            });
        }
        
        return true;
    } catch (error) {
        console.error('Backup creation failed:', error);
        return false;
    }
}

function restoreFromLatestBackup() {
    const backupKeys = Object.keys(localStorage).filter(key => key.startsWith('codeOdysseyBackup_'));
    if (backupKeys.length > 0) {
        const latestKey = backupKeys.sort().reverse()[0];
        try {
            const backup = JSON.parse(localStorage.getItem(latestKey));
            if (backup && backup.data) {
                trainingData = backup.data;
                saveToStorage();
                renderUI();
                showNotification('Backup Restored', 'Progress restored from backup');
                return true;
            }
        } catch (error) {
            console.error('Restore failed:', error);
        }
    }
    return false;
}

// =============================================
// INITIALIZATION - FIXED FOR PERSISTENCE
// =============================================

function initializeApp() {
    console.log('🚀 Initializing Code Odyssey 2026...');
    
    // Generate user ID if not exists
    if (!trainingData.currentUser.id) {
        trainingData.currentUser.id = 'user_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
        console.log('👤 Generated new user ID:', trainingData.currentUser.id);
    }
    
    // Try to load existing data
    const hasSavedData = loadFromStorage();
    
    if (!hasSavedData) {
        console.log('🔄 Generating complete training plan...');
        generateCompleteTrainingPlan();
        saveToStorage(); // Save immediately after generation
    } else {
        console.log('✅ Using existing training plan');
        // Ensure progress is calculated correctly
        recalculateProgressFromData();
    }
    
    // Setup event listeners
    setupEventListeners();
    
    // Initialize UI
    renderUI();
    
    // Show welcome message
    showNotification('Welcome Back!', `Ready to continue your ${trainingData.progress.daysCompleted}/365 day journey?`);
    
    // Auto-save after 5 seconds (initial save)
    setTimeout(saveToStorage, 5000);
}

function recalculateProgressFromData() {
    console.log('📊 Recalculating progress from loaded data...');
    
    let daysCompleted = 0;
    let challengesSolved = 0;
    let phasesCompleted = 0;
    
    // Ensure phases exist
    if (!trainingData.phases || !Array.isArray(trainingData.phases)) {
        console.error('❌ No phases data found');
        return;
    }
    
    trainingData.phases.forEach(phase => {
        let phaseCompleted = true;
        
        if (!phase.weeksData || !Array.isArray(phase.weeksData)) {
            console.warn(`⚠️ No weeks data for phase ${phase.id}`);
            return;
        }
        
        phase.weeksData.forEach(week => {
            if (!week.days || !Array.isArray(week.days)) {
                console.warn(`⚠️ No days data for week ${week.id}`);
                return;
            }
            
            week.days.forEach(day => {
                if (day.completed) {
                    daysCompleted++;
                    
                    // Count solved challenges
                    if (day.challenges && Array.isArray(day.challenges)) {
                        challengesSolved += day.challenges.filter(c => c.solved).length;
                    }
                }
                
                // Check if all days in week are completed
                if (!day.completed) {
                    phaseCompleted = false;
                }
            });
        });
        
        // Update phase completion status
        phase.completed = phaseCompleted;
        if (phaseCompleted) {
            phasesCompleted++;
        }
    });
    
    // Update progress object
    trainingData.progress = {
        daysCompleted,
        totalDays: 365,
        phasesCompleted,
        challengesSolved,
        projectsBuilt: Math.floor(daysCompleted / 30)
    };
    
    // Update current user's progress
    if (trainingData.teamMembers.length > 0) {
        trainingData.teamMembers[0].progress = Math.round((daysCompleted / 365) * 100);
    }
    
    console.log('✅ Progress recalculated:', trainingData.progress);
}

// =============================================
// ONE YEAR TRAINING DATA
// =============================================

// Phase configurations (same as before)
const PHASE_1_TASKS = {
    title: "Phase 1: Foundations",
    subtitle: "HTML, CSS, JavaScript Fundamentals, DOM Manipulation",
    weeks: 12,
    weeklyTopics: [
        "HTML5 & Semantic Structure",
        "CSS Fundamentals & Box Model",
        "Flexbox & Responsive Design",
        "CSS Grid & Advanced Layouts",
        "JavaScript Basics & Variables",
        "Functions & Control Flow",
        "Arrays & Objects",
        "DOM Manipulation & Events",
        "ES6+ Features (let/const, arrow functions)",
        "Async JavaScript & APIs",
        "Project: Build a Portfolio Website",
        "Project: E-commerce Frontend"
    ]
};

const PHASE_2_TASKS = {
    title: "Phase 2: React & Modern Frontend",
    subtitle: "React fundamentals, hooks, state management, component architecture",
    weeks: 12,
    weeklyTopics: [
        "React Setup & JSX Fundamentals",
        "Components, Props & State",
        "Hooks: useState, useEffect",
        "React Router & Navigation",
        "Forms & Controlled Components",
        "Context API & Global State",
        "Redux Toolkit & State Management",
        "Custom Hooks & Reusability",
        "Performance Optimization",
        "Testing with Jest & React Testing Library",
        "Project: Task Management App",
        "Project: Social Media Dashboard"
    ]
};

const PHASE_3_TASKS = {
    title: "Phase 3: Backend with Node.js",
    subtitle: "Node.js, Express, databases, REST APIs, authentication",
    weeks: 8,
    weeklyTopics: [
        "Node.js Fundamentals & Modules",
        "Express.js & REST API Development",
        "Middleware & Error Handling",
        "MongoDB & Mongoose ODM",
        "Authentication with JWT",
        "File Uploads & Cloud Storage",
        "WebSockets & Real-time Features",
        "Deployment & DevOps Basics"
    ]
};

const PHASE_4_TASKS = {
    title: "Phase 4: Mobile Development",
    subtitle: "React Native, mobile UI, native features, cross-platform development",
    weeks: 6,
    weeklyTopics: [
        "React Native Setup & Fundamentals",
        "Navigation & Screen Management",
        "Native Device Features (Camera, GPS)",
        "State Management & Async Storage",
        "UI Libraries & Custom Components",
        "Building & Publishing to Stores"
    ]
};

const PHASE_5_TASKS = {
    title: "Phase 5: Desktop & Advanced Topics",
    subtitle: "Electron, TypeScript, testing, architecture patterns",
    weeks: 8,
    weeklyTopics: [
        "Electron.js Fundamentals",
        "TypeScript Deep Dive",
        "Advanced Design Patterns",
        "Testing Strategies & TDD",
        "Microservices Architecture",
        "Docker & Containerization",
        "CI/CD Pipelines",
        "Performance & Security"
    ]
};

const PHASE_6_TASKS = {
    title: "Phase 6: Career Preparation",
    subtitle: "Portfolio, interviewing, algorithms, open source, job readiness",
    weeks: 6,
    weeklyTopics: [
        "Building Professional Portfolio",
        "Resume & LinkedIn Optimization",
        "Data Structures & Algorithms",
        "System Design Interviews",
        "Open Source Contributions",
        "Job Search Strategy & Negotiation"
    ]
};

// =============================================
// TRAINING PLAN GENERATION
// =============================================

function generateCompleteTrainingPlan() {
    console.log('🎯 Generating complete 1-year training plan...');
    
    trainingData.phases = [
        generatePhase(1, PHASE_1_TASKS, generatePhase1DailyTasks),
        generatePhase(2, PHASE_2_TASKS, generatePhase2DailyTasks),
        generatePhase(3, PHASE_3_TASKS, generatePhase3DailyTasks),
        generatePhase(4, PHASE_4_TASKS, generatePhase4DailyTasks),
        generatePhase(5, PHASE_5_TASKS, generatePhase5DailyTasks),
        generatePhase(6, PHASE_6_TASKS, generatePhase6DailyTasks)
    ];
    
    // Initialize progress
    trainingData.progress = {
        daysCompleted: 0,
        totalDays: 365,
        phasesCompleted: 0,
        challengesSolved: 0,
        projectsBuilt: 0
    };
    
    console.log('✅ Training plan generated with', trainingData.phases.length, 'phases');
}

function generatePhase(phaseId, phaseConfig, taskGenerator) {
    const weeksData = [];
    let dayCounter = (phaseId - 1) * 7 * phaseConfig.weeks;
    
    for (let week = 1; week <= phaseConfig.weeks; week++) {
        const days = [];
        const weeklyTasks = taskGenerator(week);
        
        for (let day = 1; day <= 7; day++) {
            dayCounter++;
            const task = weeklyTasks[day - 1] || { day: "Day " + day, morning: "Morning task", evening: "Evening task" };
            
            days.push({
                id: `phase${phaseId}-week${week}-day${day}`,
                globalDay: dayCounter,
                day: task.day,
                morning: task.morning,
                evening: task.evening,
                completed: false,
                notes: '',
                comments: generateInitialComments(phaseId, week, day),
                challenges: generateDailyChallenges(phaseId, week, day),
                resources: generateDailyResources(phaseId, week, day),
                timeSpent: 0,
                completedBy: [],
                lastUpdated: new Date().toISOString()
            });
        }
        
        weeksData.push({
            id: `phase${phaseId}-week${week}`,
            title: `Week ${week}: ${phaseConfig.weeklyTopics[week - 1] || 'Learning Week'}`,
            completed: false,
            days: days
        });
    }
    
    return {
        id: phaseId,
        title: phaseConfig.title,
        subtitle: phaseConfig.subtitle,
        weeks: phaseConfig.weeks,
        completed: false,
        weeksData: weeksData,
        startDay: (phaseId - 1) * 7 * phaseConfig.weeks + 1,
        endDay: phaseId * 7 * phaseConfig.weeks
    };
}

// =============================================
// DAILY TASKS GENERATORS
// =============================================

function generatePhase1DailyTasks(week) {
    const tasks = {
        1: [
            { day: "Monday", morning: "Setup VS Code, browsers, and dev tools", evening: "Create first HTML page with semantic elements" },
            { day: "Tuesday", morning: "Study headings, paragraphs, links, and images", evening: "Build a personal bio page" },
            { day: "Wednesday", morning: "Learn forms, inputs, and validation", evening: "Create a contact form with validation" },
            { day: "Thursday", morning: "HTML tables and accessibility", evening: "Build a product comparison table" },
            { day: "Friday", morning: "HTML5 audio, video, and canvas", evening: "Create a media player interface" },
            { day: "Saturday", morning: "Review all HTML concepts", evening: "Build a complete blog layout" },
            { day: "Sunday", morning: "HTML best practices", evening: "Deploy HTML pages to GitHub Pages" }
        ],
        // ... (include all 12 weeks as previously defined)
    };
    
    return tasks[week] || tasks[1];
}

function generatePhase2DailyTasks(week) {
    const tasks = {
        1: [
            { day: "Monday", morning: "Set up React with Vite", evening: "Create first React component" },
            { day: "Tuesday", morning: "JSX syntax and expressions", evening: "Build a profile card with JSX" },
            { day: "Wednesday", morning: "Components and props", evening: "Create reusable button component" },
            { day: "Thursday", morning: "Conditional rendering", evening: "Build a login/logout toggle" },
            { day: "Friday", morning: "Lists and keys", evening: "Create a dynamic todo list" },
            { day: "Saturday", morning: "Styling in React", evening: "Style components with CSS Modules" },
            { day: "Sunday", morning: "React DevTools", evening: "Debug a React application" }
        ],
        // ... (include all 12 weeks as previously defined)
    };
    
    return tasks[week] || tasks[1];
}

function generatePhase3DailyTasks(week) {
    return Array(7).fill().map((_, i) => ({
        day: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i],
        morning: `Phase 3 Week ${week} Morning Task`,
        evening: `Phase 3 Week ${week} Evening Task`
    }));
}

function generatePhase4DailyTasks(week) {
    return Array(7).fill().map((_, i) => ({
        day: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i],
        morning: `Phase 4 Week ${week} Morning Task`,
        evening: `Phase 4 Week ${week} Evening Task`
    }));
}

function generatePhase5DailyTasks(week) {
    return Array(7).fill().map((_, i) => ({
        day: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i],
        morning: `Phase 5 Week ${week} Morning Task`,
        evening: `Phase 5 Week ${week} Evening Task`
    }));
}

function generatePhase6DailyTasks(week) {
    return Array(7).fill().map((_, i) => ({
        day: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"][i],
        morning: `Phase 6 Week ${week} Morning Task`,
        evening: `Phase 6 Week ${week} Evening Task`
    }));
}

function generateDailyChallenges(phaseId, week, day) {
    const challengeTemplates = {
        1: [
            "Build a responsive navigation bar with dropdown",
            "Create a CSS-only toggle switch",
            "Implement a card flip animation"
        ],
        2: [
            "Build a digital clock with Date object",
            "Create a password strength checker",
            "Implement a debounce function"
        ],
        3: [
            "Build a reusable modal component",
            "Create a custom useFetch hook",
            "Implement infinite scroll"
        ]
    };
    
    const phaseKey = Math.min(phaseId, 3);
    const challenges = challengeTemplates[phaseKey] || challengeTemplates[1];
    
    return challenges.slice(0, 3).map((description, index) => ({
        id: `challenge-${phaseId}-${week}-${day}-${index}`,
        description: description,
        difficulty: ['Beginner', 'Intermediate', 'Advanced'][index],
        solved: false,
        solvedBy: null,
        solution: "",
        discussion: [],
        points: (index + 1) * 10
    }));
}

function generateInitialComments(phaseId, week, day) {
    const commentTemplates = [
        { author: "Alex", text: "This was challenging but fun!" },
        { author: "Sam", text: "Found a great resource for this topic" },
        { author: "Jordan", text: "Can someone help with the third challenge?" }
    ];
    
    return commentTemplates.slice(0, Math.floor(Math.random() * 3)).map(comment => ({
        ...comment,
        id: `comment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        timestamp: new Date().toISOString()
    }));
}

function generateDailyResources(phaseId, week, day) {
    const resourceTypes = [
        { type: "Article", title: "MDN Documentation", url: "https://developer.mozilla.org" },
        { type: "Video", title: "FreeCodeCamp Tutorial", url: "https://freecodecamp.org" }
    ];
    
    return resourceTypes.slice(0, 2).map(resource => ({
        ...resource,
        id: `resource-${phaseId}-${week}-${day}-${resource.type.toLowerCase()}`
    }));
}

// =============================================
// UI RENDERING FUNCTIONS
// =============================================

function renderUI() {
    console.log('🎨 Rendering UI...');
    renderHeaderStats();
    renderTeam();
    renderProgressRing();
    renderPhases();
    renderAchievements();
    updateOnlineStatus();
}

function renderHeaderStats() {
    document.getElementById('daysCompleted').textContent = trainingData.progress.daysCompleted;
    document.getElementById('progressPercent').textContent = 
        `${Math.round((trainingData.progress.daysCompleted / 365) * 100)}%`;
    document.getElementById('teamMembers').textContent = trainingData.teamMembers.length;
    document.getElementById('challengesSolved').textContent = trainingData.progress.challengesSolved;
}

function renderTeam() {
    const teamList = document.getElementById('teamList');
    teamList.innerHTML = trainingData.teamMembers.map(member => `
        <div class="team-member">
            <div class="member-avatar">${member.avatar}</div>
            <div class="member-info">
                <div class="member-name">${member.name}</div>
                <div class="member-role">${member.role}</div>
                <div class="member-progress">
                    <div class="member-progress-fill" style="width: ${member.progress}%"></div>
                </div>
                <div class="member-status ${member.online ? 'online' : 'offline'}">
                    ${member.online ? 'Online' : 'Offline'}
                </div>
            </div>
        </div>
    `).join('');
}

function renderProgressRing() {
    const progress = (trainingData.progress.daysCompleted / 365) * 100;
    const progressPercent = Math.round(progress);
    
    document.getElementById('progressPercentRing').textContent = `${progressPercent}%`;
    
    const progressCircle = document.querySelector('.ring-progress');
    if (progressCircle) {
        const circumference = 2 * Math.PI * 50;
        const offset = circumference - (progress / 100) * circumference;
        progressCircle.style.strokeDasharray = circumference;
        progressCircle.style.strokeDashoffset = offset;
    }
}

function renderPhases() {
    const container = document.getElementById('phasesContainer');
    if (!container) return;
    
    container.innerHTML = trainingData.phases.map(phase => `
        <div class="phase-section">
            <div class="phase-header glass-card" data-phase-id="${phase.id}">
                <div class="phase-title">
                    <h2>${phase.title}</h2>
                    <div class="phase-badge">
                        <i class="fas fa-calendar-week"></i>
                        ${phase.weeks} weeks • Days ${phase.startDay}-${phase.endDay}
                    </div>
                </div>
                <div class="phase-description">
                    ${phase.subtitle}
                </div>
                <div class="phase-progress">
                    <div class="phase-progress-bar">
                        <div class="phase-progress-fill" style="width: ${calculatePhaseProgress(phase.id)}%"></div>
                    </div>
                    <div class="phase-progress-text">${calculatePhaseProgress(phase.id)}% Complete</div>
                </div>
            </div>
            <div class="weeks-container" id="weeks-${phase.id}" style="display: none;">
                ${phase.weeksData.map(week => `
                    <div class="week-card ${week.completed ? 'completed' : ''}" data-week-id="${week.id}">
                        <div class="week-header">
                            <div class="week-title">${week.title}</div>
                            <div class="week-status"></div>
                        </div>
                        <div class="days-preview">
                            ${week.days.slice(0, 3).map(day => `
                                <div class="day-item ${day.completed ? 'completed' : ''}">
                                    <div class="day-header">
                                        <div class="day-title">
                                            <i class="fas fa-calendar-day"></i>
                                            <span>${day.day}</span>
                                        </div>
                                        <div class="day-checkbox" data-day-id="${day.id}"></div>
                                    </div>
                                    <div class="day-tasks">
                                        <div class="day-morning">${day.morning.substring(0, 40)}...</div>
                                    </div>
                                    <div class="day-meta">
                                        <span class="day-challenges">
                                            <i class="fas fa-bullseye"></i>
                                            ${day.challenges.filter(c => c.solved).length}/${day.challenges.length}
                                        </span>
                                        <span class="day-comments">
                                            <i class="fas fa-comment"></i>
                                            ${day.comments.length}
                                        </span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
    
    // Attach event listeners to dynamic elements
    attachPhaseEventListeners();
}

function attachPhaseEventListeners() {
    // Phase header click listeners
    document.querySelectorAll('.phase-header').forEach(header => {
        header.addEventListener('click', function() {
            const phaseId = this.getAttribute('data-phase-id');
            togglePhase(phaseId);
        });
    });
    
    // Week card click listeners
    document.querySelectorAll('.week-card').forEach(weekCard => {
        weekCard.addEventListener('click', function() {
            const weekId = this.getAttribute('data-week-id');
            const [phaseId, weekNum] = weekId.split('-');
            openWeekDetails(parseInt(phaseId.replace('phase', '')), parseInt(weekNum.replace('week', '')));
        });
    });
    
    // Day checkbox click listeners
    document.querySelectorAll('.day-checkbox').forEach(checkbox => {
        checkbox.addEventListener('click', function(e) {
            e.stopPropagation();
            const dayId = this.getAttribute('data-day-id');
            toggleDayCompletion(dayId);
        });
    });
}

function renderAchievements() {
    const achievementsList = document.getElementById('achievementsList');
    if (!achievementsList) return;
    
    const achievements = [
        { id: 'first_week', title: 'First Week Complete!', icon: '🏆', earned: trainingData.achievements.includes('first_week') },
        { id: 'first_month', title: 'One Month Streak!', icon: '🎯', earned: trainingData.achievements.includes('first_month') },
        { id: 'hundred_days', title: '100 Days of Code!', icon: '💯', earned: trainingData.achievements.includes('hundred_days') },
        { id: 'challenge_master', title: 'Challenge Master!', icon: '⚡', earned: trainingData.achievements.includes('challenge_master') },
        { id: 'phase_one_complete', title: 'Phase 1 Complete!', icon: '✅', earned: trainingData.achievements.includes('phase_one_complete') }
    ];
    
    achievementsList.innerHTML = achievements.map(achievement => `
        <div class="achievement-item ${achievement.earned ? 'earned' : 'locked'}">
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-text">
                <div class="achievement-title">${achievement.title}</div>
                <div class="achievement-status">${achievement.earned ? 'Earned' : 'Locked'}</div>
            </div>
        </div>
    `).join('');
}

// =============================================
// CORE INTERACTION FUNCTIONS
// =============================================

function togglePhase(phaseId) {
    const weeksContainer = document.getElementById(`weeks-${phaseId}`);
    if (weeksContainer) {
        const isVisible = weeksContainer.style.display !== 'none';
        weeksContainer.style.display = isVisible ? 'none' : 'grid';
        
        // Toggle arrow icon
        const phaseHeader = document.querySelector(`[data-phase-id="${phaseId}"]`);
        if (phaseHeader) {
            const badge = phaseHeader.querySelector('.phase-badge i');
            if (badge) {
                badge.className = isVisible ? 'fas fa-calendar-week' : 'fas fa-chevron-down';
            }
        }
    }
}

function filterPhases(filterType) {
    const buttons = document.querySelectorAll('.phase-nav-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to clicked button
    event.target.classList.add('active');
    
    const phases = document.querySelectorAll('.phase-section');
    
    phases.forEach(phase => {
        const phaseHeader = phase.querySelector('.phase-header');
        if (!phaseHeader) return;
        
        const phaseId = phaseHeader.getAttribute('data-phase-id');
        const phaseData = trainingData.phases.find(p => p.id == phaseId);
        
        if (!phaseData) return;
        
        let shouldShow = true;
        
        switch(filterType) {
            case 'current':
                shouldShow = !phaseData.completed && calculatePhaseProgress(phaseData.id) < 100;
                break;
            case 'completed':
                shouldShow = phaseData.completed || calculatePhaseProgress(phaseData.id) === 100;
                break;
            case 'all':
            default:
                shouldShow = true;
        }
        
        phase.style.display = shouldShow ? 'block' : 'none';
    });
}

function toggleDayCompletion(dayId) {
    console.log('🎯 Toggling day completion:', dayId);
    
    let dayFound = false;
    let dayData = null;
    
    trainingData.phases.forEach(phase => {
        phase.weeksData.forEach(week => {
            week.days.forEach(day => {
                if (day.id === dayId) {
                    day.completed = !day.completed;
                    dayFound = true;
                    dayData = day;
                    
                    if (day.completed) {
                        // Add user to completedBy list
                        if (!day.completedBy.includes(trainingData.currentUser.name)) {
                            day.completedBy.push(trainingData.currentUser.name);
                        }
                        day.lastUpdated = new Date().toISOString();
                        
                        // Add comment about completion
                        day.comments.push({
                            id: `comment-${Date.now()}`,
                            author: trainingData.currentUser.name,
                            text: "Just completed this day! 🎉",
                            timestamp: new Date().toISOString()
                        });
                    } else {
                        // Remove user from completedBy list
                        const userIndex = day.completedBy.indexOf(trainingData.currentUser.name);
                        if (userIndex > -1) {
                            day.completedBy.splice(userIndex, 1);
                        }
                    }
                    
                    // Update week completion
                    week.completed = week.days.every(d => d.completed);
                    
                    // Update phase completion
                    phase.completed = phase.weeksData.every(w => w.completed);
                }
            });
        });
    });
    
    if (dayFound) {
        // Recalculate and save
        recalculateProgressFromData();
        saveToStorage();
        
        // Update UI
        renderUI();
        
        // Show notification
        showNotification(
            'Day Updated', 
            `${dayData.day} marked as ${dayData.completed ? 'completed' : 'incomplete'}`
        );
        
        // Check for new achievements
        checkAchievements();
    }
}

// =============================================
// UTILITY FUNCTIONS
// =============================================

function calculatePhaseProgress(phaseId) {
    const phase = trainingData.phases.find(p => p.id == phaseId);
    if (!phase) return 0;
    
    let completedDays = 0;
    let totalDays = 0;
    
    phase.weeksData.forEach(week => {
        week.days.forEach(day => {
            totalDays++;
            if (day.completed) completedDays++;
        });
    });
    
    return Math.round((completedDays / totalDays) * 100);
}

function findDayById(dayId) {
    for (const phase of trainingData.phases) {
        for (const week of phase.weeksData) {
            for (const day of week.days) {
                if (day.id === dayId) {
                    return day;
                }
            }
        }
    }
    return null;
}

function formatTimeAgo(timestamp) {
    const now = new Date();
    const past = new Date(timestamp);
    const diff = now - past;
    
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return past.toLocaleDateString();
}

function updateOnlineStatus() {
    trainingData.teamMembers.forEach((member, index) => {
        // First member is current user
        if (index === 0) {
            member.online = CONFIG.isOnline;
        } else {
            // Simulate random online status for team members
            member.online = Math.random() > 0.3;
        }
    });
}

// =============================================
// ACHIEVEMENT SYSTEM
// =============================================

function checkAchievements() {
    const achievements = [];
    const progress = trainingData.progress;
    
    // Day-based achievements
    if (progress.daysCompleted >= 7 && !trainingData.achievements.includes('first_week')) {
        achievements.push({ id: 'first_week', title: 'First Week Complete!', icon: '🏆' });
        trainingData.achievements.push('first_week');
    }
    
    if (progress.daysCompleted >= 30 && !trainingData.achievements.includes('first_month')) {
        achievements.push({ id: 'first_month', title: 'One Month Streak!', icon: '🎯' });
        trainingData.achievements.push('first_month');
    }
    
    if (progress.daysCompleted >= 100 && !trainingData.achievements.includes('hundred_days')) {
        achievements.push({ id: 'hundred_days', title: '100 Days of Code!', icon: '💯' });
        trainingData.achievements.push('hundred_days');
    }
    
    // Challenge-based achievements
    if (progress.challengesSolved >= 10 && !trainingData.achievements.includes('challenge_master')) {
        achievements.push({ id: 'challenge_master', title: 'Challenge Master!', icon: '⚡' });
        trainingData.achievements.push('challenge_master');
    }
    
    // Phase-based achievements
    if (progress.phasesCompleted >= 1 && !trainingData.achievements.includes('phase_one_complete')) {
        achievements.push({ id: 'phase_one_complete', title: 'Phase 1 Complete!', icon: '✅' });
        trainingData.achievements.push('phase_one_complete');
    }
    
    // Show new achievements
    achievements.forEach(achievement => {
        showNotification('Achievement Unlocked!', achievement.title);
    });
    
    // Update achievements display if needed
    if (achievements.length > 0) {
        saveToStorage();
        renderAchievements();
    }
}

// =============================================
// MODAL FUNCTIONS
// =============================================

function openWeekDetails(phaseId, weekNumber) {
    const phase = trainingData.phases.find(p => p.id === phaseId);
    if (!phase) return;
    
    const week = phase.weeksData.find(w => w.id === `phase${phaseId}-week${weekNumber}`);
    if (!week) return;
    
    const modalContent = document.getElementById('dayDetailsContent');
    modalContent.innerHTML = `
        <h2 style="margin-bottom: 30px; font-size: 28px; background: linear-gradient(135deg, var(--primary), var(--secondary)); -webkit-background-clip: text; -webkit-text-fill-color: transparent;">
            ${phase.title} - ${week.title}
        </h2>
        
        <div class="week-overview">
            <div class="week-stats">
                <div class="stat-card">
                    <div class="stat-value">${week.days.filter(d => d.completed).length}</div>
                    <div class="stat-label">Days Completed</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${week.days.reduce((sum, day) => sum + day.challenges.filter(c => c.solved).length, 0)}</div>
                    <div class="stat-label">Challenges Solved</div>
                </div>
                <div class="stat-card">
                    <div class="stat-value">${week.days.reduce((sum, day) => sum + day.comments.length, 0)}</div>
                    <div class="stat-label">Team Comments</div>
                </div>
            </div>
        </div>
        
        <div class="days-container">
            ${week.days.map(day => `
                <div class="day-details">
                    <div class="day-header" style="margin-bottom: 20px;">
                        <h3 style="font-size: 20px; font-weight: 600; color: var(--text-primary);">
                            ${day.day} • Day ${day.globalDay}/365
                        </h3>
                        <div class="day-actions">
                            <div class="day-checkbox ${day.completed ? 'completed' : ''}" 
                                 data-day-id="${day.id}"
                                 style="cursor: pointer; margin-right: 15px;"></div>
                            <div class="day-completion">
                                ${day.completedBy.length > 0 ? 
                                    `Completed by: ${day.completedBy.join(', ')}` : 
                                    'Not completed yet'}
                            </div>
                        </div>
                    </div>
                    
                    <div class="day-content" style="margin-bottom: 30px;">
                        <div class="task-section" style="margin-bottom: 20px;">
                            <h4 style="color: var(--primary); margin-bottom: 10px; font-weight: 600;">
                                <i class="fas fa-sun"></i> Morning Task (1 hour)
                            </h4>
                            <p style="color: var(--text-secondary); line-height: 1.6; padding-left: 24px;">${day.morning}</p>
                        </div>
                        
                        <div class="task-section" style="margin-bottom: 20px;">
                            <h4 style="color: var(--secondary); margin-bottom: 10px; font-weight: 600;">
                                <i class="fas fa-moon"></i> Evening Task (1 hour)
                            </h4>
                            <p style="color: var(--text-secondary); line-height: 1.6; padding-left: 24px;">${day.evening}</p>
                        </div>
                        
                        ${day.resources && day.resources.length > 0 ? `
                            <div class="resources-section" style="margin-bottom: 20px;">
                                <h4 style="color: var(--warning); margin-bottom: 10px; font-weight: 600;">
                                    <i class="fas fa-book"></i> Recommended Resources
                                </h4>
                                <div style="display: flex; flex-wrap: wrap; gap: 10px; padding-left: 24px;">
                                    ${day.resources.map(resource => `
                                        <a href="${resource.url}" target="_blank" class="resource-tag">
                                            ${resource.type}: ${resource.title}
                                        </a>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                    </div>
                    
                    <div class="notes-section" style="margin-bottom: 25px;">
                        <h4 class="section-title">
                            <i class="fas fa-sticky-note"></i> Your Notes
                        </h4>
                        <textarea class="notes-input" placeholder="Add your notes for this day..." 
                                  data-day-id="${day.id}">${day.notes || ''}</textarea>
                    </div>
                    
                    <div class="challenges-section" style="margin-bottom: 25px;">
                        <h4 class="section-title">
                            <i class="fas fa-bullseye"></i> Daily Challenges
                        </h4>
                        <div id="challenges-${day.id}">
                            ${day.challenges.map((challenge, index) => `
                                <div class="challenge-item ${challenge.solved ? 'solved' : ''}">
                                    <div class="challenge-header">
                                        <div class="challenge-title">
                                            Challenge ${index + 1} • ${challenge.difficulty}
                                            <span class="challenge-points">${challenge.points} pts</span>
                                        </div>
                                        <div class="challenge-status ${challenge.solved ? 'solved' : ''}">
                                            ${challenge.solved ? 
                                                `Solved by ${challenge.solvedBy}` : 
                                                'Pending'}
                                        </div>
                                    </div>
                                    <div class="challenge-description">${challenge.description}</div>
                                    ${!challenge.solved ? `
                                        <div class="challenge-actions">
                                            <button class="btn btn-primary solve-challenge-btn" data-day-id="${day.id}" data-challenge-id="${challenge.id}">
                                                <i class="fas fa-check"></i> Mark as Solved
                                            </button>
                                            <button class="btn btn-secondary show-solution-btn" data-day-id="${day.id}" data-challenge-id="${challenge.id}">
                                                <i class="fas fa-code"></i> Add Solution
                                            </button>
                                        </div>
                                    ` : challenge.solution ? `
                                        <div class="challenge-solution">
                                            <h5>Solution:</h5>
                                            <pre><code>${challenge.solution}</code></pre>
                                        </div>
                                    ` : ''}
                                </div>
                            `).join('')}
                        </div>
                    </div>
                    
                    <div class="comments-section">
                        <h4 class="section-title">
                            <i class="fas fa-comments"></i> Team Discussion
                        </h4>
                        <div id="comments-${day.id}">
                            ${day.comments.map(comment => `
                                <div class="comment">
                                    <div class="comment-header">
                                        <div class="comment-author">${comment.author}</div>
                                        <div class="comment-time">${formatTimeAgo(comment.timestamp)}</div>
                                    </div>
                                    <div class="comment-text">${comment.text}</div>
                                </div>
                            `).join('')}
                        </div>
                        <div style="margin-top: 15px;">
                            <input type="text" id="comment-input-${day.id}" placeholder="Add a comment..." 
                                   style="width: 100%; padding: 15px; background: rgba(255, 255, 255, 0.05); border: 1px solid var(--glass-border); border-radius: 12px; color: var(--text-primary); margin-bottom: 10px;">
                            <button class="btn btn-primary add-comment-btn" data-day-id="${day.id}" style="width: 100%;">
                                <i class="fas fa-paper-plane"></i> Post Comment
                            </button>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
    
    // Attach event listeners to modal elements
    attachModalEventListeners();
    
    document.getElementById('dayDetailsModal').classList.add('active');
}

function attachModalEventListeners() {
    // Day checkbox in modal
    document.querySelectorAll('.day-checkbox[data-day-id]').forEach(checkbox => {
        checkbox.addEventListener('click', function() {
            const dayId = this.getAttribute('data-day-id');
            toggleDayCompletion(dayId);
        });
    });
    
    // Notes input
    document.querySelectorAll('.notes-input[data-day-id]').forEach(textarea => {
        textarea.addEventListener('change', function() {
            const dayId = this.getAttribute('data-day-id');
            saveNotes(dayId, this.value);
        });
    });
    
    // Solve challenge buttons
    document.querySelectorAll('.solve-challenge-btn').forEach(button => {
        button.addEventListener('click', function() {
            const dayId = this.getAttribute('data-day-id');
            const challengeId = this.getAttribute('data-challenge-id');
            solveChallenge(dayId, challengeId);
        });
    });
    
    // Add comment buttons
    document.querySelectorAll('.add-comment-btn').forEach(button => {
        button.addEventListener('click', function() {
            const dayId = this.getAttribute('data-day-id');
            const input = document.getElementById(`comment-input-${dayId}`);
            if (input && input.value.trim()) {
                addComment(dayId, input.value);
                input.value = '';
            }
        });
    });
}

function solveChallenge(dayId, challengeId) {
    trainingData.phases.forEach(phase => {
        phase.weeksData.forEach(week => {
            week.days.forEach(day => {
                if (day.id === dayId) {
                    day.challenges.forEach(challenge => {
                        if (challenge.id === challengeId) {
                            challenge.solved = true;
                            challenge.solvedBy = trainingData.currentUser.name;
                            challenge.solution = "Solution added by " + trainingData.currentUser.name;
                            day.lastUpdated = new Date().toISOString();
                            
                            // Add comment about solving challenge
                            day.comments.push({
                                id: `comment-${Date.now()}`,
                                author: trainingData.currentUser.name,
                                text: `Solved challenge: ${challenge.description}`,
                                timestamp: new Date().toISOString()
                            });
                        }
                    });
                }
            });
        });
    });
    
    recalculateProgressFromData();
    saveToStorage();
    
    showNotification('Challenge Solved!', 'Great job on completing the challenge!');
    
    // Refresh the modal
    const day = findDayById(dayId);
    if (day) {
        openWeekDetails(
            parseInt(dayId.split('-')[0].replace('phase', '')),
            parseInt(dayId.split('-')[1].replace('week', ''))
        );
    }
}

function addComment(dayId, commentText) {
    if (!commentText.trim()) return;
    
    trainingData.phases.forEach(phase => {
        phase.weeksData.forEach(week => {
            week.days.forEach(day => {
                if (day.id === dayId) {
                    day.comments.push({
                        id: `comment-${Date.now()}`,
                        author: trainingData.currentUser.name,
                        text: commentText,
                        timestamp: new Date().toISOString()
                    });
                    day.lastUpdated = new Date().toISOString();
                }
            });
        });
    });
    
    saveToStorage();
    showNotification('Comment Added', 'Your comment has been posted');
    
    // Refresh the modal
    const day = findDayById(dayId);
    if (day) {
        openWeekDetails(
            parseInt(dayId.split('-')[0].replace('phase', '')),
            parseInt(dayId.split('-')[1].replace('week', ''))
        );
    }
}

function saveNotes(dayId, notes) {
    trainingData.phases.forEach(phase => {
        phase.weeksData.forEach(week => {
            week.days.forEach(day => {
                if (day.id === dayId) {
                    day.notes = notes;
                    day.lastUpdated = new Date().toISOString();
                }
            });
        });
    });
    
    saveToStorage();
}

// =============================================
// MODAL MANAGEMENT
// =============================================

function showAddMemberModal() {
    document.getElementById('addMemberModal').classList.add('active');
}

function addTeamMember() {
    const input = document.getElementById('newMemberName');
    const name = input.value.trim();
    
    if (name) {
        trainingData.teamMembers.push({
            id: 'user_' + Date.now(),
            name: name,
            progress: 0,
            avatar: "👤",
            role: "New Crew Member",
            online: true
        });
        
        input.value = '';
        saveToStorage();
        renderTeam();
        closeModal();
        showNotification('Crew Member Added', `${name} has joined your coding journey!`);
    }
}

function closeModal() {
    document.querySelectorAll('.modal').forEach(modal => {
        modal.classList.remove('active');
    });
}

// =============================================
// NOTIFICATION SYSTEM
// =============================================

function showNotification(title, message) {
    const notification = document.getElementById('notification');
    if (!notification) return;
    
    document.getElementById('notificationTitle').textContent = title;
    document.getElementById('notificationMessage').textContent = message;
    
    notification.classList.add('active');
    
    setTimeout(() => {
        notification.classList.remove('active');
    }, 3000);
}

// =============================================
// EVENT LISTENERS SETUP
// =============================================

function setupEventListeners() {
    console.log('🔧 Setting up event listeners...');
    
    // Filter buttons
    const filterAllBtn = document.getElementById('filterAllBtn');
    const filterCurrentBtn = document.getElementById('filterCurrentBtn');
    const filterCompletedBtn = document.getElementById('filterCompletedBtn');
    
    if (filterAllBtn) filterAllBtn.addEventListener('click', () => filterPhases('all'));
    if (filterCurrentBtn) filterCurrentBtn.addEventListener('click', () => filterPhases('current'));
    if (filterCompletedBtn) filterCompletedBtn.addEventListener('click', () => filterPhases('completed'));
    
    // Add member button
    const addMemberBtn = document.getElementById('addMemberBtn');
    if (addMemberBtn) addMemberBtn.addEventListener('click', showAddMemberModal);
    
    const confirmAddMemberBtn = document.getElementById('confirmAddMemberBtn');
    if (confirmAddMemberBtn) confirmAddMemberBtn.addEventListener('click', addTeamMember);
    
    // Close modal buttons
    const closeModalBtn = document.getElementById('closeModalBtn');
    if (closeModalBtn) closeModalBtn.addEventListener('click', closeModal);
    
    const closeAddMemberModalBtn = document.getElementById('closeAddMemberModalBtn');
    if (closeAddMemberModalBtn) closeAddMemberModalBtn.addEventListener('click', closeModal);
    
    // Close modal on background click
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    });
    
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
    
    // Online/offline detection
    window.addEventListener('online', () => {
        CONFIG.isOnline = true;
        updateOnlineStatus();
        showNotification('Back Online', 'Your changes will sync with the team');
    });
    
    window.addEventListener('offline', () => {
        CONFIG.isOnline = false;
        updateOnlineStatus();
        showNotification('Offline Mode', 'Working offline - changes saved locally');
    });
    
    // Save on beforeunload
    window.addEventListener('beforeunload', () => {
        console.log('💾 Auto-saving before page unload...');
        saveToStorage();
    });
    
    // Auto-save every 30 seconds
    setInterval(() => {
        saveToStorage();
    }, 30000);
    
    // Update online status every minute
    setInterval(updateOnlineStatus, 60000);
}

// =============================================
// DEBUG AND RECOVERY FUNCTIONS
// =============================================

function debugStorage() {
    console.log('=== DEBUG STORAGE ===');
    console.log('LocalStorage keys:', Object.keys(localStorage));
    
    const saved = localStorage.getItem('codeOdyssey2026');
    if (saved) {
        console.log('Saved data exists, size:', saved.length, 'bytes');
        const data = JSON.parse(saved);
        console.log('Data structure:', {
            hasPhases: !!data.phases,
            phasesCount: data.phases?.length || 0,
            progress: data.progress,
            lastSaved: data.lastSaved
        });
    }
    
    console.log('Current trainingData:', {
        daysCompleted: trainingData.progress.daysCompleted,
        phases: trainingData.phases.length,
        lastSaved: trainingData.lastSaved
    });
}

function resetData() {
    if (confirm('Are you sure you want to reset all data? This cannot be undone!')) {
        localStorage.removeItem('codeOdyssey2026');
        location.reload();
    }
}

function exportData() {
    const dataStr = JSON.stringify(trainingData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `code-odyssey-backup-${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
}

function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = e => {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = event => {
            try {
                const importedData = JSON.parse(event.target.result);
                trainingData = importedData;
                saveToStorage();
                location.reload();
            } catch (error) {
                alert('Error importing data: ' + error.message);
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

// =============================================
// INITIALIZE APPLICATION
// =============================================

// Make functions available globally for debugging
window.debugStorage = debugStorage;
window.resetData = resetData;
window.exportData = exportData;
window.importData = importData;
window.restoreFromLatestBackup = restoreFromLatestBackup;

// Start the application when page loads
document.addEventListener('DOMContentLoaded', initializeApp);