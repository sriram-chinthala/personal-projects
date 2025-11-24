// ===============================================
// RTL Design Engineer Career Dashboard - CORRECTED app.js
// -> TRUE DATA PERSISTENCE (using localStorage)
// -> AI Diagnostics REMOVED/Disabled
// ===============================================

// Persistent storage key (Using localStorage for true persistence)
const STORAGE_KEY = 'rtl_dashboard_state_v2'; // Updated key for localStorage

const defaultAppData = {
  startDate: null,
  currentPhase: 0,
  applications: [],
  contacts: [],
  interviewLog: [],
  projects: [],
  skills: [],
  allTasks: [],
  studyLog: [],
  todayTasks: [],
  companies: [],
  interviewTopics: [],
  // Initialize phaseTasks with 8 empty phases. Will be populated by logic if needed.
  phaseTasks: Array(8).fill(null).map(() => ({completed: [], tasks: []})), 
  lastSaved: null
};

// ====================================================================
// CORE PERSISTENCE FUNCTIONS - Switched to localStorage
// ====================================================================

function loadAppData() {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    try {
      const saved = JSON.parse(stored);
      console.log('✅ Data loaded from localStorage');
      return saved;
    } catch (error) {
      console.error('❌ Data load failed from localStorage:', error);
    }
  }
  
  console.log('No saved data found, starting fresh with defaults');
  return JSON.parse(JSON.stringify(defaultAppData));
}

function saveAppData(newData) {
  try {
    newData.lastSaved = new Date().toISOString();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    window.appData = newData; // Update the global reference
    
    // console.log('✅ Data saved at', new Date().toLocaleTimeString());
    updateSaveIndicator();
    return true;
  } catch (error) {
    console.error('❌ Save failed:', error);
    return false;
  }
}

// Global data object loaded from local storage
window.appData = loadAppData();

// ====================================================================
// INITIALIZATION AND SETUP
// ====================================================================

// Initialize with sample companies if empty (preserved existing logic)
if (window.appData.companies.length === 0) {
  window.appData.companies = [
    {name: 'Intel', tier: 'Tier 1', type: 'Product', location: 'Bangalore', ctc: '₹20-35 LPA', hiring: 'High', priority: 1},
    {name: 'AMD', tier: 'Tier 1', type: 'Product', location: 'Bangalore', ctc: '₹18-30 LPA', hiring: 'Medium', priority: 1},
    {name: 'Qualcomm', tier: 'Tier 1', type: 'Product', location: 'Bangalore/Hyderabad', ctc: '₹20-32 LPA', hiring: 'High', priority: 1},
    {name: 'NVIDIA', tier: 'Tier 1', type: 'Product', location: 'Bangalore', ctc: '₹22-35 LPA', hiring: 'Low', priority: 1},
    {name: 'Broadcom', tier: 'Tier 1', type: 'Product', location: 'Bangalore', ctc: '₹18-28 LPA', hiring: 'Medium', priority: 1},
    {name: 'ARM', tier: 'Tier 1', type: 'Product', location: 'Bangalore', ctc: '₹17-26 LPA', hiring: 'Medium', priority: 1},
    {name: 'Synopsys', tier: 'Tier 1', type: 'EDA', location: 'Bangalore/Noida', ctc: '₹16-25 LPA', hiring: 'High', priority: 1},
    {name: 'Cadence', tier: 'Tier 1', type: 'EDA', location: 'Noida/Bangalore', ctc: '₹16-24 LPA', hiring: 'High', priority: 1},
    {name: 'Marvell', tier: 'Tier 2', type: 'Product', location: 'Pune', ctc: '₹12-20 LPA', hiring: 'High', priority: 2},
    {name: 'NXP', tier: 'Tier 2', type: 'Product', location: 'Bangalore', ctc: '₹11-18 LPA', hiring: 'Medium', priority: 2},
    {name: 'Microchip', tier: 'Tier 2', type: 'Product', location: 'Bangalore', ctc: '₹10-16 LPA', hiring: 'Medium', priority: 2},
    {name: 'Texas Instruments', tier: 'Tier 2', type: 'Product', location: 'Bangalore', ctc: '₹12-19 LPA', hiring: 'Medium', priority: 2},
    {name: 'Infineon', tier: 'Tier 2', type: 'Product', location: 'Bangalore', ctc: '₹10-17 LPA', hiring: 'Low', priority: 2},
    {name: 'STMicroelectronics', tier: 'Tier 2', type: 'Product', location: 'Noida', ctc: '₹9-15 LPA', hiring: 'Medium', priority: 2},
    {name: 'Tejas Networks', tier: 'Tier 3', type: 'Product', location: 'Bangalore', ctc: '₹7-12 LPA', hiring: 'High', priority: 3},
    {name: 'Saankhya Labs', tier: 'Tier 3', type: 'Product', location: 'Bangalore', ctc: '₹6-10 LPA', hiring: 'Medium', priority: 3},
    {name: 'Signalchip', tier: 'Tier 3', type: 'Product', location: 'Bangalore', ctc: '₹7-11 LPA', hiring: 'Medium', priority: 3},
    {name: 'Mindgrove', tier: 'Tier 3', type: 'Startup', location: 'Chennai', ctc: '₹8-14 LPA', hiring: 'High', priority: 3},
    {name: 'Ineda Systems', tier: 'Tier 3', type: 'Startup', location: 'Hyderabad', ctc: '₹6-10 LPA', hiring: 'Low', priority: 3},
    {name: 'Vayavya Labs', tier: 'Tier 3', type: 'Product', location: 'Pune', ctc: '₹6-9 LPA', hiring: 'Medium', priority: 3},
    {name: 'Wipro', tier: 'Tier 4', type: 'Service', location: 'Multiple', ctc: '₹4-7 LPA', hiring: 'High', priority: 4},
    {name: 'TCS', tier: 'Tier 4', type: 'Service', location: 'Multiple', ctc: '₹4-6 LPA', hiring: 'High', priority: 4},
    {name: 'HCL', tier: 'Tier 4', type: 'Service', location: 'Multiple', ctc: '₹4-7 LPA', hiring: 'High', priority: 4},
    {name: 'Tech Mahindra', tier: 'Tier 4', type: 'Service', location: 'Multiple', ctc: '₹4-6 LPA', hiring: 'High', priority: 4},
    {name: 'Cyient', tier: 'Tier 4', type: 'Service', location: 'Hyderabad', ctc: '₹5-8 LPA', hiring: 'High', priority: 4},
    {name: 'eInfochips', tier: 'Tier 4', type: 'Service', location: 'Ahmedabad', ctc: '₹5-8 LPA', hiring: 'Medium', priority: 4},
    {name: 'Tessolve', tier: 'Tier 4', type: 'Service', location: 'Bangalore', ctc: '₹5-9 LPA', hiring: 'High', priority: 4},
    {name: 'SmartPlay', tier: 'Tier 4', type: 'Service', location: 'Bangalore', ctc: '₹4-7 LPA', hiring: 'Medium', priority: 4}
  ];
  saveAppData(window.appData);
}

// Utility functions (preserved)
function escapeHtml(txt) {
  if(!txt) return '';
  return String(txt).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function formatDate(dt) {
  if(!dt) return '-';
  if(typeof dt === 'string') dt = new Date(dt);
  // Ensure consistent format for display
  return dt.toLocaleDateString('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit' });
}

document.addEventListener('DOMContentLoaded', () => {
  console.log('🚀 RTL Dashboard starting...');
  
  // Initialize UI components and render data
  initNavigation();
  renderJourneyBanner();
  renderPhaseTimeline();
  renderTodayTasks();
  renderTaskManager();
  renderSkillsTable();
  renderStudyLog();
  setTodayDate();
  renderProjectListGrouped();
  renderPortfolioHealth();
  renderCompaniesTable();
  renderApplicationsLog();
  renderNetworkingKanban();
  renderOutreachTemplates();
  renderNetworkingMetrics();
  setupInterviewContent(); // Calls renderInterviewTopics() and renderInterviewHistory()
  renderAnalyticsKpis();
  updateDashboard();
  setupAnalyticsContent();
  createSaveIndicator(); // Create the custom floating save indicator
  
  // Auto-save every 2 seconds
  setInterval(() => {
    saveAppData(window.appData);
  }, 2000);
  
  // Save before page unload
  window.addEventListener('beforeunload', () => {
    saveAppData(window.appData);
  });
  
  console.log('✅ Dashboard initialized with true persistent storage (localStorage)');
});

// All other functions are retained from the original app.js logic...

// ====================================================================
// RENDER FUNCTIONS (Your existing logic)
// ====================================================================

function initNavigation() {
  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(item => {
    item.addEventListener('click', () => {
      const section = item.dataset.section;
      navItems.forEach(n => n.classList.remove('active'));
      item.classList.add('active');
      document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active'));
      const sec = document.getElementById(`section-${section}`);
      if(sec) sec.classList.add('active');
      // Re-render specific modules when navigated to ensure fresh data
      if (section === 'skills') renderSkillsTable();
      if (section === 'applications') renderApplicationsLog();
      if (section === 'projects') renderProjectListGrouped();
      if (section === 'networking') renderNetworkingKanban();
      if (section === 'interview') setupInterviewContent();
      if (section === 'analytics') renderAnalyticsKpis();
    });
  });
}

function renderJourneyBanner() {
  const banner = document.getElementById('welcome-banner');
  const info = document.getElementById('journey-info');
  if (!banner || !info) return;
  if (!appData.startDate) {
    banner.style.display = 'block';
    info.style.display = 'none';
  } else {
    banner.style.display = 'none';
    info.style.display = 'block';
    const sd = new Date(appData.startDate);
    document.getElementById('display-start-date').textContent = formatDate(sd);
    const today = new Date();
    // Calculate elapsed days
    const elapsed = Math.max(0, Math.floor((today-sd)/(1000*60*60*24)));
    document.getElementById('display-days-elapsed').textContent = elapsed;
    // Calculate current week, capped at 13 since the plan is usually 12-16 weeks.
    document.getElementById('display-current-week').textContent = Math.min(13, Math.floor(elapsed/7) + 1);
  }
}

function setStartDate() {
  const dt = document.getElementById('journey-start-date').value;
  if (!dt) { alert('Please select a start date.'); return; }
  appData.startDate = dt;
  saveAppData(appData);
  renderJourneyBanner();
  renderPhaseTimeline();
  updateDashboard();
}

function changeStartDate() {
  appData.startDate = null;
  saveAppData(appData);
  renderJourneyBanner();
}


function updateCurrentPhase() {
  const radios = document.getElementsByName('currentPhase');
  for(let i=0;i<radios.length;i++) {
    if(radios[i].checked) {
      appData.currentPhase = Number(radios[i].value);
      saveAppData(appData);
      renderPhaseTimeline();
      updateDashboard();
      break;
    }
  }
}

