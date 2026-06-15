// ==========================================
// GLOBAL STATE ENGINE
// ==========================================
let state = {
    currentUser: null,
    currentRole: 'freelancer', 
    projects: [
        {
            id: "PROJ-001",
            title: "Build LangChain Workflow Agents",
            desc: "Need a robust pipeline deployment to orchestrate multiple LLM entities with sandboxed runtime memory.",
            skills: "Python, LangChain, OpenAI API",
            budget: 25000,
            status: "open",
            clientName: "IITM Incubation Cell",
            proposals: [
                { freelancerName: "Aarav Sharma", pitch: "Production verified Python/LLM specialist node sync ready.", bid: 24000 }
            ]
        },
        {
            id: "PROJ-002",
            title: "Optimize Responsive React Dashboard",
            desc: "Refactor a core marketplace architecture utilizing Tailwind CSS layouts and performance telemetry.",
            skills: "React, Tailwind CSS, JavaScript",
            budget: 12000,
            status: "open",
            clientName: "FinTech Hub Labs",
            proposals: []
        }
    ]
};

// ==========================================
// INITIALIZATION LAYER
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    switchRegisterRole('freelancer');
    renderFeed();
    renderTelemetryMatrix();
});

// Avatar Picture Fallback Script Management
function handleAvatarError() {
    document.getElementById('dashboardProfilePic').classList.add('hidden');
    document.getElementById('avatarFallback').classList.remove('hidden');
}

// ==========================================
// NAVIGATION & INTERFACE TOGGLES
// ==========================================
function toggleAuthMode(mode) {
    const loginPage = document.getElementById('loginPage');
    const registerPage = document.getElementById('registerPage');
    
    if (mode === 'register') {
        loginPage.classList.add('hidden');
        registerPage.classList.remove('hidden');
    } else {
        registerPage.classList.add('hidden');
        loginPage.classList.remove('hidden');
    }
}

function switchRegisterRole(role) {
    const tabStudent = document.getElementById('tabStudent');
    const tabClient = document.getElementById('tabClient');
    const studentFields = document.getElementById('studentFields');
    const clientFields = document.getElementById('clientFields');

    if (role === 'freelancer') {
        tabStudent.className = "py-3 text-xs sm:text-sm font-bold rounded-lg transition duration-250 bg-indigo-600 text-white shadow-md flex items-center justify-center gap-2";
        tabClient.className = "py-3 text-xs sm:text-sm font-bold rounded-lg transition duration-250 text-slate-400 hover:text-white flex items-center justify-center gap-2";
        studentFields.classList.remove('hidden');
        clientFields.classList.add('hidden');
    } else {
        tabClient.className = "py-3 text-xs sm:text-sm font-bold rounded-lg transition duration-250 bg-indigo-600 text-white shadow-md flex items-center justify-center gap-2";
        tabStudent.className = "py-3 text-xs sm:text-sm font-bold rounded-lg transition duration-250 text-slate-400 hover:text-white flex items-center justify-center gap-2";
        clientFields.classList.remove('hidden');
        studentFields.classList.add('hidden');
    }
}

function toggleExperienceFields(val) {
    const beginnerMetrics = document.getElementById('studentBeginnerMetrics');
    const experiencedMetrics = document.getElementById('studentExperiencedMetrics');
    
    if (val === 'experienced') {
        beginnerMetrics.classList.add('hidden');
        experiencedMetrics.classList.remove('hidden');
    } else {
        experiencedMetrics.classList.add('hidden');
        beginnerMetrics.classList.remove('hidden');
    }
}

function toggleRole() {
    state.currentRole = state.currentRole === 'freelancer' ? 'client' : 'freelancer';
    syncWorkspacePerspectives();
}

// ==========================================
// CORE AUTHENTICATION NODES
// ==========================================
function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('email').value;
    const role = document.getElementById('loginRole').value;

    state.currentUser = {
        email: email,
        name: role === 'freelancer' ? "Aarav Sharma" : "Dr. Anand",
        college: "IIT Madras",
        phone: "+91 98765 43210",
        location: "Hyderabad",
        skills: "React, Tailwind, Python, LLMs",
        metrics: "Can handle up to 20 hrs/week",
        company: "IITM Incubation Cell",
        category: "EdTech SaaS Sector",
        region: "Tamil Nadu"
    };
    
    state.currentRole = role;
    transitionToApp();
}

