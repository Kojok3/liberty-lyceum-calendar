// Liberty Lyceum Academic Calendar Data - Public View
const academicCalendarData = {
    // Term periods for automatic instructional day marking
    termPeriods: [
        {
            name: "Term 1",
            startDate: new Date(2025, 8, 9),  // Tuesday 9 Sept 2025
            endDate: new Date(2025, 11, 18)   // Thursday 18 Dec 2025
        },
        {
            name: "Term 2", 
            startDate: new Date(2026, 0, 6),  // Monday 6 Jan 2026
            endDate: new Date(2026, 2, 26)    // Thursday 26 Mar 2026
        },
        {
            name: "Term 3",
            startDate: new Date(2026, 3, 14), // Tuesday 14 Apr 2026
            endDate: new Date(2026, 6, 9)     // Thursday 9 Jul 2026
        }
    ],

    // Term 1: September 9 - December 18, 2025
    term1: {
        name: "Term 1",
        theme: "Who We Are",
        dates: "9 Sept - 18 Dec 2025",
        events: [
            { date: "2025-09-09", title: "Term 1 Begins", type: "instructional", description: "Tuning in, class agreements, Learner Profile intro" },
            { date: "2025-09-10", title: "Unit 1 Provocation", type: "instructional", description: "Introduction to 'Who We Are' theme" },
            { date: "2025-09-22", title: "Founders' Day", type: "holiday", description: "Public Holiday - Founders' Day Observed" },
            { date: "2025-09-23", title: "Unit 1 Deep Inquiry", type: "instructional", description: "Lines of Inquiry for Unit 1" },
            { date: "2025-10-20", title: "Formative Assessments", type: "assessment", description: "Week 7: Formative assessments, student reflection" },
            { date: "2025-10-31", title: "Mid-Term Break Starts", type: "vacation", description: "31 Oct - 3 Nov: Mid-Term Break" },
            { date: "2025-11-01", title: "Mid-Term Break", type: "vacation", description: "Mid-Term Break continues" },
            { date: "2025-11-02", title: "Mid-Term Break", type: "vacation", description: "Mid-Term Break continues" },
            { date: "2025-11-03", title: "Mid-Term Break Ends", type: "vacation", description: "Last day of Mid-Term Break" },
            { date: "2025-11-04", title: "Unit 2 Begins", type: "instructional", description: "How We Organize Ourselves theme starts" },
            { date: "2025-11-24", title: "Consolidation Projects", type: "instructional", description: "Week 11-12: Consolidation, projects, action" },
            { date: "2025-12-05", title: "Farmer's Day", type: "holiday", description: "Public Holiday - Farmer's Day" },
            { date: "2025-12-08", title: "Term Assessments Begin", type: "assessment", description: "Week 13-14: Term assessments, portfolios" },
            { date: "2025-12-15", title: "Student-Led Conferences", type: "assessment", description: "Student-Led Conferences" },
            { date: "2025-12-18", title: "Term 1 Ends", type: "instructional", description: "End of Term 1" },
            { date: "2025-12-19", title: "Teacher Training", type: "training", description: "Teacher Training / Reflection Day" }
        ]
    },
    
    // Term 2: January 6 - March 26, 2026
    term2: {
        name: "Term 2",
        theme: "Where We Are in Place and Time & How the World Works",
        dates: "6 Jan - 26 Mar 2026",
        events: [
            { date: "2026-01-06", title: "Term 2 Begins", type: "instructional", description: "New term starts" },
            { date: "2026-01-07", title: "Constitution Day", type: "holiday", description: "Public Holiday - Constitution Day" },
            { date: "2026-01-08", title: "Unit 3 Provocation", type: "instructional", description: "Provocation & tuning in for Unit 3" },
            { date: "2026-01-20", title: "Deep Inquiry History", type: "instructional", description: "Week 3-6: Deep inquiry into history, geography, explorations" },
            { date: "2026-02-17", title: "Mid-unit Assessment", type: "assessment", description: "Week 7: Mid-unit assessment" },
            { date: "2026-02-24", title: "Unit 4 Begins", type: "instructional", description: "How the World Works theme starts" },
            { date: "2026-03-06", title: "Independence Day", type: "holiday", description: "Public Holiday - Independence Day" },
            { date: "2026-03-16", title: "Summative Projects", type: "assessment", description: "Week 11: Summative projects, portfolios" },
            { date: "2026-03-23", title: "End-of-term Reflection", type: "assessment", description: "Week 12: End-of-term reflection, parent reporting" },
            { date: "2026-03-26", title: "Term 2 Ends", type: "instructional", description: "End of Term 2" },
            { date: "2026-03-27", title: "Teacher PD", type: "training", description: "Teacher PD/Planning Day" }
        ]
    },
    
    // Term 3: April 14 - July 9, 2026
    term3: {
        name: "Term 3",
        theme: "Sharing the Planet & How We Express Ourselves",
        dates: "14 Apr - 9 Jul 2026",
        events: [
            { date: "2026-04-14", title: "Term 3 Begins", type: "instructional", description: "New term starts" },
            { date: "2026-04-15", title: "Unit 5 Provocation", type: "instructional", description: "Provocation for Unit 5" },
            { date: "2026-04-21", title: "Eid al-Fitr", type: "holiday", description: "Public Holiday - Eid al-Fitr (tentative)" },
            { date: "2026-05-01", title: "Workers' Day", type: "holiday", description: "Public Holiday - Workers' Day Holiday" },
            { date: "2026-05-22", title: "Environmental Inquiry", type: "instructional", description: "Deep inquiry into environmental issues, stewardship" },
            { date: "2026-05-26", title: "Action Projects Week", type: "ib-events", description: "Action projects / community service" },
            { date: "2026-06-02", title: "Unit 6 Expression", type: "instructional", description: "How We Express Ourselves - arts, drama, media" },
            { date: "2026-06-15", title: "Eid al-Adha", type: "holiday", description: "Public Holiday - Eid al-Adha (date TBC)" },
            { date: "2026-06-23", title: "Summative Assessments", type: "assessment", description: "Week 11: Summative assessments, portfolios, exhibitions" },
            { date: "2026-06-30", title: "Year-End Reflection", type: "ib-events", description: "Year-End Reflection" },
            { date: "2026-07-07", title: "IB PYP Exhibition", type: "ib-events", description: "IB PYP Exhibition for G5/G6" },
            { date: "2026-07-09", title: "Term 3 Ends", type: "instructional", description: "End of Term 3 and Academic Year" },
            { date: "2026-07-10", title: "Teacher Retreat", type: "training", description: "Teacher Retreat & Training (2 days)" },
            { date: "2026-07-11", title: "Teacher Training", type: "training", description: "Teacher Retreat & Training continues" }
        ]
    },
    
    // Special IB Events throughout the year
    specialEvents: [
        { date: "2025-11-15", title: "Community Service Week", type: "ib-events", description: "Action & Service Week - Community service (linked to Who We Are)" },
        { date: "2026-02-10", title: "Heritage Fair", type: "ib-events", description: "Action & Service Week - History/heritage fair (Where We Are in Place & Time)" },
        { date: "2026-05-26", title: "Environmental Project Week", type: "ib-events", description: "Action & Service Week - Environmental project (Sharing the Planet)" },
        { date: "2025-10-14", title: "Literacy Week", type: "ib-events", description: "Literacy Week - Term 1" },
        { date: "2026-01-27", title: "Numeracy Week", type: "ib-events", description: "Numeracy Week - Term 2" },
        { date: "2026-05-12", title: "Literacy & Numeracy Week", type: "ib-events", description: "Literacy & Numeracy Week - Term 3" }
    ],
    
    // Daily Schedule for School Days (recurring Monday-Friday during term periods)
    dailySchedule: {
        "07:30": { 
            title: "Early Birds", 
            description: "Early morning activities", 
            duration: 30,
            endTime: "08:00"
        },
        "08:00": { 
            title: "Physical Education (Community)", 
            description: "PE class focusing on community building", 
            duration: 45,
            endTime: "08:45"
        },
        "08:45": { 
            title: "Freshen up break", 
            description: "Wednesday only - Time to freshen up", 
            days: [3],
            duration: 15,
            endTime: "09:00"
        },
        "09:00": { 
            title: "Snack", 
            description: "Morning snack break", 
            duration: 30,
            endTime: "09:30"
        },
        "09:30": { 
            title: "Morning Activity", 
            description: "Assembly/Reading Community/Chapel",
            duration: 45,
            endTime: "10:15",
            schedule: {
                1: "Assembly",
                2: "Reading Community",
                3: "Chapel",
                4: "Reading Community",
                5: "Assembly"
            }
        },
        "10:15": { title: "1st Period", description: "First academic period", duration: 45, endTime: "11:00" },
        "11:00": { title: "2nd Period", description: "Second academic period", duration: 45, endTime: "11:45" },
        "11:45": { title: "3rd Period", description: "Third academic period", duration: 45, endTime: "12:30" },
        "12:30": { title: "Lunch", description: "Lunch break", duration: 45, endTime: "13:15" },
        "13:15": { title: "4th Period", description: "Fourth academic period", duration: 45, endTime: "14:00" },
        "14:00": { title: "5th Period", description: "Fifth academic period", duration: 45, endTime: "14:45" },
        "14:45": { 
            title: "Reflection & Pre-planning", 
            description: "End of day reflection and planning", 
            days: [1,2,3,4,5],
            duration: 45,
            endTime: "15:30"
        }
    }
};