function renderPhaseTimeline() {
  const container = document.getElementById('phase-timeline-container');
  if(!container) return;
  const phases = [
    {name:'Immediate Checklist', duration:'4h'},
    {name:'Foundation', duration:'Wks 1-4'},
    {name:'Skill Consolidation', duration:'Wks 5-12'},
    {name:'Portfolio & Branding', duration:'Wks 4-12'},
    {name:'Networking', duration:'Ongoing'},
    {name:'Applications', duration:'Ongoing'},
    {name:'Gap Correction', duration:'Continuous'},
    {name:'Final Sprint', duration:'60d'}
  ];
  let html = `<div style='display:flex;gap:6px;flex-wrap:wrap;overflow-x:auto;margin-bottom:16px'>`;
  phases.forEach((ph, i) => {
    const phaseStatus = i < appData.currentPhase ? 'done' : (i === appData.currentPhase ? 'active' : 'pending');
    html += `<div class="timeline-phase ${phaseStatus}" style="cursor:pointer;min-width:120px" onclick="expandPhaseDetail(${i})">`;
    html += `<div class="phase-marker">${i}</div><div class="phase-name">${escapeHtml(ph.name)}</div><div class="phase-weeks">${ph.duration}</div>`;
    html += `<div style="font-size:13px;color:var(--color-text-secondary);">${phaseStatus==='done'?'✓ Done':phaseStatus==='active'?'▶ Active':'○ Pending'}</div>`;
    html += `<div style="margin-top:4px"><span id="phase-progress-${i}"></span></div>`;
    html += '</div>';
  });
  html += '</div><div id="phase-details-expand" style="margin-top:12px"></div>';
  container.innerHTML = html;
  renderPhaseProgressBars();
}

function renderPhaseProgressBars() {
  for(let i=0; i<8; i++) {
    const el = document.getElementById(`phase-progress-${i}`);
    if(el) el.innerHTML = renderPhaseBar(i);
  }
}

function renderPhaseBar(i) {
  const done = appData.phaseTasks[i].completed.length;
  const total = appData.phaseTasks[i].tasks.length || 1;
  const pct = Math.round((done/total)*100);
  return `<div style='background:var(--color-bg-2);border-radius:6px;width:90px;height:7px;overflow:hidden;display:inline-block;vertical-align:middle;'><div style='height:7px;background:var(--color-primary);width:${pct}%;'></div></div> <span style='font-size:12px;'>${pct}%</span>`;
}

function expandPhaseDetail(i) {
  // ENHANCED RTL DATA: Dynamic, goal-aligned tasks
  const phaseData = [
    {
      name: 'Immediate Checklist (4 hours)', 
      tasks: ['Create 1-page LaTeX resume', 'Clean up GitHub profile (Pin best repos)', 'Create "Job Search" Excel tracker', 'Setup EDA Tools (Vivado/Quartus)', 'Join 5 VLSI Groups on LinkedIn']
    },
    {
      name: 'Phase 1: Foundation (Weeks 1-4)', 
      tasks: ['Refresh Digital Logic (Morris Mano)', 'Complete 30 HDLBits problems', 'Master Verilog Blocking vs Non-Blocking', 'Design & Sim: 4-bit Counter', 'Design & Sim: Traffic Light Controller FSM', 'List top 50 target companies (Tier 1-3)']
    },
    {
      name: 'Phase 2: Skill Consolidation (Weeks 5-12)', 
      focus: ['SystemVerilog', 'Verification', 'Protocols'],
      tasks: ['Study Cummings CDC Paper (Cliff Cummings)', 'Design Sync & Async FIFO', 'Write Self-Checking Testbench', 'Learn AXI-Lite Protocol basics', 'Understand Valid/Ready Handshake', 'Synthesize FIFO & Check Timing Reports']
    },
    {
      name: 'Phase 3: Portfolio & Branding (Parallel)', 
      tasks: ['Record 90s Loom video for FIFO Project', 'Write "STAR" format descriptions for projects', 'Create Block Diagrams (Draw.io) for READMEs', 'Host Portfolio on GitHub Pages', 'Get Resume reviewed by 3 seniors']
    },
    {
      name: 'Phase 4: Networking (Ongoing)', 
      tasks: ['Send 5 personalized connection requests/day', 'Comment on 3 "Verification" posts/week', 'Setup Coffee Chat with 1 Alumni', 'Ask for Referral (Tier-2 Companies)', 'Draft "Cold Email" template for HR']
    },
    {
      name: 'Phase 5: Applications (Ongoing)', 
      tasks: ['Apply to 3 Tier-3 companies (Safe bets)', 'Apply to 2 Tier-2 companies (Target)', 'Track Application Status weekly', 'Customize Resume Headline for each role', 'Follow up on applications > 2 weeks old']
    },
    {
      name: 'Phase 6: Gap Correction (Continuous)', 
      tasks: ['Analyze rejected interviews (Weak spots?)', 'Re-study Setup/Hold time violations', 'Improve Scripting (Tcl/Python) skills', 'Mock Interview with peer (weekly)']
    },
    {
      name: 'Phase 7: Final 60-Day Sprint', 
      tasks: ['Re-apply to Tier-1s (if skilled enough)', 'Daily Mock Interviews', 'Negotiation Strategy Prep', 'Accept Offer & Sign']
    }
  ][i];
  
  // Initialize tasks if empty (First run only)
  if((!appData.phaseTasks[i].tasks || appData.phaseTasks[i].tasks.length === 0) && phaseData.tasks) {
    appData.phaseTasks[i].tasks = phaseData.tasks;
    saveAppData(appData);
  }
  
  // RENDER UI
  let html = `<div class='card' style='background:var(--color-bg-${(i%8)+1}); border-left: 5px solid var(--color-primary);'>
    <div class='card__body'>
      <div style="display:flex; justify-content:space-between; align-items:start;">
        <h3 style="margin-top:0;">${phaseData.name}</h3>
        ${appData.currentPhase === i 
          ? '<span class="status status--success">✅ Active Phase</span>' 
          : `<button class="btn btn--primary btn--sm" onclick="setPhaseAsCurrent(${i})">📍 Set as Current Phase</button>`
        }
      </div>`;

  // Focus Areas (Visual Guide)
  if (phaseData.focus) {
    html += `<div style='margin-top:12px; background:rgba(255,255,255,0.5); padding:8px; border-radius:6px;'>
      <b>🎯 Key Focus:</b> <span style="color:var(--color-text-secondary);">${phaseData.focus.join(' • ')}</span>
    </div>`;
  }

  // Task List
  const tasks = appData.phaseTasks[i].tasks;
  if (tasks && tasks.length) {
    html += `<div style='margin-top:16px;'>
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <b>Phase Tasks (${appData.phaseTasks[i].completed.length}/${tasks.length})</b>
        <button class="btn btn--secondary btn--sm" style="padding:2px 8px; font-size:11px;" onclick="addPhaseTask(${i})">+ Add Task</button>
      </div>`;
      
    tasks.forEach((t,idx) => {
      const checked = appData.phaseTasks[i].completed.includes(idx);
      html += `<label style='display:flex;align-items:flex-start;gap:10px;margin:8px 0; cursor:pointer; padding:4px; border-radius:4px; transition:background 0.2s;' onmouseover="this.style.background='rgba(0,0,0,0.03)'" onmouseout="this.style.background='transparent'">
        <input type='checkbox' ${checked?'checked':''} onchange='togglePhaseTask(${i},${idx})' style="width:16px; height:16px; margin-top:2px;"/>
        <span style="${checked?'text-decoration:line-through; opacity:0.6; color:var(--color-text-secondary)':''}">${escapeHtml(t)}</span>
      </label>`;
    });
    html += `</div>`;
  } else {
     html += `<div style='margin-top:16px;'><button class="btn btn--secondary btn--sm" onclick="addPhaseTask(${i})">+ Add Your First Task</button></div>`;
  }

  // NEW SECTION: Dynamic Completed Log for this Phase
  // Filters the main database for tasks linked to this phase
  if (!appData.allTasks) appData.allTasks = [];
  const phaseCompletedTasks = appData.allTasks.filter(t => t.phaseIdx === i && t.done);
  
  if (phaseCompletedTasks.length > 0) {
    html += `<div style='margin-top:16px; background:var(--color-bg-3); padding:10px; border-radius:6px;'>
      <b style="color:var(--color-success);">✅ Completed in Phase ${i}:</b>
      <ul style="margin:8px 0 0 20px; font-size:13px;">
        ${phaseCompletedTasks.map(t => `
          <li>
            ${escapeHtml(t.text)} 
            <span style="color:var(--color-text-secondary); font-size:11px;">(${t.date})</span>
          </li>
        `).join('')}
      </ul>
    </div>`;
  } else {
    html += `<div style='margin-top:16px; font-size:12px; color:var(--color-text-secondary);'>
      <i>No daily tasks completed for this phase yet. Use the Task Manager to add and complete tasks.</i>
    </div>`;
  }
  
  // Footer Actions
  html += `<div style='margin-top:20px; border-top:1px solid rgba(0,0,0,0.1); padding-top:12px; display:flex; gap:8px;'>
    <button class='btn btn--outline btn--sm' onclick='showEditPhaseTasks(${i})'>📝 Edit All Tasks</button>
  </div>`;
  
  html += `</div></div>`;
  document.getElementById('phase-details-expand').innerHTML = html;
}

function showEditPhaseTasks(i) {
  const tasks = prompt('Edit tasks (comma separated):', appData.phaseTasks[i].tasks.join(', '));
  if(typeof tasks === 'string') {
    appData.phaseTasks[i].tasks = tasks.split(',').map(t=>t.trim()).filter(Boolean);
    appData.phaseTasks[i].completed = [];
    saveAppData(appData);
    renderPhaseTimeline();
    expandPhaseDetail(i);
  }
}

function togglePhaseTask(i, idx) {
  let c = appData.phaseTasks[i].completed;
  if(c.includes(idx)) {
    c = c.filter(x=>x!==idx);
  } else {
    c.push(idx);
  }
  appData.phaseTasks[i].completed = c;
  saveAppData(appData);
  renderPhaseTimeline();
  expandPhaseDetail(i);
}

function setTodayDate() {
  const el = document.getElementById('today-date');
  if(el) el.textContent = (new Date()).toLocaleDateString('en-CA');
}

function renderTodayTasks() {
  setTodayDate();
  const c = document.getElementById('today-tasks');
  if (!c) return;
  if (appData.todayTasks.length === 0) {
    c.innerHTML = '<div style="color:var(--color-text-secondary);">No tasks for today. Click "+ Add Task" to start.</div>';
    return;
  }
  c.innerHTML = appData.todayTasks.map((t, i) => `<div style='display:flex;align-items:center;gap:8px;margin-bottom:8px;'><input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTask(${i})"/><span style="flex:1;${t.done?'text-decoration:line-through;':''}">${escapeHtml(t.text)}</span><button class='btn btn--outline btn--sm' onclick='editTask(${i})'>Edit</button><button class='btn btn--secondary btn--sm' onclick='deleteTask(${i})'>Delete</button></div>`).join('');
}