function handleRegistration(event) {
    event.preventDefault();
    const isStudent = !document.getElementById('studentFields').classList.contains('hidden');
    
    state.currentUser = {
        email: document.getElementById('regEmail').value,
        name: isStudent ? document.getElementById('regStudentName').value || "Anonymous Professional" : document.getElementById('regClientName').value || "Corporate Liaison",
        college: isStudent ? document.getElementById('regStudentCollege').value || "Elite Institute Network" : document.getElementById('regClientCompany').value,
        phone: document.getElementById('regStudentPhone').value || "+91 XXXXX XXXXX",
        location: isStudent ? document.getElementById('regStudentLocation').value || "Remote Workspace" : document.getElementById('regClientRegion').value,
        skills: document.getElementById('regStudentSkills').value || "Automation, System Core",
        metrics: document.getElementById('regStudentExpLevel').value === 'experienced' 
            ? `${document.getElementById('regStudentExpYears').value || 1} Yrs Active / ${document.getElementById('regStudentProjectsCount').value || 0} Repos`
            : document.getElementById('regStudentWorkload').value || "Flexible Allocations",
        company: document.getElementById('regClientCompany').value || "Venture Network Corp",
        category: document.getElementById('regClientCategory').value || "Deep Tech Sandbox",
        region: document.getElementById('regClientRegion').value || "Global Node"
    };

    state.currentRole = isStudent ? 'freelancer' : 'client';
    transitionToApp();
}

function transitionToApp() {
    document.getElementById('authOverlay').classList.add('hidden');
    document.getElementById('mainApp').classList.remove('hidden');
    updateProfileCards();
    syncWorkspacePerspectives();
}

function handleLogout() {
    state.currentUser = null;
    document.getElementById('mainApp').classList.add('hidden');
    document.getElementById('authOverlay').classList.remove('hidden');
    document.getElementById('registrationForm').reset();
}

// ==========================================
// PROFILE STACK SYNCHRONIZATION
// ==========================================
function updateProfileCards() {
    if (!state.currentUser) return;

    // Dynamic Synchronization to User Picture Header Panel
    document.getElementById('headerUserName').innerText = state.currentUser.name;
    document.getElementById('headerUserLoc').innerText = state.currentUser.location;
    
    if(state.currentRole === 'freelancer') {
        document.getElementById('headerUserSub').innerText = `${state.currentUser.college} Node Engine Operational`;
    } else {
        document.getElementById('headerUserSub').innerText = `${state.currentUser.company} Hub Authorized`;
    }

    // Secondary Profile Components Sync
    document.getElementById('displayStudentName').innerText = state.currentUser.name;
    document.getElementById('displayStudentCollege').innerText = state.currentUser.college;
    document.getElementById('displayStudentPhone').innerText = state.currentUser.phone;
    document.getElementById('displayStudentLoc').innerText = state.currentUser.location;
    document.getElementById('displayStudentMetrics').innerText = state.currentUser.metrics;

    const skillsContainer = document.getElementById('displayStudentSkills');
    skillsContainer.innerHTML = '';
    state.currentUser.skills.split(',').forEach(skill => {
        if(skill.trim() !== "") {
            skillsContainer.innerHTML += `<span class="bg-slate-950/80 text-slate-300 border border-slate-800/80 text-[10px] px-2.5 py-1 rounded-md font-mono font-semibold shadow-inner">${skill.trim()}</span>`;
        }
    });

    document.getElementById('displayClientName').innerText = state.currentUser.name;
    document.getElementById('displayClientEmail').innerText = state.currentUser.email;
    document.getElementById('displayCompanyName').innerText = state.currentUser.company;
    document.getElementById('displayCompanyCategory').innerText = state.currentUser.category;
    document.getElementById('displayCompanyRegion').innerText = state.currentUser.region;
}

function syncWorkspacePerspectives() {
    const roleDisplay = document.getElementById('roleDisplay');
    const clientPostSection = document.getElementById('clientPostSection');
    const studentResumeWidget = document.getElementById('studentResumeWidget');
    const feedTitle = document.getElementById('feedTitle');

    if (state.currentRole === 'freelancer') {
        roleDisplay.innerText = "Specialist";
        roleDisplay.className = "text-indigo-400 font-bold ml-1";
        clientPostSection.classList.add('hidden');
        studentResumeWidget.classList.remove('hidden');
        feedTitle.innerHTML = `<i class="fa-solid fa-briefcase text-indigo-400 mr-2.5"></i> Open Pipelines Feed`;
    } else {
        roleDisplay.innerText = "Recruiter";
        roleDisplay.className = "text-purple-400 font-bold ml-1";
        studentResumeWidget.classList.add('hidden');
        clientPostSection.classList.remove('hidden');
        feedTitle.innerHTML = `<i class="fa-solid fa-folder-tree text-purple-400 mr-2.5"></i> Managed Enterprise Pipelines`;
    }
    
    if(state.currentUser) {
        if(state.currentRole === 'freelancer') {
            document.getElementById('headerUserSub').innerText = `${state.currentUser.college} Node Engine Operational`;
        } else {
            document.getElementById('headerUserSub').innerText = `${state.currentUser.company} Hub Authorized`;
        }
    }
    renderFeed();
}