// Calendar state
let currentMonth = 8; // September (0-indexed)
let currentYear = 2025;
let currentView = 'month';
let currentWeekStart = null;

// Events view state
let eventsViewType = 'list';
let eventsFilter = 'all';
let eventsSearchQuery = '';

// Initialize calendar (public version - no editing)
function initializeApp() {
    initializeCalendar();
    bindEventListeners();
}

function initializeCalendar() {
    const today = new Date();
    currentWeekStart = getWeekStart(today);
    renderCalendar();
    updateMonthDisplay();
}

function bindEventListeners() {
    // Navigation buttons
    document.getElementById('prevMonth').addEventListener('click', previousMonth);
    document.getElementById('nextMonth').addEventListener('click', nextMonth);
    
    // View toggle buttons
    document.querySelectorAll('.view-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.view-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            const buttonText = this.textContent.toLowerCase().trim();
            let newView = buttonText;
            
            // Map button text to view names
            if (buttonText === 'month') newView = 'month';
            else if (buttonText === 'week') newView = 'week';
            else if (buttonText === 'year') newView = 'year';
            
            switchView(newView);
        });
    });
    
    // Sidebar navigation
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            const spanText = this.querySelector('span').textContent.toLowerCase();
            let view = 'month'; // default
            
            if (spanText === 'calendar') view = 'month';
            else if (spanText === 'today') view = 'today';
            else if (spanText === 'events') view = 'events';
            
            switchView(view);
        });
    });
    
    // Modal close buttons
    document.getElementById('modalClose').addEventListener('click', closeEventModal);
    document.getElementById('modalClose2').addEventListener('click', closeEventModal);
    
    // Modal overlay click to close
    document.getElementById('eventModal').addEventListener('click', function(e) {
        if (e.target === this) closeEventModal();
    });
    
    // Events view controls
    document.getElementById('eventsFilter').addEventListener('change', filterEvents);
    document.getElementById('eventsSearch').addEventListener('input', searchEvents);
    
    // Toggle buttons for events view
    document.querySelectorAll('.events-view .toggle-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.events-view .toggle-btn').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            eventsViewType = this.getAttribute('data-view');
            renderEventsView();
        });
    });
}

function renderCalendar() {
    if (currentView === 'month') {
        renderMonthView();
    } else if (currentView === 'week') {
        renderWeekView();
    } else if (currentView === 'year') {
        renderYearView();
    } else if (currentView === 'today') {
        renderTodayView();
    } else if (currentView === 'events') {
        renderEventsView();
    }
}