function showAddTaskForm() {
  const taskText = prompt('What task do you want to add for today?');
  if (taskText && taskText.trim()) {
    // 1. Add to Today's View
    appData.todayTasks.push({ text: taskText, done: false });
    
    // 2. INTELLIGENT SYNC: Auto-add to Current Phase
    const currentP = appData.currentPhase;
    // Check if task already exists in phase to avoid duplicates
    if (!appData.phaseTasks[currentP].tasks.includes(taskText)) {
      appData.phaseTasks[currentP].tasks.push(taskText);
      // Optional: Mark it as NOT done in the phase list yet
      // (User checks it off in phase list when they want to track long-term completion)
    }

    saveAppData(appData);
    renderTodayTasks();
    // Re-render timeline if it's open to show the new task immediately
    renderPhaseTimeline(); 
    const expandedDiv = document.getElementById('phase-details-expand');
    if(expandedDiv && expandedDiv.innerHTML !== "") {
        expandPhaseDetail(currentP);
    }
  }
}

// NEW FUNCTION: Add a task directly to a specific phase
function addPhaseTask(phaseIdx) {
  const taskText = prompt(`Add new task to Phase ${phaseIdx}:`);
  if (taskText && taskText.trim()) {
    appData.phaseTasks[phaseIdx].tasks.push(taskText);
    saveAppData(appData);
    // Refresh the view
    expandPhaseDetail(phaseIdx);
    renderPhaseTimeline();
  }
}
// Expose to window
window.addPhaseTask = addPhaseTask;

function editTask(i) {
  const t = appData.todayTasks[i];
  const nt = prompt('Edit task:', t.text);
  if (nt && nt.trim()) {
    t.text = nt;
    saveAppData(appData);
    renderTodayTasks();
  }
}

function deleteTask(i) {
  if (confirm('Delete this task?')) {
    appData.todayTasks.splice(i, 1);
    saveAppData(appData);
    renderTodayTasks();
  }
}

function toggleTask(i) {
  appData.todayTasks[i].done = !appData.todayTasks[i].done;
  saveAppData(appData);
  renderTodayTasks();
}