// ==========================================
// DATA FEED (PIPELINES ENGINE)
// ==========================================
function renderFeed() {
    const feedContainer = document.getElementById('projectFeed');
    feedContainer.innerHTML = '';

    if (state.projects.length === 0) {
        feedContainer.innerHTML = `<p class="text-sm text-slate-500 text-center py-8">No network clusters running pipelines.</p>`;
        return;
    }

    state.projects.forEach(project => {
        const isClient = state.currentRole === 'client';
        const interfaceActionBtn = isClient 
            ? `<div class="text-[11px] bg-slate-950/80 text-slate-400 border border-slate-800/80 px-3 py-1.5 rounded-lg font-mono font-bold shadow-inner">${project.proposals.length} Applications</div>`
            : `<button onclick="openProposalModal('${project.id}', '${project.title}', ${project.budget})" class="bg-gradient-to-r from-indigo-600 to-purple-600 hover:opacity-90 text-white text-sm px-4 py-2 rounded-xl font-bold transition flex items-center gap-2 shadow-sm transform hover:-translate-y-0.5">Inject Bid <i class="fa-solid fa-angle-right text-[11px]"></i></button>`;

        feedContainer.innerHTML += `
            <div class="bg-slate-900/50 border border-slate-800/80 p-5 rounded-2xl flex flex-col sm:flex-row justify-between sm:items-center gap-4 transition hover:border-slate-700/60 glass-panel shadow-md group">
                <div class="space-y-1.5 max-w-xl">
                    <div class="flex items-center gap-3 flex-wrap mb-2">
                        <h4 class="text-base font-bold text-white tracking-tight group-hover:text-indigo-300 transition">${project.title}</h4>
                        <span class="text-[10px] bg-indigo-950/60 text-indigo-300 border border-indigo-900/50 px-2 py-0.5 rounded-md font-bold uppercase tracking-wider">${project.clientName}</span>
                    </div>
                    <p class="text-sm text-slate-400 leading-relaxed">${project.desc}</p>
                    <div class="text-xs text-slate-500 mt-2">
                        <strong class="text-slate-400">Stack:</strong> <span class="font-mono text-slate-300">${project.skills}</span>
                    </div>
                </div>
                <div class="flex sm:flex-col items-end justify-between sm:justify-center gap-3 border-t sm:border-0 border-slate-800/60 pt-4 sm:pt-0">
                    <span class="text-lg font-black text-emerald-400">₹${project.budget.toLocaleString('en-IN')}</span>
                    ${interfaceActionBtn}
                </div>
            </div>
        `;
    });
}

function handlePostProject(event) {
    event.preventDefault();
    
    const newProj = {
        id: `PROJ-${Date.now().toString().slice(-3)}`,
        title: document.getElementById('projTitle').value,
        desc: document.getElementById('projDesc').value,
        skills: document.getElementById('projSkills').value,
        budget: parseInt(document.getElementById('projBudget').value) || 0,
        status: "open",
        clientName: state.currentUser ? state.currentUser.company : "Independent Corp Node",
        proposals: []
    };

    state.projects.unshift(newProj);
    document.getElementById('projectForm').reset();
    renderFeed();
    renderTelemetryMatrix();
}

// ==========================================
// INTERACTIVE PROPOSAL MODAL MODULE
// ==========================================
function openProposalModal(id, title, budget) {
    document.getElementById('modalProjectId').value = id;
    document.getElementById('modalProjectTitle').innerText = `Sync Frame Proposal: ${title}`;
    document.getElementById('modalProjectBudget').innerText = `Target Budget Frame: ₹${budget.toLocaleString('en-IN')}`;
    document.getElementById('proposalBid').value = budget;
    document.getElementById('proposalModal').classList.remove('hidden');
}

function closeProposalModal() {
    document.getElementById('proposalModal').classList.add('hidden');
    document.getElementById('proposalText').value = '';
}

function generateAIProposal() {
    const textSpace = document.getElementById('proposalText');
    const name = state.currentUser ? state.currentUser.name : "Aarav Sharma";
    const coreStack = state.currentUser ? state.currentUser.skills : "React, Python, LLMs";
    
    textSpace.value = `[AI System Generated Node Configuration]\nGreetings Liaison. Requesting allocation sync vector under name identity: ${name}. Core engine architecture framework fully verified via technical stack clusters: ${coreStack}. System is optimized for immediate integration testing into production pipelines with strict structural conformance parameters. Check current telemetry matrix data.`;
}

function submitProposal() {
    const projId = document.getElementById('modalProjectId').value;
    const pitch = document.getElementById('proposalText').value;
    const bidValue = document.getElementById('proposalBid').value;

    if(!pitch.trim()) {
        alert("Telemetry Alert: Execution vector pitch cannot be initiated empty.");
        return;
    }

    const targetProject = state.projects.find(p => p.id === projId);
    if(targetProject) {
        targetProject.proposals.push({
            freelancerName: state.currentUser ? state.currentUser.name : "Aarav Sharma",
            pitch: pitch,
            bid: parseInt(bidValue) || targetProject.budget
        });
    }

    closeProposalModal();
    renderFeed();
    renderTelemetryMatrix();
}