function switchView(view) {
    currentView = view;
    
    // Hide all views
    document.getElementById('monthView').style.display = 'none';
    document.getElementById('weekView').style.display = 'none';
    document.getElementById('yearView').style.display = 'none';
    document.getElementById('todayView').style.display = 'none';
    document.getElementById('eventsView').style.display = 'none';
    
    // Show selected view
    if (view === 'month') {
        document.getElementById('monthView').style.display = 'block';
        renderMonthView();
    } else if (view === 'week') {
        document.getElementById('weekView').style.display = 'block';
        renderWeekView();
    } else if (view === 'year') {
        document.getElementById('yearView').style.display = 'block';
        renderYearView();
    } else if (view === 'today') {
        document.getElementById('todayView').style.display = 'block';
        renderTodayView();
    } else if (view === 'events') {
        document.getElementById('eventsView').style.display = 'block';
        renderEventsView();
    }
    
    updateMonthDisplay();
}

// Copy essential functions from main script (removing edit functionality)
function renderMonthView() {
    const calendarBody = document.getElementById('calendarBody');
    calendarBody.innerHTML = '';
    
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const endDate = new Date(lastDay);
    endDate.setDate(endDate.getDate() + (6 - lastDay.getDay()));
    
    const currentDate = new Date(startDate);
    let dayCount = 0;
    
    while (currentDate <= endDate) {
        const dayElement = createDayElement(currentDate);
        calendarBody.appendChild(dayElement);
        
        currentDate.setDate(currentDate.getDate() + 1);
        dayCount++;
    }
}

function createDayElement(date) {
    const dayDiv = document.createElement('div');
    dayDiv.className = 'calendar-day';
    
    const isCurrentMonth = date.getMonth() === currentMonth;
    const isToday = isDateToday(date);
    
    if (!isCurrentMonth) {
        dayDiv.classList.add('other-month');
    }
    
    if (isToday) {
        dayDiv.classList.add('today');
    }
    
    const dayNumber = document.createElement('div');
    dayNumber.className = 'day-number';
    dayNumber.textContent = date.getDate();
    dayDiv.appendChild(dayNumber);
    
    // Add events for this date and determine background color
    const events = getEventsForDate(date, false); // Don't include schedule in month view
    const eventTypes = new Set();
    
    events.forEach(event => {
        const eventElement = createEventElement(event);
        dayDiv.appendChild(eventElement);
        eventTypes.add(event.type);
    });
    
    // Add background color class based on event types
    if (eventTypes.size > 1) {
        dayDiv.classList.add('has-multiple-events');
    } else if (eventTypes.size === 1) {
        const eventType = Array.from(eventTypes)[0];
        dayDiv.classList.add(`has-${eventType}`);
    }
    
    return dayDiv;
}

function createEventElement(event) {
    const eventDiv = document.createElement('div');
    eventDiv.className = `event ${event.type}`;
    eventDiv.textContent = event.title;
    eventDiv.title = event.description;
    
    // Public view - click to show details only (no editing)
    eventDiv.addEventListener('click', function(e) {
        e.stopPropagation();
        showEventDetails(event);
    });
    
    return eventDiv;
}

// Helper functions
function isWeekday(date) {
    const dayOfWeek = date.getDay();
    return dayOfWeek >= 1 && dayOfWeek <= 5;
}

function isWithinTermPeriod(date) {
    for (const term of academicCalendarData.termPeriods) {
        if (date >= term.startDate && date <= term.endDate) {
            return term;
        }
    }
    return null;
}

function isInstructionalDay(date) {
    if (!isWeekday(date)) {
        return false;
    }
    
    const termPeriod = isWithinTermPeriod(date);
    if (!termPeriod) {
        return false;
    }
    
    const dateString = formatDateForComparison(date);
    const allEvents = [
        ...academicCalendarData.term1.events,
        ...academicCalendarData.term2.events,
        ...academicCalendarData.term3.events,
        ...academicCalendarData.specialEvents
    ];
    
    const existingEvents = allEvents.filter(event => event.date === dateString);
    const hasOverridingEvent = existingEvents.some(event => 
        event.type !== 'instructional' && 
        ['vacation', 'holiday', 'assessment', 'training', 'ib-events'].includes(event.type)
    );
    
    return !hasOverridingEvent;
}

function getEventsForDate(date, includeSchedule = false) {
    const dateString = formatDateForComparison(date);
    const allEvents = [
        ...academicCalendarData.term1.events,
        ...academicCalendarData.term2.events,
        ...academicCalendarData.term3.events,
        ...academicCalendarData.specialEvents
    ];
    
    const explicitEvents = allEvents.filter(event => event.date === dateString);
    
    const hasInstructionalEvent = explicitEvents.some(event => event.type === 'instructional');
    const hasNonInstructionalEvent = explicitEvents.some(event => event.type !== 'instructional');
    
    if (isInstructionalDay(date) && !hasNonInstructionalEvent && !hasInstructionalEvent) {
        const termPeriod = isWithinTermPeriod(date);
        const autoEvent = {
            date: dateString,
            title: `${termPeriod.name} - Instructional Day`,
            type: 'instructional',
            description: 'Regular teaching day with full schedule',
            automatic: true
        };
        explicitEvents.push(autoEvent);
    }
    
    // Add daily schedule events for school days (only if requested)
    if (includeSchedule) {
        const dayOfWeek = date.getDay();
        if (isInstructionalDay(date) || hasInstructionalEvent) {
            const scheduleEvents = getDailyScheduleEvents(date, dayOfWeek);
            explicitEvents.push(...scheduleEvents);
        }
    }
    
    return explicitEvents;
}

function getDailyScheduleForDate(date) {
    if (!isInstructionalDay(date)) {
        return [];
    }
    
    const dayOfWeek = date.getDay();
    const scheduleItems = [];
    
    Object.entries(academicCalendarData.dailySchedule).forEach(([time, activity]) => {
        if (activity.days && !activity.days.includes(dayOfWeek)) {
            return;
        }
        
        let activityTitle = activity.title;
        if (activity.schedule && activity.schedule[dayOfWeek]) {
            activityTitle = activity.schedule[dayOfWeek];
        }
        
        scheduleItems.push({
            time: time,
            endTime: activity.endTime,
            duration: activity.duration,
            title: activityTitle,
            description: activity.description,
            type: 'schedule'
        });
    });
    
    scheduleItems.sort((a, b) => a.time.localeCompare(b.time));
    return scheduleItems;
}