function renderSkillsTable() {
  const tbody = document.getElementById('skills-table');
  const learningWeeksContainer = document.getElementById('learning-weeks');
  
  if (learningWeeksContainer) {
    // UPDATED DATA: Derived from your Resume Analysis HTML
    // Focus: Closing the Verification (15%) and STA Gap
    const learningModules = [
      { 
        title: 'Month 1: Verification Deep Dive', 
        subtitle: 'Close the 15% Skill Gap',
        color: 'var(--color-bg-4)', // Red tint (Critical)
        icon: '✅',
        topics: ['SystemVerilog Classes', 'Self-Checking Testbenches', 'SVA (Assertions)', 'Randomization'], 
        insight: '<b>🚫 Stop Manually Checking Waveforms.</b> Write logic that prints "TEST PASSED" automatically. Recruiters hate manual verification.' 
      },
      { 
        title: 'Month 2: Timing & Constraints', 
        subtitle: 'From Student to Engineer',
        color: 'var(--color-bg-5)', // Purple tint
        icon: '⏱️',
        topics: ['.xdc Constraints', 'Setup/Hold Analysis', 'Fixing WNS (Slack)', 'Clock Domain Crossing'], 
        insight: '<b>⚡ Break Your Timing.</b> Set clock to 500MHz. Watch it fail. Fix logic levels. This is real engineering.' 
      },
      { 
        title: 'Month 3: Automation & Deploy', 
        subtitle: 'Professional Workflow',
        color: 'var(--color-bg-3)', // Green tint
        icon: '🖱️',
        topics: ['Tcl Scripting', 'Makefiles', 'Linux Environment', 'Git Workflow'], 
        insight: '<b>🚫 Stop GUI Clicking.</b> Amateurs click buttons. Pros write Tcl scripts to run implementation. Put scripts on GitHub.' 
      }
    ];

    // UPDATED UI: Compact Grid Layout (3 Columns)
    learningWeeksContainer.innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 16px;">
        ${learningModules.map(mod => `
          <div class="card" style="background: white; border: 1px solid var(--color-border); height: 100%; display: flex; flex-direction: column;">
            
            <div style="padding: 12px 16px; background: ${mod.color}; border-bottom: 1px solid rgba(0,0,0,0.05); display: flex; justify-content: space-between; align-items: center;">
              <div>
                <h4 style="margin:0; font-size: 15px;">${mod.title}</h4>
                <div style="font-size: 11px; opacity: 0.8;">${mod.subtitle}</div>
              </div>
              <div style="font-size: 20px;">${mod.icon}</div>
            </div>

            <div class="card__body" style="padding: 12px 16px; flex: 1;">
              <ul style="margin: 0 0 12px 20px; font-size: 13px; color: var(--color-text); line-height: 1.6;">
                ${mod.topics.map(t => `<li>${t}</li>`).join('')}
              </ul>
              
              <div style="background: var(--color-bg-1); padding: 8px 12px; border-radius: 6px; border-left: 3px solid var(--color-secondary);">
                <p style="font-size: 11px; margin: 0; color: var(--color-text-secondary); line-height: 1.4;">
                  ${mod.insight}
                </p>
              </div>
            </div>

          </div>
        `).join('')}
      </div>
      
      <div style="margin-top: 16px; padding: 12px; background: var(--color-bg-2); border-radius: 8px; display: flex; align-items: center; justify-content: space-around; flex-wrap: wrap; gap: 12px;">
         <div style="text-align: center;">
           <div style="font-size: 11px; color: var(--color-text-secondary);">DESIGN SKILL</div>
           <div style="font-size: 18px; font-weight: bold; color: var(--color-success);">80%</div>
         </div>
         <div style="height: 30px; width: 1px; background: var(--color-border);"></div>
         <div style="text-align: center;">
           <div style="font-size: 11px; color: var(--color-text-secondary);">VERIFICATION GAP</div>
           <div style="font-size: 18px; font-weight: bold; color: var(--color-error);">15%</div>
         </div>
         <div style="height: 30px; width: 1px; background: var(--color-border);"></div>
         <div style="text-align: center;">
           <div style="font-size: 11px; color: var(--color-text-secondary);">STATUS</div>
           <div style="font-size: 12px; font-weight: bold; background: var(--color-error); color: white; padding: 2px 8px; border-radius: 10px;">ACTION REQUIRED</div>
         </div>
      </div>
    `;
  }

  // ... (Keep the rest of the existing skills table logic below) ...
  if(!tbody) return;
  if(appData.skills.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align: center; color: var(--color-text-secondary);">No skills added yet. Click "Add Skill" or "Import Standard Skills" to begin.</td></tr>';
    return;
  }
  tbody.innerHTML = appData.skills.map((skill, i) => {
    const statusHtml = renderSkillStatus(skill.current, skill.target);
    return `<tr><td><b>${escapeHtml(skill.name)}</b></td><td>${escapeHtml(skill.category)}</td><td>${skill.current}</td><td>${skill.target}</td><td>${skill.lastPracticed ? formatDate(skill.lastPracticed) : '-'}</td><td>${statusHtml}</td><td><button class='btn btn--outline btn--sm' onclick='editSkill(${i})'>Edit</button> <button class='btn btn--secondary btn--sm' onclick='deleteSkill(${i})'>Delete</button></td></tr>`;
  }).join('');
}

function renderSkillStatus(current, target) {
  if(current >= target) return '<span style="color:var(--color-success)">Reached</span>';
  if(target-current >= 3) return '<span style="color:var(--color-error)">Critical</span>';
  if(target-current === 2) return '<span style="color:var(--color-warning)">Gap</span>';
  return '<span style="color:var(--color-info)">Improving</span>';
}

function showAddSkillForm() {
  const name = prompt('Skill name:');
  if(!name) return;
  const category = prompt('Category:');
  if(!category) return;
  const current = parseInt(prompt('Current level (1-5):'),10)||1;
  const target = parseInt(prompt('Target level (1-5):'),10)||current+1;
  const today = new Date().toISOString().split('T')[0];
  appData.skills.push({name, category, current, target, lastPracticed: today});
  saveAppData(appData);
  renderSkillsTable();
}

function editSkill(i) {
  const skill = appData.skills[i];
  const name = prompt('Skill name:', skill.name);
  if(!name) return;
  const category = prompt('Category:', skill.category);
  if(!category) return;
  const current = parseInt(prompt('Current level (1-5):', skill.current),10)||skill.current;
  const target = parseInt(prompt('Target level (1-5):', skill.target),10)||skill.target;
  skill.name = name;
  skill.category = category;
  skill.current = current;
  skill.target = target;
  skill.lastPracticed = new Date().toISOString().split('T')[0];
  saveAppData(appData);
  renderSkillsTable();
}

function deleteSkill(i) {
  if(confirm('Are you sure you want to delete this skill?')) {
    appData.skills.splice(i,1);
    saveAppData(appData);
    renderSkillsTable();
  }
}

function importStandardSkills() {
  const standard = [
    { name: 'Blocking vs Non-blocking', category: 'Verilog', target: 5 },
    { name: 'Setup/Hold Time', category: 'Digital Design', target: 4 },
    { name: 'FSM Design', category: 'Digital Design', target: 5 },
    { name: 'CDC Techniques', category: 'Advanced RTL', target: 3 },
    { name: 'SystemVerilog Basics', category: 'SystemVerilog', target: 4 },
    { name: 'Testbench Writing', category: 'Verification', target: 4 },
    { name: 'Timing Constraints', category: 'Synthesis', target: 3 },
    { name: 'FPGA Tool Flow', category: 'Tools', target: 4 }
  ];
  const today = new Date().toISOString().split('T')[0];
  standard.forEach(s => {
    if(!appData.skills.some(ex => ex.name === s.name)) {
      appData.skills.push({ ...s, current: 1, lastPracticed: today });
    }
  });
  saveAppData(appData);
  renderSkillsTable();
}

function renderStudyLog() {
  const tb = document.getElementById('study-log-table');
  if(!tb) return;
  if(!appData.studyLog.length) {
    tb.innerHTML = '<tr><td colspan="5" style="text-align:center; color:var(--color-text-secondary);">No study sessions logged yet.</td></tr>';
    return;
  }
  // Sort descending by date
  const sortedLog = [...appData.studyLog].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  tb.innerHTML = sortedLog.map((log,i)=>`<tr><td>${formatDate(log.date)}</td><td>${escapeHtml(log.topic)}</td><td>${log.hours}</td><td>${escapeHtml(log.notes)}</td><td><button class='btn btn--outline btn--sm' onclick='editStudyLog(${i})'>Edit</button> <button class='btn btn--secondary btn--sm' onclick='deleteStudyLog(${i})'>Delete</button></td></tr>`).join('');
}

function showLogStudyForm() {
  const date = prompt('Study date (YYYY-MM-DD):', (new Date()).toISOString().split('T')[0]);
  if(!date) return;
  const topic = prompt('Topic:');
  if(!topic) return;
  const hours = parseFloat(prompt('Hours:','1'))||1;
  const notes = prompt('What you studied:') || '';
  appData.studyLog.push({ date, topic, hours, notes });
  saveAppData(appData);
  renderStudyLog();
  updateDashboard();
}

function editStudyLog(i) {
  const l = appData.studyLog[i];
  const date = prompt('Edit date:', l.date)||l.date;
  const topic = prompt('Edit topic:', l.topic)||l.topic;
  const hours = parseFloat(prompt('Edit hours:', l.hours))||l.hours;
  const notes = prompt('Edit notes:', l.notes)||l.notes;
  Object.assign(l, {date, topic, hours, notes});
  saveAppData(appData);
  renderStudyLog();
  updateDashboard();
}

function deleteStudyLog(i) {
  if(confirm('Delete this study log?')) {
    appData.studyLog.splice(i,1);
    saveAppData(appData);
    renderStudyLog();
    updateDashboard();
  }
}

function renderProjectListGrouped() {
    const el = document.getElementById('project-list-grouped');
    if (!el) return;

    // FIX: Changed 'color' to use SOLID colors instead of transparent background variables
    const stages = [
        { name: '4. Published', status: 4, color: 'var(--color-success)' },       // Solid Green/Teal
        { name: '3. Documenting', status: 3, color: 'var(--color-text)' },        // Solid Black/White (High Contrast)
        { name: '2. Testing', status: 2, color: 'var(--color-warning)' },         // Solid Orange
        { name: '1. In Progress', status: 1, color: 'var(--color-primary)' },     // Solid Teal/Blue
        { name: '0. Backlog', status: 0, color: 'var(--color-text-secondary)' }   // Solid Gray
    ].reverse();

    let html = '';
    stages.forEach((stage) => {
        const projectsInStage = appData.projects.filter(p => p.status === stage.status);
        const total = projectsInStage.length;

        if (total === 0 && stage.status !== 0) return;

        html += `
            <div class="card" style="margin-bottom: 12px; border-left: 4px solid ${stage.color}; border-radius: 6px;">
                <div class="card__body" onclick="toggleProjectsList(${stage.status})" style="cursor: pointer; padding: 8px 12px; display: flex; justify-content: space-between; align-items: center; background: rgba(0,0,0,0.02);">
                    <h4 style="color: ${stage.color}; margin: 0; font-size: 14px; font-weight: 600;">
                        ${stage.name} <span style="color:var(--color-text-secondary); font-weight:normal; font-size: 13px;">(${total})</span>
                    </h4>
                    <span id="arrow-${stage.status}" style="font-size: 12px; color: var(--color-text-secondary);">▼</span>
                </div>
                
                <div id="projects-list-${stage.status}" style="display: block;">
                    <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                        <tbody>
                        ${projectsInStage.map((p) => {
                            const globalIndex = appData.projects.findIndex(item => item.name === p.name && item.status === p.status);
                            return `
                                <tr style="border-top: 1px solid var(--color-border);">
                                    <td style="padding: 6px 12px; font-weight: 500;">
                                        ${escapeHtml(p.name)}
                                    </td>
                                    
                                    <td style="padding: 6px 12px; width: 100px;">
                                        <span style="font-size: 11px; background: var(--color-bg-2); padding: 2px 6px; border-radius: 4px; color: var(--color-text);">
                                            ${p.difficulty || 'Med'}
                                        </span>
                                    </td>
                                    
                                    <td style="padding: 6px 12px; width: 120px;">
                                        <div style="display:flex; align-items:center; gap:8px;">
                                            <div style="background:var(--color-border); width:60px; height:4px; border-radius:2px; overflow:hidden;">
                                                <div style="background:${stage.color}; width:${p.progress}%; height:100%;"></div>
                                            </div>
                                            <span style="font-size:11px; color:var(--color-text-secondary);">${p.progress}%</span>
                                        </div>
                                    </td>
                                    
                                    <td style="padding: 6px 12px; text-align: right; width: 140px;">
                                        <button class="btn btn--outline btn--sm" style="padding: 2px 8px; font-size: 11px; height: 24px; line-height: 1;" onclick="showEditProjectForm(${globalIndex})">Edit</button>
                                        <button class="btn btn--outline btn--sm" style="padding: 2px 8px; font-size: 11px; height: 24px; line-height: 1; margin-left: 4px; color: var(--color-error); border-color: rgba(var(--color-error-rgb), 0.3);" onclick="deleteProject(${globalIndex})">Del</button>
                                        <button class="btn btn--secondary btn--sm" style="padding: 2px 8px; font-size: 11px; height: 24px; line-height: 1; margin-left: 4px;" onclick="moveProjectStage(${globalIndex}, ${p.status + 1})">Move ▶</button>
                                    </td>
                                </tr>
                            `;
                        }).join('')}
                        ${total === 0 ? '<tr><td colspan="4" style="padding: 8px 12px; font-style: italic; color: var(--color-text-secondary); font-size: 12px;">No projects in this stage.</td></tr>' : ''}
                        </tbody>
                    </table>
                </div>
            </div>
        `;
    });

    el.innerHTML = html;
}

// Helper function to toggle visibility of a stage list
function toggleProjectsList(status) {
    const list = document.getElementById(`projects-list-${status}`);
    const arrow = document.getElementById(`arrow-${status}`);
    if (list && arrow) {
        if (list.style.display === 'none') {
            list.style.display = 'block';
            arrow.textContent = '▼';
        } else {
            list.style.display = 'none';
            arrow.textContent = '▶';
        }
    }
}

// Function to move project to the next stage
function moveProjectStage(index, nextStatus) {
    if (index < 0 || index >= appData.projects.length) return;
    
    const newStatus = Math.min(nextStatus, 4);

    if (newStatus === 4 && (!appData.projects[index].hasTestbench || !appData.projects[index].hasDocumentation)) {
        if (!confirm("Are you sure you want to mark this project as PUBLISHED? It seems to be missing Testbenches or Documentation.")) {
            return;
        }
    }
    
    appData.projects[index].status = newStatus;
    saveAppData(appData);
    renderProjectListGrouped();
    renderPortfolioHealth();
    updateDashboard();
}

// Edit project function
function showEditProjectForm(i) {
    const p = appData.projects[i];
    
    const newName = prompt('Edit Project Name:', p.name);
    if (!newName) return;
    
    const newStatus = parseInt(prompt(`Current Status: ${p.status}. Enter new status (0-4):`, p.status), 10);
    const newProgress = parseInt(prompt(`Current Progress: ${p.progress}%. Enter new progress (0-100):`, p.progress), 10);
    const hasTB = confirm(`Project has Testbench/Verification? OK=Yes, Cancel=No (Current: ${p.hasTestbench})`);
    const hasDocs = confirm(`Project has full Documentation/README? OK=Yes, Cancel=No (Current: ${p.hasDocumentation})`);

    p.name = newName;
    p.status = Math.min(Math.max(0, newStatus), 4);
    p.progress = Math.min(Math.max(0, newProgress), 100);
    p.hasTestbench = hasTB;
    p.hasDocumentation = hasDocs;

    saveAppData(appData);
    renderProjectListGrouped();
    renderPortfolioHealth();
    updateDashboard();
}

// Function to delete a project
function deleteProject(i) {
    if (i < 0 || i >= appData.projects.length) {
        alert('Invalid project index');
        return;
    }
    
    const projectName = appData.projects[i].name;
    
    if (confirm(`Delete project "${projectName}" permanently? This cannot be undone.`)) {
        appData.projects.splice(i, 1);
        saveAppData(appData);
        renderProjectListGrouped();
        renderPortfolioHealth();
        updateDashboard();
        alert(`Project "${projectName}" deleted successfully.`);
    }
}


function addProjectToColumn(colIdx) {
  const name = prompt('Project name:');
  if(!name) return;
  const difficulty = prompt('Difficulty (Beginner/Intermediate/Advanced):', 'Intermediate');
  const domain = prompt('Domain:', 'FSM');
  const today = (new Date()).toISOString().split('T')[0];
  appData.projects.push({name, difficulty, domain, status:colIdx, progress:0, startDate:today, tasks:[], githubUrl:'', hasTestbench:false, hasDocumentation:false});
  saveAppData(appData);
  renderProjectListGrouped();
  renderPortfolioHealth();
  updateDashboard();
}

function viewProjectDetail(i) {
  const p = appData.projects[i];
  alert(`PROJECT DETAIL:\nName: ${p.name}\nDifficulty: ${p.difficulty}\nProgress: ${p.progress}%\n\nIn a full implementation, this would show detailed edit form with:\n- Design checklist\n- Verification checklist\n- Synthesis checklist\n- Documentation checklist\n- GitHub URL\n- Move to next stage button`);
}

function showAddProjectForm() {
  addProjectToColumn(0);
}

function renderPortfolioHealth() {
  const el = document.getElementById('portfolio-health');
  if (!el) return;
  const total = appData.projects.length;
  const published = appData.projects.filter(p=>p.status===4).length;
  // Simplified logic for health calculation (as fields aren't truly tracked in this version)
  const healthPct = total ? Math.round(((published*2 + published + published)/(total*4))*100) : 0;
  el.innerHTML = `<div style='font-size: 17px;'><b>Total Projects:</b> ${total} &nbsp;|&nbsp; <b>Published:</b> ${published} &nbsp;|&nbsp; <b>Testbenches (Simulated):</b> ${published} &nbsp;|&nbsp; <b>Documented:</b> ${published}<br><b>Portfolio Health:</b> ${healthPct}% ${healthPct>=60?'🟢':healthPct>=40?'🟡':'🔴'}</div><div style='margin-top:6px;font-size:14px;'>Action: Complete and document your projects.</div>`;
}

function renderCompaniesTable() {
  const tbody = document.getElementById('companies-tbody');
  if (!tbody) return;
  if(!appData.companies.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--color-text-secondary);">No companies added yet. Import sample companies or add manually.</td></tr>';
    return;
  }
  tbody.innerHTML = appData.companies.map((c,i) => `<tr><td>${escapeHtml(c.name)}</td><td>${c.tier}</td><td>${escapeHtml(c.type)}</td><td>${escapeHtml(c.location)}</td><td>${escapeHtml(c.ctc)}</td><td>${escapeHtml(c.hiring||'-')}</td><td>${c.priority}</td><td><button class='btn btn--primary btn--sm' onclick='applyToCompany(${i})'>Apply</button></td></tr>`).join('');
}

function applyToCompany(i) {
  const c = appData.companies[i];
  const role = prompt('Role title:', 'RTL Design Engineer');
  if(!role) return;
  const today = (new Date()).toISOString().split('T')[0];
  appData.applications.push({date:today, company:c.name, role, channel:'Direct', status:'Applied', response:'', notes:''});
  saveAppData(appData);
  renderApplicationsLog();
  updateDashboard();
  alert(`Application to ${c.name} logged.`);
}

function renderApplicationsLog() {
  const tbody = document.getElementById('applications-tbody');
  if (!tbody) return;
  if(!appData.applications.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--color-text-secondary);">No applications logged yet. Click "+ Add Application" to start.</td></tr>';
    return;
  }
  // Sort descending by date
  const sortedApplications = [...appData.applications].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  tbody.innerHTML = sortedApplications.map((a, i) => `<tr><td>${formatDate(a.date)}</td><td>${escapeHtml(a.company)}</td><td>${escapeHtml(a.role)}</td><td>${escapeHtml(a.channel)}</td><td>${escapeHtml(a.status)}</td><td>${escapeHtml(a.response||'-')}</td><td><button class='btn btn--secondary btn--sm' onclick='editApplication(${i})'>Edit</button> <button class='btn btn--outline btn--sm' onclick='deleteApplication(${i})'>Delete</button></td></tr>`).join('');
}

function showAddApplicationForm() {
  const date = prompt('Date applied (YYYY-MM-DD):', (new Date()).toISOString().split('T')[0]);
  if(!date) return;
  const company = prompt('Company name:');
  if(!company) return;
  const role = prompt('Role title:');
  if(!role) return;
  const channel = prompt('Channel (Direct/LinkedIn/Referral/Email):', 'Direct');
  appData.applications.push({date, company, role, channel, status:'Applied', response:'', notes:''});
  saveAppData(appData);
  renderApplicationsLog();
  updateDashboard();
}

function editApplication(i) {
  const a = appData.applications[i];
  const status = prompt('Status (Applied/Screened/Interview Scheduled/Rejected/Offer):', a.status);
  if(status) {
    a.status=status;
    saveAppData(appData);
    renderApplicationsLog();
    updateDashboard();
  }
}

function deleteApplication(i) {
  if(confirm('Delete this application?')) {
    appData.applications.splice(i,1);
    saveAppData(appData);
    renderApplicationsLog();
    updateDashboard();
  }
}

function renderNetworkingKanban() {
  const el = document.getElementById('networking-kanban');
  if (!el) return;
  const stages = ['Prospect','Connected','Warm','Strong','Referral'];
  let html = '<div style="display: flex; gap: 12px; overflow-x: auto;">';
  stages.forEach((stage,idx) => {
    html += `<div style='min-width:220px;flex:1;padding:12px;background:var(--color-bg-${idx+1});border-radius:8px;'><h4>${stage}</h4><button class='btn btn--primary btn--sm' onclick='addContactToStage(${idx})' style='margin-bottom:8px;'>+ Add</button><div>`;
    const contactsInStage = appData.contacts.filter(c => c.stage === idx);
    if(!contactsInStage.length) html += '<div style="color:var(--color-text-secondary);font-size:13px;margin:8px 0;">No contacts</div>';
    contactsInStage.forEach(c => {
      html += `<div class='card' style='margin-bottom:8px;padding:8px;background:var(--color-surface);'><b>${escapeHtml(c.name)}</b><br><small>${escapeHtml(c.company)}</small><br><button class='btn btn--outline btn--sm' onclick='viewContactDetail(${appData.contacts.indexOf(c)})'>View</button></div>`;
    });
    html += '</div></div>';
  });
  html += '</div>';
  el.innerHTML = html;
}

function addContactToStage(stageIdx) {
  const name = prompt('Contact name:');
  if(!name) return;
  const company = prompt('Company:');
  const role = prompt('Role/title:');
  const linkedin = prompt('LinkedIn URL:');
  appData.contacts.push({name, company, role, linkedin, stage:stageIdx, interactions:[], connectedDate:(new Date()).toISOString().split('T')[0]});
  saveAppData(appData);
  renderNetworkingKanban();
  renderNetworkingMetrics();
  updateDashboard();
}

function viewContactDetail(i) {
  const c = appData.contacts[i];
  alert(`CONTACT DETAIL:\nName: ${c.name}\nCompany: ${c.company}\nRole: ${c.role}\nStage: ${c.stage}\nConnected: ${formatDate(c.connectedDate)}\n\nIn a full implementation, this would show:\n- Interaction log\n- Next action field\n- Referral status tracking\n- Move stage buttons`);
}

function showAddContactForm() {
  addContactToStage(0);
}

function renderOutreachTemplates() {
  const el = document.getElementById('outreach-templates');
  if (!el) return;
  const templates = [
    { label: 'Cold Connection (LinkedIn)', content: `Hi &lt;Name&gt;, I noticed your work on [project] at &lt;Company&gt;. I'm [Your Name], final-year ECE focused on RTL design. Could we connect? GitHub: &lt;link&gt;` },
    { label: 'Warm Engagement', content: `Hi &lt;Name&gt;, Thanks for connecting! I enjoyed your post on [topic]. I'm building [project] and would love your feedback. 10 min this week?` },
    { label: 'Referral Request', content: `Hi &lt;Name&gt;, Thanks for your time. I saw &lt;Company&gt; is hiring [role]. Would you refer me? One-pager attached.` }
  ];
  el.innerHTML = templates.map(t => `<div class='faq-item'><b>${t.label}:</b><br><code>${t.content}</code><br><button class='btn btn--sm btn--outline' onclick='alert("Template copied! Remember to personalize before sending.");'>Copy</button></div>`).join('');
}