// ==========================================
// TELEMETRY MATRIX WITH DRILL-DOWN SUBTABLES
// ==========================================
function toggleTelemetryRow(projId) {
    const subTableElement = document.getElementById(`subrow-${projId}`);
    if (subTableElement) {
        subTableElement.classList.toggle('hidden');
    }
}

// Keep the previous renderTelemetryMatrix completely intact to ensure your execution sub-rows work perfectly
function renderTelemetryMatrix() {
    const dashboard = document.getElementById('dashboardContainer');
    let tableRows = '';

    state.projects.forEach(project => {
        const appCount = project.proposals.length;
        const highestBid = appCount > 0 ? Math.max(...project.proposals.map(p => p.bid)) : 0;
        
        tableRows += `
            <tr onclick="toggleTelemetryRow('${project.id}')" class="border-b border-slate-800/60 hover:bg-slate-800/30 text-sm text-slate-300 font-medium cursor-pointer transition">
                <td class="p-4 font-mono font-bold text-indigo-400">
                    <i class="fa-solid fa-caret-down text-[10px] mr-2 text-slate-500"></i>${project.id}
                </td>
                <td class="p-4 text-white font-semibold">${project.title}</td>
                <td class="p-4 font-mono">₹${project.budget.toLocaleString('en-IN')}</td>
                <td class="p-4">
                    <span class="px-3 py-1 rounded-lg text-xs font-bold ${appCount > 0 ? 'bg-purple-950/60 text-purple-300 border border-purple-900/50' : 'bg-slate-950/80 text-slate-500 border border-slate-800/80'}">
                        ${appCount} Applied
                    </span>
                </td>
                <td class="p-4 font-mono text-emerald-400">${highestBid > 0 ? '₹' + highestBid.toLocaleString('en-IN') : '--'}</td>
                <td class="p-4">
                    <span class="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 rounded-md bg-emerald-950/40 text-emerald-400 border border-emerald-900/50">
                        Sandbox Active
                    </span>
                </td>
            </tr>
        `;

        let proposalSubRows = '';
        if(project.proposals.length === 0) {
            proposalSubRows = `<p class="text-slate-500 italic text-xs p-3">Zero active bidding nodes packets currently tracking to this platform pipeline matrix.</p>`;
        } else {
            project.proposals.forEach(prop => {
                proposalSubRows += `
                    <div class="border-b border-slate-800/60 py-3 last:border-0 flex justify-between items-start gap-4 hover:bg-slate-900/40 px-3 rounded-lg transition">
                        <div class="text-sm">
                            <strong class="text-indigo-300 font-bold block mb-1">${prop.freelancerName}</strong>
                            <p class="text-slate-400 leading-relaxed text-xs">${prop.pitch}</p>
                        </div>
                        <span class="text-xs font-mono font-bold text-purple-300 whitespace-nowrap bg-purple-950/40 border border-purple-900/40 px-2.5 py-1 rounded-md shadow-inner">₹${prop.bid.toLocaleString('en-IN')}</span>
                    </div>
                `;
            });
        }

        tableRows += `
            <tr id="subrow-${project.id}" class="hidden bg-slate-950/60 border-b border-slate-800/80">
                <td colspan="6" class="p-5 bg-slate-950/40 border-l-2 border-indigo-500 shadow-inner">
                    <h5 class="text-xs font-black uppercase text-slate-500 tracking-wider mb-3"><i class="fa-solid fa-network-wired mr-2 text-indigo-400"></i> Decrypted Application Packets</h5>
                    <div class="max-h-60 overflow-y-auto pr-2 custom-scrollbar bg-slate-950/30 rounded-xl p-1 border border-slate-800/40">
                        ${proposalSubRows}
                    </div>
                </td>
            </tr>
        `;
    });

    dashboard.innerHTML = `
        <table class="w-full text-left border-collapse min-w-[700px]">
            <thead>
                <tr class="border-b border-slate-800/80 text-[11px] font-black uppercase text-slate-500 tracking-wider bg-slate-950/60">
                    <th class="p-4 rounded-tl-xl">Pipeline UID</th>
                    <th class="p-4">Contract Objective</th>
                    <th class="p-4">Base Budget</th>
                    <th class="p-4">Traffic Load</th>
                    <th class="p-4">Peak Bid Value</th>
                    <th class="p-4 rounded-tr-xl">Network Index</th>
                </tr>
            </thead>
            <tbody>
                ${tableRows}
            </tbody>
        </table>
    `;
}