function getDailyScheduleEvents(date, dayOfWeek) {
    const scheduleEvents = [];
    const dateString = formatDateForComparison(date);
    
    if (dayOfWeek >= 1 && dayOfWeek <= 5) {
        const morningActivity = academicCalendarData.dailySchedule["09:30"];
        let activityTitle = morningActivity.title;
        
        if (morningActivity.schedule && morningActivity.schedule[dayOfWeek]) {
            activityTitle = morningActivity.schedule[dayOfWeek];
        }
        
        scheduleEvents.push({
            date: dateString,
            title: `9:30 - ${activityTitle}`,
            type: 'schedule',
            description: `Morning activity: ${activityTitle}`,
            time: '09:30',
            automatic: true
        });
    }
    
    const keyTimes = [
        { time: "08:00", event: academicCalendarData.dailySchedule["08:00"] },
        { time: "10:15", event: academicCalendarData.dailySchedule["10:15"] },
        { time: "12:30", event: academicCalendarData.dailySchedule["12:30"] },
        { time: "14:45", event: academicCalendarData.dailySchedule["14:45"] }
    ];
    
    keyTimes.forEach(({ time, event }) => {
        if (!event.days || event.days.includes(dayOfWeek)) {
            scheduleEvents.push({
                date: dateString,
                title: `${time} - ${event.title}`,
                type: 'schedule',
                description: event.description,
                time: time,
                automatic: true
            });
        }
    });
    
    if (dayOfWeek === 3) {
        const breakEvent = academicCalendarData.dailySchedule["08:45"];
        scheduleEvents.push({
            date: dateString,
            title: `8:45 - ${breakEvent.title}`,
            type: 'schedule',
            description: breakEvent.description,
            time: '08:45',
            automatic: true
        });
    }
    
    return scheduleEvents;
}