function renderNetworkingMetrics() {
  const el = document.getElementById('networking-metrics');
  if (!el) return;
  const total = appData.contacts.length;
  const warmStrong = appData.contacts.filter(c => c.stage >= 2).length;
  el.innerHTML = `<b>Total contacts:</b> ${total}<br><b>Warm/Strong:</b> ${warmStrong}<br><b>This month:</b> ${total} new connects`;
}

function renderInterviewTopics() {
  const el = document.getElementById('interview-topics');
  if (!el) return;
  if(!appData.interviewTopics.length) {
    el.innerHTML = '<div style="color:var(--color-text-secondary);">No topics added yet. Click "Add Topic" or "Import Standard Topics" to begin.</div>';
    return;
  }
  el.innerHTML = appData.interviewTopics.map((t,i)=>`<div class='card' style='margin-bottom:8px;background:var(--color-bg-2);'><div class='card__body'><b>${escapeHtml(t.name)}</b><br>Importance: ${t.importance||'Medium'}<br>Confidence: ${t.confidence}/5<br><button class='btn btn--outline btn--sm' onclick='editInterviewTopic(${i})'>Edit</button> <button class='btn btn--secondary btn--sm' onclick='deleteInterviewTopic(${i})'>Delete</button></div></div>`).join('');
}

function showAddInterviewTopicForm() {
  const name = prompt('Topic name:');
  if(!name) return;
  const importance = prompt('Importance (High/Medium/Low):', 'High');
  const confidence = parseInt(prompt('Confidence (1-5):', '1'),10)||1;
  appData.interviewTopics.push({name, importance, confidence});
  saveAppData(appData);
  renderInterviewTopics();
}

function editInterviewTopic(i) {
  const t = appData.interviewTopics[i];
  const confidence = parseInt(prompt('Update confidence (1-5):', t.confidence),10)||t.confidence;
  t.confidence = confidence;
  saveAppData(appData);
  renderInterviewTopics();
}

function deleteInterviewTopic(i) {
  if(confirm('Delete this topic?')) {
    appData.interviewTopics.splice(i,1);
    saveAppData(appData);
    renderInterviewTopics();
  }
}

function importStandardTopics() {
  const standard = [
    {name: 'Setup/Hold Time & Metastability', importance: 'CRITICAL', confidence: 1},
    {name: 'Blocking vs Non-blocking', importance: 'CRITICAL', confidence: 1},
    {name: 'FSM Design', importance: 'HIGH', confidence: 1},
    {name: 'Clock Domain Crossing', importance: 'HIGH', confidence: 1}
  ];
  standard.forEach(t => {
    if(!appData.interviewTopics.some(ex => ex.name === t.name)) {
      appData.interviewTopics.push(t);
    }
  });
  saveAppData(appData);
  renderInterviewTopics();
}

function renderInterviewHistory() {
  const tbody = document.getElementById('interview-history-tbody');
  if (!tbody) return;
  if(!appData.interviewLog.length) {
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;color:var(--color-text-secondary);">No interviews logged yet. Click "+ Log Interview" to start.</td></tr>';
    return;
  }
  // Sort descending by date
  const sortedInterviewLog = [...appData.interviewLog].sort((a, b) => new Date(b.date) - new Date(a.date));
  
  tbody.innerHTML = sortedInterviewLog.map((iv,idx)=>`<tr><td>${formatDate(iv.date)}</td><td>${escapeHtml(iv.company)}</td><td>${iv.round}</td><td>${escapeHtml(iv.outcome)}</td><td>${iv.score||'-'}</td><td>${escapeHtml(iv.weak||'-')}</td><td><button class='btn btn--sm btn--outline' onclick='editInterview(${idx})'>Edit</button> <button class='btn btn--sm btn--secondary' onclick='deleteInterview(${idx})'>Delete</button></td></tr>`).join('');
}

function showLogInterviewForm() {
  const date = prompt('Interview date (YYYY-MM-DD):', (new Date()).toISOString().split('T')[0]);
  if(!date) return;
  const company = prompt('Company name:');
  if(!company) return;
  const round = parseInt(prompt('Round number (1/2/3/HR/Final):','1'),10)||1;
  const outcome = prompt('Outcome (Pass/Rejected/Offer/Waiting):', 'Waiting');
  const score = prompt('Score (optional):','');
  const weak = prompt('What to improve (optional):','');
  appData.interviewLog.push({date, company, round, outcome, score, weak});
  saveAppData(appData);
  renderInterviewHistory();
  updateDashboard();
}

function editInterview(i) {
  const iv = appData.interviewLog[i];
  const outcome = prompt('Update outcome (Pass/Rejected/Offer/Waiting):', iv.outcome);
  if(outcome) {
    iv.outcome=outcome;
    saveAppData(appData);
    renderInterviewHistory();
    updateDashboard();
  }
}

function deleteInterview(i) {
  if(confirm('Delete this interview?')) {
    appData.interviewLog.splice(i,1);
    saveAppData(appData);
    renderInterviewHistory();
    updateDashboard();
  }
}

function renderAnalyticsKpis() {
  const weekAgo = new Date(new Date().getTime() - 7*24*60*60*1000);
  const weeklyApps = appData.applications.filter(a => new Date(a.date) >= weekAgo).length;
  const weeklyStudy = appData.studyLog.filter(l => new Date(l.date) >= weekAgo).reduce((s,l)=>s+(l.hours||0),0);
  const weeklyConnections = appData.contacts.filter(c => new Date(c.connectedDate) >= weekAgo).length;
  
  if(document.getElementById('weekly-apps')) document.getElementById('weekly-apps').textContent = weeklyApps;
  if(document.getElementById('weekly-study')) document.getElementById('weekly-study').textContent = Math.round(weeklyStudy*10)/10;
  if(document.getElementById('weekly-connections')) document.getElementById('weekly-connections').textContent = weeklyConnections;
  
  const totalApps = appData.applications.length;
  const responses = appData.applications.filter(a => a.status !== 'Applied').length;
  const responseRate = totalApps > 0 ? ((responses/totalApps)*100).toFixed(1) : '0';
  if(document.getElementById('weekly-response')) document.getElementById('weekly-response').textContent = responseRate+'%';
}

function updateDashboard() {
  if (document.getElementById('days-elapsed-header')) {
    const startDate = appData.startDate ? new Date(appData.startDate) : null;
    const today = new Date();
    const daysElapsed = startDate ? Math.max(0, Math.floor((today - startDate) / (1000*60*60*24))) : 0;
    document.getElementById('days-elapsed-header').textContent = daysElapsed;
  }
  
  const totalApps = appData.applications.length;
  if (document.getElementById('total-apps-header'))
    document.getElementById('total-apps-header').textContent = `${totalApps} / 150`;
  
  const responses = appData.applications.filter(a => a.status !== 'Applied').length;
  const responseRate = totalApps > 0 ? Math.round((responses / totalApps) * 100) : 0;
  if (document.getElementById('response-rate-header'))
    document.getElementById('response-rate-header').textContent = `${responseRate}%`;
  
  const projectsReady = appData.projects.filter(p => p.status === 4).length;
  if (document.getElementById('projects-ready-header'))
    document.getElementById('projects-ready-header').textContent = `${projectsReady} / 7`;
  
  const phaseNames = ['Phase 0','Phase 1','Phase 2','Phase 3','Phase 4','Phase 5','Phase 6','Phase 7'];
  if (document.getElementById('current-phase-header'))
    document.getElementById('current-phase-header').textContent = phaseNames[appData.currentPhase]||'Phase 0';
  
  if (document.getElementById('apps-count'))
    document.getElementById('apps-count').textContent = totalApps;
  if (document.getElementById('interviews-count'))
    document.getElementById('interviews-count').textContent = appData.interviewLog.length;
  if (document.getElementById('projects-count'))
    document.getElementById('projects-count').textContent = projectsReady;
  
  const today = new Date();
  const weekAgo = new Date(today.getTime() - 7*24*60*60*1000);
  const thisWeekStudy = appData.studyLog.filter(l => new Date(l.date) >= weekAgo).reduce((sum, l) => sum + (l.hours||0), 0);
  if (document.getElementById('study-hours'))
    document.getElementById('study-hours').textContent = Math.round(thisWeekStudy*10)/10;
  
  const warmContacts = appData.contacts.filter(c => c.stage >= 2).length;
  if (document.getElementById('active-conversations'))
    document.getElementById('active-conversations').textContent = warmContacts;
  
  // Update overview phase name
  if(document.getElementById('current-phase'))
    document.getElementById('current-phase').textContent = phaseNames[appData.currentPhase];
  
  // Re-render journey info display if needed
  renderJourneyBanner();
  renderPortfolioHealth();
}

function toggleReference(id) {
  const el = document.getElementById(id);
  if (el) {
    el.style.display = el.style.display === 'none' ? 'block' : 'none';
  }
}


// ====================================================================
// ADDITIONAL UTILITY / INITIALIZATION (Original Logic)
// ====================================================================

function renderTrendCharts() {
  const el = document.getElementById('trend-charts');
  if (el) el.innerHTML = '<div style="color: var(--color-text-secondary);">Trend Charts require a charting library (e.g., Chart.js) which is not included. Placeholder for future development.</div>';
}

function renderBottleneckAnalysis() {
  const el = document.getElementById('bottleneck-analysis');
  if (!el) return;
  const totalApps = appData.applications.length;
  const responses = appData.applications.filter(a => a.status !== 'Applied').length;
  const interviews = appData.interviewLog.length;
  const responseRate = totalApps > 0 ? (responses / totalApps) : 0;
  const interviewConversion = responses > 0 ? (interviews / responses) : 0;
  
  let bottleneck = 'Not enough activity.';
  if (totalApps > 20) {
    if (responseRate < 0.05) {
      bottleneck = 'Low Response Rate (Resume/Branding issue).';
    } else if (interviews < 3) {
      bottleneck = 'Low Interview Calls (Projects/Networking issue).';
    } else {
      bottleneck = 'Good traction, focus on Interview Mastery.';
    }
  }
  
  el.innerHTML = `<div style="padding: 12px; background: var(--color-bg-2); border-left: 3px solid var(--color-warning); border-radius: 4px;"><b>Current Bottleneck:</b> ${bottleneck}</div>`;
}

function renderWeeklyReflection() {
  const el = document.getElementById('weekly-reflection');
  if (!el) return;
  el.innerHTML = `
    <textarea id="reflection-text" class="form-control" rows="6" placeholder="What were your three biggest wins this week? What was your biggest challenge? What is your single focus for next week?">${appData.weeklyReflection || ''}</textarea>
    <button class="btn btn--primary" style="margin-top: 12px;" onclick="saveWeeklyReflection()">Save Reflection</button>
  `;
}

function saveWeeklyReflection() {
  const text = document.getElementById('reflection-text').value;
  appData.weeklyReflection = text;
  saveAppData(appData);
  alert('Reflection saved!');
}

function setupInterviewContent() {
  const interviewSection = document.getElementById('section-interview');
  if (!interviewSection) return;
  const content = document.getElementById('interview-content');
  if (!content) return;
  content.innerHTML = `
    <div class="card" style="margin-bottom: 24px;">
      <div class="card__body">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <h3>Interview Topics</h3>
          <div style="display: flex; gap: 8px;">
            <button class="btn btn--primary btn--sm" onclick="showAddInterviewTopicForm()">+ Add Topic</button>
            <button class="btn btn--secondary btn--sm" onclick="importStandardTopics()">Import Standard Topics</button>
          </div>
        </div>
        <div id="interview-topics"></div>
      </div>
    </div>
    <div class="card" style="margin-bottom: 24px;">
      <div class="card__body">
        <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px;">
          <h3>Interview History</h3>
          <button class="btn btn--primary btn--sm" onclick="showLogInterviewForm()">+ Log Interview</button>
        </div>
        <div class="table-container">
          <table class="data-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Company</th>
                <th>Round</th>
                <th>Outcome</th>
                <th>Score</th>
                <th>Weak Areas</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="interview-history-tbody"></tbody>
          </table>
        </div>
      </div>
    </div>
  `;
  renderInterviewTopics();
  renderInterviewHistory();
}

function setupAnalyticsContent() {
  renderAnalyticsKpis();
  renderTrendCharts();
  renderBottleneckAnalysis();
  renderWeeklyReflection();
}