function formatDateForComparison(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function isDateToday(date) {
    const today = new Date();
    return date.getDate() === today.getDate() &&
           date.getMonth() === today.getMonth() &&
           date.getFullYear() === today.getFullYear();
}

// Public view modal (read-only)
function showEventDetails(event) {
    document.getElementById('modalTitle').textContent = event.title;
    
    const modalBody = document.getElementById('modalBody');
    
    let timeInfo = '';
    if (event.custom && !event.allDay) {
        timeInfo = `
            <div class="event-time">
                <strong>Time:</strong> ${event.startTime} - ${event.endTime}
            </div>
        `;
    }
    
    modalBody.innerHTML = `
        <div class="event-details">
            <div class="event-type">
                <span class="color-dot ${event.type}"></span>
                <span>${getEventTypeName(event.type)}</span>
            </div>
            <div class="event-date">
                <strong>Date:</strong> ${formatDateForDisplay(event.date)}
            </div>
            ${timeInfo}
            <div class="event-description">
                <strong>Description:</strong> ${event.description}
            </div>
            ${getTermInfo(event.date)}
            <div class="public-view-notice" style="margin-top: 1rem; padding: 0.5rem; background: #f0f9ff; border-radius: 0.5rem; color: #0369a1; font-size: 0.875rem;">
                <i class="fas fa-eye"></i> Public View - Read Only
            </div>
        </div>
    `;
    
    document.getElementById('eventModal').classList.add('active');
}

function closeEventModal() {
    document.getElementById('eventModal').classList.remove('active');
}

function getEventTypeName(type) {
    const typeNames = {
        'instructional': 'Instructional Week',
        'vacation': 'Mid-term Break / Vacation',
        'holiday': 'Public Holiday',
        'assessment': 'Assessment / Conference',
        'training': 'Teacher Training / PD',
        'ib-events': 'IB Special Event',
        'schedule': 'Daily Schedule'
    };
    return typeNames[type] || 'Event';
}

function formatDateForDisplay(dateString) {
    const date = new Date(dateString);
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    return `${monthNames[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
}

function getTermInfo(dateString) {
    const date = new Date(dateString);
    let termInfo = '';
    
    if (date >= new Date(2025, 8, 9) && date <= new Date(2025, 11, 18)) {
        termInfo = `
            <div class="term-info">
                <strong>Term:</strong> ${academicCalendarData.term1.name} (${academicCalendarData.term1.dates})<br>
                <strong>Theme:</strong> ${academicCalendarData.term1.theme}
            </div>
        `;
    } else if (date >= new Date(2026, 0, 6) && date <= new Date(2026, 2, 26)) {
        termInfo = `
            <div class="term-info">
                <strong>Term:</strong> ${academicCalendarData.term2.name} (${academicCalendarData.term2.dates})<br>
                <strong>Theme:</strong> ${academicCalendarData.term2.theme}
            </div>
        `;
    } else if (date >= new Date(2026, 3, 14) && date <= new Date(2026, 6, 9)) {
        termInfo = `
            <div class="term-info">
                <strong>Term:</strong> ${academicCalendarData.term3.name} (${academicCalendarData.term3.dates})<br>
                <strong>Theme:</strong> ${academicCalendarData.term3.theme}
            </div>
        `;
    }
    
    return termInfo;
}

// Navigation functions
function previousMonth() {
    if (currentView === 'month') {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderMonthView();
    } else if (currentView === 'week') {
        currentWeekStart.setDate(currentWeekStart.getDate() - 7);
        renderWeekView();
    }
    updateMonthDisplay();
}

function nextMonth() {
    if (currentView === 'month') {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderMonthView();
    } else if (currentView === 'week') {
        currentWeekStart.setDate(currentWeekStart.getDate() + 7);
        renderWeekView();
    }
    updateMonthDisplay();
}

function updateMonthDisplay() {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    if (currentView === 'month') {
        document.getElementById('currentMonth').textContent = 
            `${monthNames[currentMonth]} ${currentYear}`;
    } else if (currentView === 'week') {
        const weekEnd = new Date(currentWeekStart);
        weekEnd.setDate(weekEnd.getDate() + 6);
        document.getElementById('currentMonth').textContent = 
            `${monthNames[currentWeekStart.getMonth()]} ${currentWeekStart.getDate()} - ${monthNames[weekEnd.getMonth()]} ${weekEnd.getDate()}, ${currentYear}`;
    } else if (currentView === 'year') {
        document.getElementById('currentMonth').textContent = `${currentYear}`;
    } else if (currentView === 'today') {
        document.getElementById('currentMonth').textContent = 
            `Today - ${monthNames[new Date().getMonth()]} ${new Date().getDate()}, ${new Date().getFullYear()}`;
    } else if (currentView === 'events') {
        document.getElementById('currentMonth').textContent = 'All Events';
    }
}

function getWeekStart(date) {
    const weekStart = new Date(date);
    weekStart.setDate(date.getDate() - date.getDay());
    return weekStart;
}

// Add minimal week view, year view, today view, and events view functions
function renderWeekView() {
    renderWeekHeader();
    renderWeekBody();
}

function renderWeekHeader() {
    const weekHeader = document.getElementById('weekHeader');
    weekHeader.innerHTML = '';
    
    // Time header
    const timeHeader = document.createElement('div');
    timeHeader.className = 'week-time-header';
    timeHeader.textContent = 'Time';
    weekHeader.appendChild(timeHeader);
    
    // Day headers
    const weekStart = new Date(currentWeekStart);
    for (let i = 0; i < 7; i++) {
        const date = new Date(weekStart);
        date.setDate(date.getDate() + i);
        
        const dayHeader = document.createElement('div');
        dayHeader.className = 'week-day-header';
        
        if (isDateToday(date)) {
            dayHeader.classList.add('today');
        }
        
        const dayName = document.createElement('div');
        dayName.className = 'week-day-name';
        dayName.textContent = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][date.getDay()];
        
        const dayNumber = document.createElement('div');
        dayNumber.className = 'week-day-number';
        dayNumber.textContent = date.getDate();
        
        dayHeader.appendChild(dayName);
        dayHeader.appendChild(dayNumber);
        weekHeader.appendChild(dayHeader);
    }
}

function renderWeekBody() {
    const weekBody = document.getElementById('weekBody');
    weekBody.innerHTML = '';
    
    // Enhanced time slots to match daily schedule
    const timeSlots = [
        '7:30 AM', '8:00 AM', '8:45 AM', '9:00 AM', '9:30 AM', '10:15 AM', 
        '11:00 AM', '11:45 AM', '12:30 PM', '1:15 PM', '2:00 PM', '2:45 PM', '3:30 PM'
    ];
    
    timeSlots.forEach(time => {
        // Time label
        const timeSlot = document.createElement('div');
        timeSlot.className = 'week-time-slot';
        timeSlot.textContent = time;
        weekBody.appendChild(timeSlot);
        
        // Day slots for this time
        const weekStart = new Date(currentWeekStart);
        for (let i = 0; i < 7; i++) {
            const date = new Date(weekStart);
            date.setDate(date.getDate() + i);
            
            const daySlot = document.createElement('div');
            daySlot.className = 'week-day-slot';
            
            // Get daily schedule for this date and time
            const dailySchedule = getDailyScheduleForDate(date);
            const scheduleForTime = dailySchedule.filter(item => 
                item.time === convertTo24Hour(time) || 
                (item.time <= convertTo24Hour(time) && item.endTime > convertTo24Hour(time))
            );
            
            // Add schedule events for this time slot
            scheduleForTime.forEach(scheduleItem => {
                const scheduleElement = createWeekScheduleElement(scheduleItem);
                daySlot.appendChild(scheduleElement);
            });
            
            // Add regular calendar events
            const events = getEventsForDate(date);
            events.forEach(event => {
                // Only show non-automatic instructional events in week view
                if (event.type !== 'instructional' || !event.automatic) {
                    const eventElement = createWeekEventElement(event);
                    daySlot.appendChild(eventElement);
                }
            });
            
            weekBody.appendChild(daySlot);
        }
    });
}

function convertTo24Hour(time12h) {
    const [time, modifier] = time12h.split(' ');
    let [hours, minutes] = time.split(':');
    if (hours === '12') {
        hours = '00';
    }
    if (modifier === 'PM') {
        hours = parseInt(hours, 10) + 12;
    }
    return `${hours.toString().padStart(2, '0')}:${minutes || '00'}`;
}

function createWeekScheduleElement(scheduleItem) {
    const scheduleDiv = document.createElement('div');
    scheduleDiv.className = 'week-schedule-item schedule';
    
    const title = document.createElement('div');
    title.className = 'schedule-title';
    title.textContent = scheduleItem.title;
    
    const duration = document.createElement('div');
    duration.className = 'schedule-duration';
    duration.textContent = `${scheduleItem.duration} min`;
    
    scheduleDiv.appendChild(title);
    scheduleDiv.appendChild(duration);
    
    scheduleDiv.title = `${scheduleItem.time} - ${scheduleItem.endTime}: ${scheduleItem.description}`;
    
    // Public view - click to show details only (no editing)
    scheduleDiv.addEventListener('click', function(e) {
        e.stopPropagation();
        showScheduleDetails(scheduleItem);
    });
    
    return scheduleDiv;
}

function createWeekEventElement(event) {
    const eventDiv = document.createElement('div');
    eventDiv.className = `week-event ${event.type}`;
    eventDiv.textContent = event.title;
    eventDiv.title = event.description;
    
    // Public view - click to show details only (no editing)
    eventDiv.addEventListener('click', function(e) {
        e.stopPropagation();
        showEventDetails(event);
    });
    
    return eventDiv;
}

function showScheduleDetails(scheduleItem) {
    // Show schedule item details in modal for public view
    document.getElementById('modalTitle').textContent = scheduleItem.title;
    
    const modalBody = document.getElementById('modalBody');
    modalBody.innerHTML = `
        <div class="event-details">
            <div class="event-type">
                <span class="color-dot schedule"></span>
                <span>Daily Schedule</span>
            </div>
            <div class="event-time">
                <strong>Time:</strong> ${scheduleItem.time} - ${scheduleItem.endTime}
            </div>
            <div class="event-duration">
                <strong>Duration:</strong> ${scheduleItem.duration} minutes
            </div>
            <div class="event-description">
                <strong>Description:</strong> ${scheduleItem.description}
            </div>
            <div class="public-view-notice" style="margin-top: 1rem; padding: 0.5rem; background: #f0f9ff; border-radius: 0.5rem; color: #0369a1; font-size: 0.875rem;">
                <i class="fas fa-eye"></i> Public View - Read Only
            </div>
        </div>
    `;
    
    document.getElementById('eventModal').classList.add('active');
}

function renderYearView() {
    document.getElementById('yearTitle').textContent = currentYear;
    const monthsGrid = document.getElementById('monthsGrid');
    monthsGrid.innerHTML = '';
    
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    for (let month = 0; month < 12; month++) {
        const monthCard = createMonthCard(month, currentYear);
        monthsGrid.appendChild(monthCard);
    }
}

function createMonthCard(month, year) {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const monthCard = document.createElement('div');
    monthCard.className = 'month-card';
    monthCard.addEventListener('click', () => {
        currentMonth = month;
        currentYear = year;
        switchView('month');
    });
    
    // Month header
    const monthHeader = document.createElement('div');
    monthHeader.className = 'month-header';
    
    const monthName = document.createElement('div');
    monthName.className = 'month-name';
    monthName.textContent = monthNames[month];
    monthHeader.appendChild(monthName);
    
    // Mini calendar
    const miniCalendar = document.createElement('div');
    miniCalendar.className = 'month-mini-calendar';
    
    // Day headers
    const dayHeaders = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
    dayHeaders.forEach(day => {
        const dayHeader = document.createElement('div');
        dayHeader.className = 'mini-day-header';
        dayHeader.textContent = day;
        miniCalendar.appendChild(dayHeader);
    });
    
    // Create mini calendar grid
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const endDate = new Date(lastDay);
    endDate.setDate(endDate.getDate() + (6 - lastDay.getDay()));
    
    const currentDate = new Date(startDate);
    
    while (currentDate <= endDate) {
        const dayElement = createMiniDayElement(currentDate, month);
        miniCalendar.appendChild(dayElement);
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    const monthStats = createMonthStats(month, year);
    
    monthCard.appendChild(monthHeader);
    monthCard.appendChild(miniCalendar);
    monthCard.appendChild(monthStats);
    
    return monthCard;
}

function createMiniDayElement(date, displayMonth) {
    const dayDiv = document.createElement('div');
    dayDiv.className = 'mini-day';
    dayDiv.textContent = date.getDate();
    
    const isCurrentMonth = date.getMonth() === displayMonth;
    const isToday = isDateToday(date);
    
    if (!isCurrentMonth) {
        dayDiv.classList.add('other-month');
    }
    
    if (isToday) {
        dayDiv.classList.add('today');
    }
    
    // Check for events
    const events = getEventsForDate(date);
    if (events.length > 0) {
        dayDiv.classList.add('has-events');
        
        // Add specific event type class for the dot color
        const eventTypes = new Set(events.map(e => e.type));
        if (eventTypes.size === 1) {
            const eventType = Array.from(eventTypes)[0];
            dayDiv.classList.add(`has-${eventType}`);
        }
    }
    
    // Click handler to jump to specific day in month view
    dayDiv.addEventListener('click', (e) => {
        e.stopPropagation();
        currentMonth = date.getMonth();
        currentYear = date.getFullYear();
        switchView('month');
    });
    
    return dayDiv;
}

function createMonthStats(month, year) {
    const statsDiv = document.createElement('div');
    statsDiv.className = 'month-stats';
    
    // Get all events for this month
    const monthStart = new Date(year, month, 1);
    const monthEnd = new Date(year, month + 1, 0);
    
    const allEvents = [
        ...academicCalendarData.term1.events,
        ...academicCalendarData.term2.events,
        ...academicCalendarData.term3.events,
        ...academicCalendarData.specialEvents
    ];
    
    const monthEvents = allEvents.filter(event => {
        const eventDate = new Date(event.date);
        return eventDate >= monthStart && eventDate <= monthEnd;
    });
    
    // Count events by type
    const eventCounts = {
        instructional: 0,
        vacation: 0,
        holiday: 0,
        assessment: 0,
        training: 0,
        'ib-events': 0
    };
    
    monthEvents.forEach(event => {
        eventCounts[event.type]++;
    });
    
    // Display non-zero counts
    const typeNames = {
        'instructional': 'Instructional',
        'vacation': 'Vacations',
        'holiday': 'Holidays',
        'assessment': 'Assessments',
        'training': 'Training',
        'ib-events': 'IB Events'
    };
    
    Object.entries(eventCounts).forEach(([type, count]) => {
        if (count > 0) {
            const statItem = document.createElement('div');
            statItem.className = 'stat-item';
            
            const statLabel = document.createElement('div');
            statLabel.className = 'stat-label';
            
            const colorDot = document.createElement('div');
            colorDot.className = `color-dot ${type}`;
            
            const labelText = document.createElement('span');
            labelText.textContent = typeNames[type];
            
            statLabel.appendChild(colorDot);
            statLabel.appendChild(labelText);
            
            const statCount = document.createElement('div');
            statCount.className = 'stat-count';
            statCount.textContent = count;
            
            statItem.appendChild(statLabel);
            statItem.appendChild(statCount);
            statsDiv.appendChild(statItem);
        }
    });
    
    // If no events, show a message
    if (monthEvents.length === 0) {
        const noEvents = document.createElement('div');
        noEvents.className = 'stat-item';
        noEvents.innerHTML = '<span style="color: #94a3b8; font-style: italic;">No events scheduled</span>';
        statsDiv.appendChild(noEvents);
    }
    
    return statsDiv;
}

function renderTodayView() {
    const today = new Date();
    updateTodayHeader(today);
    renderTodayEvents(today);
    renderTodaySchedule(today);
    renderTodayStats(today);
}

function updateTodayHeader(date) {
    const monthNames = [
        'January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const dayNames = [
        'Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'
    ];
    
    const dateStr = `${monthNames[date.getMonth()]} ${date.getDate()}`;
    const dayStr = dayNames[date.getDay()];
    
    document.getElementById('todayDate').textContent = dateStr;
    document.getElementById('todayDay').textContent = dayStr;
}

function renderTodayEvents(date) {
    const eventsList = document.getElementById('todayEventsList');
    const todayEvents = getEventsForDate(date, true);
    
    if (todayEvents.length === 0) {
        eventsList.innerHTML = `
            <div class="no-events">
                <div class="no-events-icon">
                    <i class="fas fa-calendar-check"></i>
                </div>
                <div class="no-events-text">No events scheduled for today</div>
            </div>
        `;
        return;
    }
    
    eventsList.innerHTML = '';
    
    todayEvents.forEach(event => {
        const eventItem = document.createElement('div');
        eventItem.className = `today-event-item ${event.type}`;
        eventItem.addEventListener('click', () => showEventDetails(event));
        
        let timeDisplay = 'All Day';
        if (event.custom && !event.allDay) {
            timeDisplay = `${event.startTime} - ${event.endTime}`;
        }
        
        eventItem.innerHTML = `
            <div class="event-time-badge">${timeDisplay}</div>
            <div class="event-details">
                <div class="event-title">${event.title}</div>
                <div class="event-description">${event.description}</div>
            </div>
            <div class="event-type-badge" style="background-color: var(--${event.type}-color, #3b82f6); color: white;">
                ${getEventTypeName(event.type)}
            </div>
        `;
        
        eventsList.appendChild(eventItem);
    });
}

function renderTodaySchedule(date) {
    const timeline = document.getElementById('scheduleTimeline');
    const dailySchedule = getDailyScheduleForDate(date);
    const todayEvents = getEventsForDate(date);
    
    const allItems = [...dailySchedule];
    
    todayEvents.forEach(event => {
        if (event.type !== 'instructional' || !event.automatic) {
            allItems.push({
                time: event.custom && !event.allDay ? event.startTime : 'All Day',
                title: event.title,
                description: event.description,
                type: event.type,
                duration: null
            });
        }
    });
    
    if (allItems.length === 0) {
        timeline.innerHTML = `
            <div class="timeline-item">
                <div class="timeline-time">All Day</div>
                <div class="timeline-content">No scheduled activities - free day!</div>
            </div>
        `;
        return;
    }
    
    timeline.innerHTML = '';
    
    allItems.sort((a, b) => {
        if (a.time === 'All Day') return 1;
        if (b.time === 'All Day') return -1;
        return a.time.localeCompare(b.time);
    });
    
    allItems.forEach(item => {
        const timelineItem = document.createElement('div');
        timelineItem.className = `timeline-item ${item.type || 'event'}`;
        
        let timeDisplay = item.time;
        if (item.endTime && item.duration) {
            timeDisplay = `${item.time} - ${item.endTime}`;
        }
        
        let durationDisplay = '';
        if (item.duration) {
            durationDisplay = `<span class="duration-badge">${item.duration} min</span>`;
        }
        
        timelineItem.innerHTML = `
            <div class="timeline-time">${timeDisplay}</div>
            <div class="timeline-content">
                <div class="timeline-title">${item.title}</div>
                <div class="timeline-description">${item.description || ''}</div>
                ${durationDisplay}
            </div>
        `;
        timeline.appendChild(timelineItem);
    });
}

function renderTodayStats(date) {
    const statsGrid = document.getElementById('todayStatsGrid');
    statsGrid.innerHTML = '';
    
    // Count today's events by type
    const todayEvents = getEventsForDate(date);
    const eventCounts = {};
    
    todayEvents.forEach(event => {
        eventCounts[event.type] = (eventCounts[event.type] || 0) + 1;
    });
    
    // Get daily schedule for today
    const dailySchedule = getDailyScheduleForDate(date);
    const totalScheduleTime = dailySchedule.reduce((total, item) => total + item.duration, 0);
    
    // Create stats cards
    const stats = [
        {
            title: 'Total Events',
            value: todayEvents.length,
            icon: 'fas fa-calendar-day',
            color: '#3b82f6'
        },
        {
            title: 'Schedule Items',
            value: dailySchedule.length,
            icon: 'fas fa-clock',
            color: '#10b981'
        },
        {
            title: 'Total Minutes',
            value: totalScheduleTime,
            icon: 'fas fa-stopwatch',
            color: '#f59e0b'
        },
        {
            title: 'Day Type',
            value: isInstructionalDay(date) ? 'School Day' : 'Free Day',
            icon: 'fas fa-graduation-cap',
            color: '#8b5cf6'
        }
    ];
    
    stats.forEach(stat => {
        const statCard = document.createElement('div');
        statCard.className = 'stat-card';
        
        statCard.innerHTML = `
            <div class="stat-icon" style="background-color: ${stat.color};">
                <i class="${stat.icon}"></i>
            </div>
            <div class="stat-content">
                <div class="stat-value">${stat.value}</div>
                <div class="stat-title">${stat.title}</div>
            </div>
        `;
        
        statsGrid.appendChild(statCard);
    });
}

function renderEventsView() {
    renderEventsHeader();
    renderEventsList();
    bindEventsViewListeners();
}

function renderEventsHeader() {
    // Events header is already in HTML, just update counts
    updateEventsCount();
}

function renderEventsList() {
    const eventsList = document.getElementById('eventsList');
    const eventsGrid = document.getElementById('eventsGrid');
    
    // Get all events
    const allEvents = [
        ...academicCalendarData.term1.events,
        ...academicCalendarData.term2.events,
        ...academicCalendarData.term3.events,
        ...academicCalendarData.specialEvents
    ];
    
    // Apply filters
    const filteredEvents = filterEventsList(allEvents);
    
    // Clear existing content
    eventsList.innerHTML = '';
    eventsGrid.innerHTML = '';
    
    if (filteredEvents.length === 0) {
        const noEventsMessage = `
            <div class="no-events-message">
                <div class="no-events-icon">
                    <i class="fas fa-search"></i>
                </div>
                <div class="no-events-text">No events found</div>
                <div class="no-events-subtext">Try adjusting your search or filter criteria</div>
            </div>
        `;
        eventsList.innerHTML = noEventsMessage;
        eventsGrid.innerHTML = noEventsMessage;
        return;
    }
    
    // Sort events by date
    filteredEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
    
    // Render based on current view type
    if (eventsViewType === 'list') {
        filteredEvents.forEach(event => {
            const eventItem = createEventListItem(event);
            eventsList.appendChild(eventItem);
        });
    } else {
        filteredEvents.forEach(event => {
            const eventCard = createEventGridCard(event);
            eventsGrid.appendChild(eventCard);
        });
    }
}

function filterEventsList(events) {
    let filtered = [...events];
    
    // Apply type filter
    if (eventsFilter !== 'all') {
        filtered = filtered.filter(event => event.type === eventsFilter);
    }
    
    // Apply search filter
    if (eventsSearchQuery) {
        const query = eventsSearchQuery.toLowerCase();
        filtered = filtered.filter(event => 
            event.title.toLowerCase().includes(query) ||
            event.description.toLowerCase().includes(query)
        );
    }
    
    return filtered;
}

function createEventListItem(event) {
    const eventItem = document.createElement('div');
    eventItem.className = `event-list-item ${event.type}`;
    eventItem.addEventListener('click', () => showEventDetails(event));
    
    const eventDate = new Date(event.date);
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                        'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    eventItem.innerHTML = `
        <div class="event-date-badge">
            <div class="event-month">${monthNames[eventDate.getMonth()]}</div>
            <div class="event-day">${eventDate.getDate()}</div>
        </div>
        <div class="event-content">
            <div class="event-title">${event.title}</div>
            <div class="event-description">${event.description}</div>
            <div class="event-meta">
                <span class="event-type-label ${event.type}">${getEventTypeName(event.type)}</span>
                <span class="event-full-date">${formatDateForDisplay(event.date)}</span>
            </div>
        </div>
        <div class="event-actions">
            <button class="event-view-btn" onclick="event.stopPropagation(); showEventDetails(${JSON.stringify(event).replace(/"/g, '&quot;')})">
                <i class="fas fa-eye"></i>
                View
            </button>
        </div>
    `;
    
    return eventItem;
}

function createEventGridCard(event) {
    const eventCard = document.createElement('div');
    eventCard.className = `event-grid-card ${event.type}`;
    eventCard.addEventListener('click', () => showEventDetails(event));
    
    const eventDate = new Date(event.date);
    
    eventCard.innerHTML = `
        <div class="event-card-header">
            <div class="event-type-badge ${event.type}">
                <div class="color-dot ${event.type}"></div>
                <span>${getEventTypeName(event.type)}</span>
            </div>
            <div class="event-date">${formatDateForDisplay(event.date)}</div>
        </div>
        <div class="event-card-body">
            <h3 class="event-card-title">${event.title}</h3>
            <p class="event-card-description">${event.description}</p>
        </div>
        <div class="event-card-footer">
            <button class="event-view-btn" onclick="event.stopPropagation(); showEventDetails(${JSON.stringify(event).replace(/"/g, '&quot;')})">
                <i class="fas fa-eye"></i>
                View Details
            </button>
        </div>
    `;
    
    return eventCard;
}

function updateEventsCount() {
    const allEvents = [
        ...academicCalendarData.term1.events,
        ...academicCalendarData.term2.events,
        ...academicCalendarData.term3.events,
        ...academicCalendarData.specialEvents
    ];
    
    const filteredEvents = filterEventsList(allEvents);
    const eventsCount = document.getElementById('eventsCount');
    
    if (filteredEvents.length === allEvents.length) {
        eventsCount.textContent = `${allEvents.length} total events`;
    } else {
        eventsCount.textContent = `${filteredEvents.length} of ${allEvents.length} events`;
    }
    
    // Show/hide clear filters button
    const clearFilters = document.getElementById('clearFilters');
    if (eventsFilter !== 'all' || eventsSearchQuery) {
        clearFilters.style.display = 'block';
    } else {
        clearFilters.style.display = 'none';
    }
}

function bindEventsViewListeners() {
    // Filter dropdown functionality
    const filterButton = document.getElementById('filterButton');
    const filterMenu = document.getElementById('filterMenu');
    
    if (filterButton && filterMenu) {
        filterButton.addEventListener('click', () => {
            filterMenu.classList.toggle('active');
        });
        
        // Close filter menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!filterButton.contains(e.target) && !filterMenu.contains(e.target)) {
                filterMenu.classList.remove('active');
            }
        });
        
        // Filter option clicks
        filterMenu.querySelectorAll('.filter-option').forEach(option => {
            option.addEventListener('click', () => {
                const filter = option.getAttribute('data-filter');
                
                // Update filter state
                eventsFilter = filter;
                
                // Update UI
                filterMenu.querySelectorAll('.filter-option').forEach(opt => opt.classList.remove('selected'));
                option.classList.add('selected');
                
                // Update button text
                const filterText = option.textContent.trim();
                filterButton.querySelector('span').textContent = filterText;
                
                // Close menu and refresh view
                filterMenu.classList.remove('active');
                renderEventsList();
                updateEventsCount();
            });
        });
    }
    
    // View toggle buttons
    document.querySelectorAll('.events-view .view-toggle').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.events-view .view-toggle').forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            eventsViewType = this.getAttribute('data-view');
            
            // Show/hide appropriate view
            if (eventsViewType === 'list') {
                document.getElementById('eventsList').classList.add('active');
                document.getElementById('eventsGrid').classList.remove('active');
            } else {
                document.getElementById('eventsList').classList.remove('active');
                document.getElementById('eventsGrid').classList.add('active');
            }
            
            renderEventsList();
        });
    });
    
    // Clear filters button
    const clearFilters = document.getElementById('clearFilters');
    if (clearFilters) {
        clearFilters.addEventListener('click', () => {
            eventsFilter = 'all';
            eventsSearchQuery = '';
            
            // Reset UI
            document.getElementById('eventsSearch').value = '';
            document.querySelector('.filter-option[data-filter="all"]').click();
            
            renderEventsList();
            updateEventsCount();
        });
    }
}

function filterEvents() {
    eventsFilter = document.getElementById('eventsFilter').value;
    renderEventsList();
    updateEventsCount();
}

function searchEvents() {
    eventsSearchQuery = document.getElementById('eventsSearch').value;
    renderEventsList();
    updateEventsCount();
}

// Helper function for jumping to today
function jumpToToday() {
    const today = new Date();
    currentMonth = today.getMonth();
    currentYear = today.getFullYear();
    currentWeekStart = getWeekStart(today);
}

// Initialize the public calendar
document.addEventListener('DOMContentLoaded', initializeApp);