function initializeArchiveAndHelp() {
  const archiveEl = document.getElementById('archive-content');
  if (archiveEl) archiveEl.innerHTML = `
    <div class="card" style="margin-bottom: 24px;"><div class="card__body"><h3>1. TIER-3 REALITY CHECK</h3><ul style="line-height: 1.8; margin-left: 20px;"><li>Success rates: Tier-3 (15-20%) vs IIT (70%)</li><li>Application volumes needed: 100-250 applications</li><li>Response rate: 5-8% (you should beat this with quality)</li><li>Timeline expectations: 4-6 months average</li><li>Interview calls: Expect 5-8 calls from 150 applications</li></ul></div></div>
    <div class="card" style="margin-bottom: 24px;"><div class="card__body"><h3>2. SALARY EXPECTATIONS</h3><ul style="line-height: 1.8; margin-left: 20px;"><li>Service companies: ₹3.5-5.5 LPA</li><li>Product companies: ₹5-9 LPA</li><li>Startups: ₹5-12 LPA (with equity)</li><li>Top MNCs: ₹15-25 LPA (rare for tier-3 direct entry)</li></ul></div></div>
    <div class="card" style="margin-bottom: 24px;"><div class="card__body"><h3>3. TOP 50 COMPANIES DATABASE</h3><p>Target companies organized by tier:</p><p><strong>Tier 1 (Top MNCs):</strong> Intel, AMD, Qualcomm, NVIDIA, Broadcom, ARM, Synopsys, Cadence, Mentor Graphics, Xilinx</p><p><strong>Tier 2 (Strong Product):</strong> Marvell, NXP, Microchip, Analog Devices, Texas Instruments, Infineon, STMicroelectronics, Renesas</p><p><strong>Tier 3 (Indian Product):</strong> Tejas Networks, Saankhya Labs, Signalchip, Mindgrove, Ineda Systems, Vayavya Labs</p><p><strong>Tier 4 (Service/VLSI):</strong> Wipro, TCS, HCL, Tech Mahindra, Cyient, eInfochips, Tessolve, SmartPlay</p></div></div>
    <div class="card" style="margin-bottom: 24px;"><div class="card__body"><h3>4. 25 MOST-ASKED INTERVIEW QUESTIONS</h3><p><strong>Digital Logic (10 questions):</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>Explain setup/hold time</li><li>What is metastability?</li><li>How do you synchronize across clocks?</li><li>What is clock skew?</li><li>Difference between async and sync reset</li><li>Design a D flip-flop (gates only)</li><li>What causes latch inference?</li><li>How to avoid race conditions?</li><li>Timing closure at 100MHz - how?</li><li>CDC synchronizer design</li></ol><p><strong>Verilog Coding (8 questions):</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>Blocking vs non-blocking - when to use?</li><li>Write a 4:1 mux</li><li>Design an N-bit counter</li><li>FSM for traffic light</li><li>What's wrong with this code? (latch)</li><li>Parameterized FIFO depth</li><li>Race conditions - find the bug</li><li>SystemVerilog interfaces basics</li></ol><p><strong>Project-Based (5 questions):</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>Explain your most complex project</li><li>Walk me through your FIFO/Bridge design</li><li>Biggest debugging challenge?</li><li>Design tradeoffs in your projects</li><li>How would you optimize this for area?</li></ol><p><strong>Behavioral (2 questions):</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>Why do you want RTL/VLSI role?</li><li>Tell me about a time you overcame challenge</li></ol></div></div>
    <div class="card" style="margin-bottom: 24px;"><div class="card__body"><h3>5. RTL SKILLS HIERARCHY</h3><p>Skills ranked by interview importance and learning time:</p><table class="data-table" style="margin-top: 12px;"><thead><tr><th>Skill</th><th>Importance</th><th>Learning Time</th><th>Checkpoint</th></tr></thead><tbody><tr><td>Blocking vs Non-blocking</td><td>CRITICAL (95%)</td><td>1-2 weeks</td><td>Write 10 modules bug-free</td></tr><tr><td>Setup/Hold Time</td><td>CRITICAL (95%)</td><td>2-3 weeks</td><td>Draw timing diagram</td></tr><tr><td>FSM Design</td><td>HIGH (85%)</td><td>1.5 weeks</td><td>Design FSM in 15 min</td></tr><tr><td>CDC Techniques</td><td>HIGH (75%)</td><td>2 weeks</td><td>Design synchronizer</td></tr><tr><td>SystemVerilog</td><td>MEDIUM (60%)</td><td>3 weeks</td><td>Use interfaces</td></tr><tr><td>Testbench Writing</td><td>MEDIUM (55%)</td><td>2 weeks</td><td>Self-checking TB</td></tr></tbody></table></div></div>
    <div class="card" style="margin-bottom: 24px;"><div class="card__body"><h3>6. LEARNING RESOURCES LIBRARY</h3><p><strong>Free Resources:</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li><strong>HDLBits.org</strong> - 100+ Verilog practice problems (interactive)</li><li><strong>ChipVerify.com</strong> - SystemVerilog &amp; testbench tutorials</li><li><strong>NPTEL</strong> - Free IIT lectures (Prof. Kamakoti, IIT Madras)</li><li><strong>EDA Playground</strong> - Online Verilog simulator (no setup needed)</li><li><strong>Sunburst Design</strong> - CDC papers by Clifford Cummings (gold standard)</li></ul><p><strong>Books (PDFs available):</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>Verilog HDL by Samir Palnitkar</li><li>Digital Design by Morris Mano</li><li>RTL Modeling with SystemVerilog by Stuart Sutherland</li></ul><p><strong>YouTube Channels:</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>Neso Academy - Digital Electronics</li><li>Electro mania - Verilog tutorials</li><li>VLSI Academy - Industry perspective</li></ul></div></div>
    <div class="card" style="margin-bottom: 24px;"><div class="card__body"><h3>7. MESSAGE TEMPLATES</h3><p><strong>LinkedIn Connection Request:</strong></p><code style="display: block; padding: 12px; background: var(--color-bg-1); margin: 8px 0; border-radius: 6px;">Hi [Name], I noticed your work on [specific project/post] at [Company]. I'm [Your Name], final-year ECE student focused on RTL design. I'd love to connect and learn from your experience. My GitHub: [link]</code><p><strong>Warm Engagement Message:</strong></p><code style="display: block; padding: 12px; background: var(--color-bg-1); margin: 8px 0; border-radius: 6px;">Hi [Name], Thanks for connecting! I enjoyed your post on [topic]. I'm building [project] and would love your quick feedback. 10 min this week?</code><p><strong>Referral Request:</strong></p><code style="display: block; padding: 12px; background: var(--color-bg-1); margin: 8px 0; border-radius: 6px;">Hi [Name], Thank you for your time and guidance. I saw [Company] is hiring for [role]. Given my background in [relevant skill], would you be comfortable referring me? I've attached a one-pager. Happy to make this easy for you.</code><p><strong>Follow-up After Application:</strong></p><code style="display: block; padding: 12px; background: var(--color-bg-1); margin: 8px 0; border-radius: 6px;">Hi [Recruiter Name], I applied for [Role] at [Company] on [Date]. With my [X projects] in [domain] and strong fundamentals in RTL design, I believe I'd be a great fit. Could we schedule a brief call to discuss? Portfolio: [link]</code></div></div>
    <div class="card" style="margin-bottom: 24px;"><div class="card__body"><h3>8. PORTFOLIO PROJECT IDEAS (21 Projects)</h3><p><strong>BEGINNER (1-2 weeks each):</strong></p><ol style="margin-left: 20px;"><li>4-bit ALU (arithmetic operations)</li><li>Traffic Light Controller (FSM)</li><li>UART Transmitter (serial protocol)</li><li>Binary Counter (N-bit parameterized)</li><li>Barrel Shifter (combinational)</li><li>Priority Encoder (multi-bit)</li><li>Sequence Detector (FSM + testbench)</li></ol><p><strong>INTERMEDIATE (2-3 weeks each):</strong></p><ol style="margin-left: 20px;"><li>Synchronous FIFO (memory + flags)</li><li>APB Slave Interface (AMBA protocol)</li><li>SPI Master (serial protocol)</li><li>I2C Controller (multi-master)</li><li>PWM Generator (parameterized)</li><li>Memory Controller (SRAM interface)</li><li>CRC Calculator (polynomial-based)</li></ol><p><strong>ADVANCED (3-4 weeks each):</strong></p><ol style="margin-left: 20px;"><li>AHB-to-APB Bridge (protocol conversion)</li><li>Asynchronous FIFO (CDC, gray code)</li><li>Pipelined Processor (5-stage RISC)</li><li>DDR Controller (complex timing)</li><li>Ethernet MAC (packet processing)</li><li>AXI4 Slave (full protocol)</li><li>Complete SoC Subsystem (CPU+peripherals)</li></ol></div></div>
    <div class="card" style="margin-bottom: 24px;"><div class="card__body"><h3>9. COMMON MISTAKES &amp; HOW TO AVOID</h3><ol style="line-height: 1.8; margin-left: 20px;"><li><strong>Spray-and-pray applications</strong> - FIX: Quality over quantity, customize each resume</li><li><strong>Poor GitHub hygiene</strong> - FIX: Clean READMEs, proper file structure, no junk</li><li><strong>Waiting for response</strong> - FIX: Follow up after 1 week, keep applying</li><li><strong>No demo videos</strong> - FIX: Record 90-sec demos for all projects</li><li><strong>Generic LinkedIn profile</strong> - FIX: Skills section filled, projects showcased</li><li><strong>Not networking</strong> - FIX: 5 connections per day, warm outreach</li><li><strong>Memorizing interview answers</strong> - FIX: Understand concepts, practice explaining</li><li><strong>Giving up too early</strong> - FIX: This takes 4-6 months, be consistent</li></ol></div></div>
    <div class="card"><div class="card__body"><h3>10. NEGOTIATION GUIDE</h3><p><strong>When you get an offer:</strong></p><ul style="line-height: 1.8; margin-left: 20px;"><li>Don't accept immediately - ask for 2-3 days to think</li><li>Research typical salary for role at that company tier</li><li>If offer is below market: "Thank you for the offer. Based on my research and skills in [X, Y, Z], I was expecting [amount]. Is there flexibility?"</li><li>Negotiate non-salary: signing bonus, relocation, learning budget</li><li>Get everything in writing before accepting</li></ul><p><strong>Job Offer Evaluation Matrix:</strong></p><ul style="line-height: 1.8; margin-left: 20px;"><li>Salary (30%): Is it fair for tier and location?</li><li>Learning (30%): Will you work on real RTL projects?</li><li>Team (20%): Are they hiring fresh grads or experienced team?</li><li>Brand (10%): Will this company help your next job?</li><li>Location (10%): Cost of living, family proximity</li></ul><p><strong>Red flags to watch:</strong></p><ul style="line-height: 1.8; margin-left: 20px;"><li>❌ "Training bond" requiring 2+ years stay</li><li>❌ Vague job description, no clear RTL work</li><li>❌ Salary far below market with no justification</li><li>❌ High attrition rate (check Glassdoor)</li></ul></div></div>
  `;
  
  const guidesEl = document.getElementById('module-guides');
  if (guidesEl) guidesEl.innerHTML = `
    <div class="card" style="margin-bottom: 16px; background: var(--color-bg-1);"><div class="card__body"><h4>MODULE 1: Overview &amp; Phase Progress</h4><p><strong>What is this module?</strong> Your command center for the entire job search journey.</p><p><strong>What can you do here?</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>Track your 90-day journey progress</li><li>View all 8 phases visually with progress bars</li><li>Monitor KPIs in real-time (applications, interviews, projects)</li><li>See today's tasks and quick action items</li></ul><p><strong>How to use:</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>On first visit, set your journey start date</li><li>Select your current phase (0-7)</li><li>View KPI cards for quick status overview</li><li>Click any phase to expand and see detailed tasks</li><li>Use quick action buttons to add data (applications, study, projects, contacts, interviews)</li></ol><p><strong>Buttons &amp; What They Do:</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li><strong>[+ Add Application]</strong> → Opens form to log new job application</li><li><strong>[+ Log Study]</strong> → Record study session with hours and topic</li><li><strong>[+ Add Project]</strong> → Create new project entry in portfolio</li><li><strong>[+ Add Contact]</strong> → Add networking contact to pipeline</li><li><strong>[+ Log Interview]</strong> → Record interview with company, round, outcome</li><li><strong>[+ Add Task]</strong> → Add task to today's list</li></ul></div></div>
    <div class="card" style="margin-bottom: 16px; background: var(--color-bg-2);"><div class="card__body"><h4>MODULE 2: Skills &amp; Learning Roadmap</h4><p><strong>What is this module?</strong> Your personalized skill development tracker with 16-week learning plan.</p><p><strong>What can you do here?</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>Track your skill levels (current vs target)</li><li>Log study sessions with hours and topics</li><li>View recommended 16-week learning roadmap</li><li>Import standard RTL skills (8 critical skills)</li></ul><p><strong>How to use:</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>Click "Import Standard Skills" to populate common RTL skills</li><li>Rate your current level (1-5) for each skill honestly</li><li>Set target level (usually 4-5 for critical skills)</li><li>Update "Last Practiced" date as you study each skill</li><li>Log study sessions daily to track hours invested</li></ol><p><strong>Buttons &amp; What They Do:</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li><strong>[+ Add Skill]</strong> → Manually add custom skill to track</li><li><strong>[Import Standard Skills]</strong> → Auto-populate 8 critical RTL skills</li><li><strong>[Edit]</strong> (on each skill) → Update skill levels and last practiced date</li><li><strong>[Delete]</strong> (on each skill) → Remove skill from tracking</li><li><strong>[+ Log Study Session]</strong> → Record what you studied, for how long, and notes</li></ul></div></div>
    <div class="card" style="margin-bottom: 16px; background: var(--color-bg-3);"><div class="card__body"><h4>MODULE 3: Projects &amp; Portfolio</h4><p><strong>What is this module?</strong> Kanban-style project tracker with portfolio health metrics.</p><p><strong>What can you do here?</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>Track projects through stages: Backlog → In Progress → Testing → Documenting → Published</li><li>View portfolio health score (based on published, documented projects)</li><li>See which projects need testbenches, documentation, or GitHub polish</li></ul><p><strong>How to use:</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>Click "+ Add" in Backlog column to create project</li><li>Enter project name, difficulty (Beginner/Intermediate/Advanced), domain</li><li>Click on project card to view details and move to next stage</li><li>Mark checkboxes for: testbench done, documentation done, GitHub URL added</li><li>Move project to Published column when fully complete</li></ol><p><strong>Portfolio Health Calculation:</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>Published projects count 2x weight</li><li>Projects with testbenches count 1x</li><li>Projects with documentation count 1x</li><li>Target: 60%+ health = interview-ready portfolio</li></ul></div></div>
    <div class="card" style="margin-bottom: 16px; background: var(--color-bg-4);"><div class="card__body"><h4>MODULE 4: Applications &amp; Companies</h4><p><strong>What is this module?</strong> Strategic application tracker with company database.</p><p><strong>What can you do here?</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>Track every job application with date, company, role, channel, status</li><li>View pre-populated company database (you can add your own)</li><li>Filter applications by status (Applied, Screened, Interview, Rejected, Offer)</li></ul><p><strong>How to use:</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>Click "+ Add Application" to log new application</li><li>Enter date, company name, role, channel (Direct/LinkedIn/Referral/Email)</li><li>Initial status is "Applied"</li><li>Click "Edit" on each application to update status as you get responses</li><li>Track response rate: (Non-Applied applications / Total applications) * 100</li></ol><p><strong>Target metrics:</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>Applications per week: 10-15 (quality over quantity)</li><li>Response rate target: 8-12% (tier-3 average is 5%)</li><li>Total applications: 100-150 by end of 90 days</li></ul></div></div>
    <div class="card" style="margin-bottom: 16px; background: var(--color-bg-5);"><div class="card__body"><h4>MODULE 5: Networking &amp; Referrals</h4><p><strong>What is this module?</strong> LinkedIn networking pipeline from prospect to referral.</p><p><strong>What can you do here?</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>Track contacts through stages: Prospect → Connected → Warm → Strong → Referral</li><li>Use message templates for connection requests, warm engagement, referral asks</li><li>View networking metrics (total contacts, warm/strong relationships)</li></ul><p><strong>How to use:</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>Click "+ Add" in Prospect stage to add target contact</li><li>Enter name, company, role, LinkedIn URL</li><li>Move contact to Connected after they accept your request</li><li>Move to Warm after 2-3 meaningful interactions (comments, messages)</li><li>Move to Strong after coffee chat or call</li><li>Move to Referral after they submit your referral</li></ol><p><strong>Target metrics:</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>New connections per week: 10-15</li><li>Warm conversations: 5-10 ongoing</li><li>Strong relationships: 3-5 total</li><li>Referrals submitted: 2-3 per month</li></ul></div></div>
    <div class="card" style="margin-bottom: 16px; background: var(--color-bg-6);"><div class="card__body"><h4>MODULE 6: Interview Prep &amp; History</h4><p><strong>What is this module?</strong> Interview topic mastery tracker and performance log.</p><p><strong>What can you do here?</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>Track confidence level (1-5) for critical interview topics</li><li>Log every interview with date, company, round, outcome, weak areas</li><li>Import 25 most-asked RTL interview questions</li></ul><p><strong>How to use:</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>Click "Import Standard Topics" to populate critical RTL topics</li><li>Rate your confidence (1-5) for each topic</li><li>Update confidence as you study and practice each topic</li><li>After each interview, click "+ Log Interview" immediately</li><li>Record what went well and what to improve for next time</li></ol><p><strong>Interview success pattern:</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>All CRITICAL topics at 4+ confidence = 70% pass rate</li><li>Can explain your 3 best projects clearly = 60% pass rate</li><li>Practiced 10+ mock interviews = 50% pass rate</li><li>Combined: 80%+ pass rate (much better than tier-3 average)</li></ul></div></div>
    <div class="card" style="margin-bottom: 16px; background: var(--color-bg-7);"><div class="card__body"><h4>MODULE 7: Analytics &amp; Weekly Review</h4><p><strong>What is this module?</strong> Performance dashboard with trend analysis.</p><p><strong>What can you do here?</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>View this week's KPIs (applications, study hours, connections, response rate)</li><li>See 4-week trends in key metrics</li><li>Identify bottlenecks in your job search process</li></ul><p><strong>How to use:</strong></p><ol style="margin-left: 20px; line-height: 1.8;"><li>Review this module every Sunday evening</li><li>Check if you hit weekly targets (10 apps, 15 study hours, 10 connections)</li><li>If targets missed, identify why and adjust next week's plan</li><li>Look at trends: Are your metrics improving week over week?</li><li>Bottleneck analysis: Low response rate? Improve resume. No interviews? Need better projects.</li></ol><p><strong>Weekly review checklist:</strong></p><ul style="margin-left: 20px; line-height: 1.8;"><li>✓ Review all KPIs vs targets</li><li>✓ Identify biggest bottleneck</li><li>✓ Plan corrective action for next week</li><li>✓ Celebrate wins (even small ones!)</li></ul></div></div>
  `;
}

initializeArchiveAndHelp();

window.setStartDate = setStartDate;
window.changeStartDate = changeStartDate;
window.updateCurrentPhase = updateCurrentPhase;
window.expandPhaseDetail = expandPhaseDetail;
window.showEditPhaseTasks = showEditPhaseTasks;
window.togglePhaseTask = togglePhaseTask;
window.showAddTaskForm = showAddTaskForm;
window.toggleTask = toggleTask;
window.editTask = editTask;
window.deleteTask = deleteTask;
window.showAddSkillForm = showAddSkillForm;
window.editSkill = editSkill;
window.deleteSkill = deleteSkill;
window.importStandardSkills = importStandardSkills;
window.showLogStudyForm = showLogStudyForm;
window.editStudyLog = editStudyLog;
window.deleteStudyLog = deleteStudyLog;
window.addProjectToColumn = addProjectToColumn;
window.viewProjectDetail = viewProjectDetail;
window.showAddProjectForm = showAddProjectForm;
window.applyToCompany = applyToCompany;
window.showAddApplicationForm = showAddApplicationForm;
window.editApplication = editApplication;
window.deleteApplication = deleteApplication;
window.addContactToStage = addContactToStage;
window.viewContactDetail = viewContactDetail;
window.showAddContactForm = showAddContactForm;
window.showAddInterviewTopicForm = showAddInterviewTopicForm;
window.editInterviewTopic = editInterviewTopic;
window.deleteInterviewTopic = deleteInterviewTopic;
window.showLogInterviewForm = showLogInterviewForm;
window.editInterview = editInterview;
window.deleteInterview = deleteInterview;
window.showUpdatePhaseForm = () => { if(document.getElementById('phase-selection')) document.getElementById('phase-selection').scrollIntoView(); };
window.toggleReference = toggleReference;
window.renderArchiveContent = renderArchiveContent;
window.renderModuleGuides = renderModuleGuides;
window.importStandardTopics = importStandardTopics;
window.runWeeklyDiagnostics = runWeeklyDiagnostics;
window.generateStudyPlan = generateStudyPlan;
window.analyzeJD = analyzeJD;
window.saveWeeklyReflection = saveWeeklyReflection;
window.markWeekComplete = (idx) => alert(`Week ${idx + 1} completion logic would go here.`);

window.addApplication = showAddApplicationForm;
window.addContact = showAddContactForm;
// GLOBAL STATE for Task Manager
window.currentViewDate = new Date().toISOString().split('T')[0];

// NEW FUNCTION: Set phase directly from the timeline card
function setPhaseAsCurrent(index) {
  if(confirm('Set Phase ' + index + ' as your current active phase?')) {
    appData.currentPhase = index;
    saveAppData(appData);
    renderPhaseTimeline();
    updateDashboard();
    // Re-expand the view so the user sees the update
    setTimeout(() => expandPhaseDetail(index), 50); 
  }
}
// Expose it to window
window.setPhaseAsCurrent = setPhaseAsCurrent;

// ==========================================
// TASK MANAGER LOGIC (New Implementation)
// ==========================================

function renderTaskManager() {
  const container = document.getElementById('task-manager-list');
  const datePicker = document.getElementById('tm-date-picker');
  const badge = document.getElementById('tm-active-phase-badge');
  
  if (!container) return;

  // 1. Update Controls
  datePicker.value = window.currentViewDate;
  
  // 2. Filter tasks for selected date
  // Ensure appData.allTasks exists (migration safety)
  if (!appData.allTasks) appData.allTasks = [];
  
  const daysTasks = appData.allTasks.filter(t => t.date === window.currentViewDate);
  
  // 3. Update Phase Badge (Shows which phase these tasks will be linked to)
  // We use the current active phase for new tasks, or the saved phase for historical ones?
  // Strategy: Always show Current Active Phase as the "context" for new work.
  badge.textContent = `Linking to Phase ${appData.currentPhase}`;

  // 4. Render List
  if (daysTasks.length === 0) {
    container.innerHTML = `<div style="text-align:center; padding: 20px; color: var(--color-text-secondary); font-style: italic;">
      No tasks for ${window.currentViewDate === new Date().toISOString().split('T')[0] ? 'Today' : window.currentViewDate}.<br>Plan your success!
    </div>`;
    return;
  }

  container.innerHTML = daysTasks.map((t) => {
    // Find index in main array to allow toggling
    const realIndex = appData.allTasks.indexOf(t);
    return `
      <div style='display:flex; align-items:center; gap:10px; margin-bottom:8px; padding:8px; background:var(--color-bg-1); border-radius:6px;'>
        <input type="checkbox" ${t.done ? 'checked' : ''} onchange="toggleTaskManagerTask(${realIndex})" style="width:18px; height:18px; cursor:pointer;"/>
        
        <div style="flex:1;">
          <div style="${t.done?'text-decoration:line-through; color:var(--color-text-secondary)':''}; font-weight:500;">
            ${escapeHtml(t.text)}
          </div>
          <div style="font-size:10px; color:var(--color-text-secondary); margin-top:2px;">
            Phase ${t.phaseIdx} • ${t.done ? 'Completed' : 'Pending'}
          </div>
        </div>
        
        <button class='btn btn--secondary btn--sm' onclick='deleteTaskManagerTask(${realIndex})' style="padding:4px 8px; font-size:10px;">✕</button>
      </div>
    `;
  }).join('');
}

function changeTaskDate(offset) {
  const d = new Date(window.currentViewDate);
  if (offset === 0) {
    // Date picker change
    const picker = document.getElementById('tm-date-picker');
    if (picker.value) window.currentViewDate = picker.value;
  } else {
    // Arrow nav
    d.setDate(d.getDate() + offset);
    window.currentViewDate = d.toISOString().split('T')[0];
  }
  renderTaskManager();
}

function jumpToTaskDate(target) {
  const d = new Date();
  if (target === 'tomorrow') d.setDate(d.getDate() + 1);
  window.currentViewDate = d.toISOString().split('T')[0];
  renderTaskManager();
}

function addTaskToSelectedDate() {
  const text = prompt(`Add task for ${window.currentViewDate}:`);
  if (!text) return;

  // 1. Create the task object in the Daily Database
  const newTask = {
    text: text,
    date: window.currentViewDate,
    done: false,
    phaseIdx: appData.currentPhase, // Keeps the link for the "Completed" log
    createdAt: new Date().toISOString()
  };

  appData.allTasks.push(newTask);

  saveAppData(appData);
  renderTaskManager();
  
  // We still refresh the timeline in case you are looking at the "Completed" box
  const expandedDiv = document.getElementById('phase-details-expand');
  if(expandedDiv && expandedDiv.innerHTML !== "") {
      expandPhaseDetail(appData.currentPhase);
  }
}

function toggleTaskManagerTask(realIndex) {
  const t = appData.allTasks[realIndex];
  t.done = !t.done;
  saveAppData(appData);
  renderTaskManager();
}

function deleteTaskManagerTask(realIndex) {
  if(confirm('Delete this task?')) {
    appData.allTasks.splice(realIndex, 1);
    saveAppData(appData);
    renderTaskManager();
  }
}

// ==========================================
// DATA PERSISTENCE (Backup & Restore)
// ==========================================

function downloadBackup() {
  const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(appData));
  const downloadAnchorNode = document.createElement('a');
  downloadAnchorNode.setAttribute("href",     dataStr);
  downloadAnchorNode.setAttribute("download", "rtl_career_backup_" + new Date().toISOString().split('T')[0] + ".json");
  document.body.appendChild(downloadAnchorNode); // required for firefox
  downloadAnchorNode.click();
  downloadAnchorNode.remove();
}

function triggerImport() {
  document.getElementById('import-file-input').click();
}

function loadBackupFile(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function(e) {
    try {
      const importedData = JSON.parse(e.target.result);
      
      // Basic validation to ensure it's the right file
      if (!importedData.currentPhase && importedData.currentPhase !== 0) {
        throw new Error("Invalid backup file");
      }

      if(confirm('WARNING: This will overwrite your current dashboard data with the backup. Continue?')) {
        window.appData = importedData;
        saveAppData(window.appData);
        alert('✅ Data restored successfully! Reloading...');
        location.reload();
      }
    } catch (err) {
      alert('❌ Error loading file: ' + err.message);
    }
  };
  reader.readAsText(file);
}

// Expose to window
window.downloadBackup = downloadBackup;
window.triggerImport = triggerImport;
window.loadBackupFile = loadBackupFile;