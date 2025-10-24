// Liberty Lyceum Academic Calendar Data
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
            // Week 1-2: Tuning in
            { date: "2025-09-09", title: "Term 1 Begins", type: "instructional", description: "Tuning in, class agreements, Learner Profile intro" },
            { date: "2025-09-10", title: "Unit 1 Provocation", type: "instructional", description: "Introduction to 'Who We Are' theme" },
            { date: "2025-09-22", title: "Founders' Day", type: "holiday", description: "Public Holiday - Founders' Day Observed" },
            
            // Week 3-6: Lines of Inquiry
            { date: "2025-09-23", title: "Unit 1 Deep Inquiry", type: "instructional", description: "Lines of Inquiry for Unit 1" },
            { date: "2025-10-20", title: "Formative Assessments", type: "assessment", description: "Week 7: Formative assessments, student reflection" },
            
            // Mid-term break
            { date: "2025-10-31", title: "Mid-Term Break Starts", type: "vacation", description: "31 Oct - 3 Nov: Mid-Term Break" },
            { date: "2025-11-01", title: "Mid-Term Break", type: "vacation", description: "Mid-Term Break continues" },
            { date: "2025-11-02", title: "Mid-Term Break", type: "vacation", description: "Mid-Term Break continues" },
            { date: "2025-11-03", title: "Mid-Term Break Ends", type: "vacation", description: "Last day of Mid-Term Break" },
            
            // Unit 2 begins
            { date: "2025-11-04", title: "Unit 2 Begins", type: "instructional", description: "How We Organize Ourselves theme starts" },
            { date: "2025-11-24", title: "Consolidation Projects", type: "instructional", description: "Week 11-12: Consolidation, projects, action" },
            { date: "2025-12-05", title: "Farmer's Day", type: "holiday", description: "Public Holiday - Farmer's Day" },
            
            // Term assessments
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
            duration: 30, // 30 minutes
            endTime: "08:00"
        },
        "08:00": { 
            title: "Physical Education (Community)", 
            description: "PE class focusing on community building", 
            duration: 45, // 45 minutes
            endTime: "08:45"
        },
        "08:45": { 
            title: "Freshen up break", 
            description: "Wednesday only - Time to freshen up", 
            days: [3], // Wednesday only
            duration: 15, // 15 minutes
            endTime: "09:00"
        },
        "09:00": { 
            title: "Snack", 
            description: "Morning snack break", 
            duration: 30, // 30 minutes
            endTime: "09:30"
        },
        "09:30": { 
            title: "Morning Activity", 
            description: "Assembly/Reading Community/Chapel",
            duration: 45, // 45 minutes
            endTime: "10:15",
            schedule: {
                1: "Assembly", // Monday
                2: "Reading Community", // Tuesday  
                3: "Chapel", // Wednesday
                4: "Reading Community", // Thursday
                5: "Assembly" // Friday
            }
        },
        "10:15": { 
            title: "1st Period", 
            description: "First academic period", 
            duration: 45, // 45 minutes
            endTime: "11:00"
        },
        "11:00": { 
            title: "2nd Period", 
            description: "Second academic period", 
            duration: 45, // 45 minutes
            endTime: "11:45"
        },
        "11:45": { 
            title: "3rd Period", 
            description: "Third academic period", 
            duration: 45, // 45 minutes
            endTime: "12:30"
        },
        "12:30": { 
            title: "Lunch", 
            description: "Lunch break", 
            duration: 45, // 45 minutes
            endTime: "13:15"
        },
        "13:15": { 
            title: "4th Period", 
            description: "Fourth academic period", 
            duration: 45, // 45 minutes
            endTime: "14:00"
        },
        "14:00": { 
            title: "5th Period", 
            description: "Fifth academic period", 
            duration: 45, // 45 minutes
            endTime: "14:45"
        },
        "14:45": { 
            title: "Reflection & Pre-planning", 
            description: "End of day reflection and planning", 
            days: [1,2,3,4,5], // Monday to Friday
            duration: 45, // 45 minutes
            endTime: "15:30"
        }
    }
};

// Calendar state
let currentMonth = 8; // September (0-indexed)
let currentYear = 2025;
let currentView = 'month';
let currentWeekStart = null; // For week view
let customEvents = []; // Store user-added events

// Events view state
let eventsViewType = 'list'; // 'list' or 'grid'
let eventsFilter = 'all';
let eventsSearchQuery = '';

// Initialize calendar
function initializeApp() {
    loadCustomEvents();
    initializeSettings();
    initializeCalendar();
    bindEventListeners();
}

function initializeCalendar() {
    // Initialize week start to current week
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
            const newView = this.textContent.toLowerCase();
            switchView(newView);
        });
    });
    
    // Modal controls
    document.getElementById('modalClose').addEventListener('click', closeModal);
    document.getElementById('modalCancel').addEventListener('click', closeModal);
    document.getElementById('eventModal').addEventListener('click', function(e) {
        if (e.target === this) closeModal();
    });
    
    // Add Event Modal controls
    document.querySelector('.add-event-btn').addEventListener('click', openAddEventModal);
    document.getElementById('addEventClose').addEventListener('click', closeAddEventModal);
    document.getElementById('addEventCancel').addEventListener('click', closeAddEventModal);
    document.getElementById('addEventSave').addEventListener('click', saveNewEvent);
    document.getElementById('addEventModal').addEventListener('click', function(e) {
        if (e.target === this) closeAddEventModal();
    });
    
    // Add Event Form controls
    setupAddEventForm();
    
    // Events view controls
    setupEventsView();
    
    // Mobile menu toggle
    document.querySelector('.menu-toggle').addEventListener('click', function() {
        document.querySelector('.sidebar').classList.toggle('active');
    });
    
    // Navigation items
    document.querySelectorAll('.nav-item').forEach(item => {
        item.addEventListener('click', function() {
            document.querySelectorAll('.nav-item').forEach(i => i.classList.remove('active'));
            this.classList.add('active');
            
            // Handle navigation
            const itemText = this.querySelector('span').textContent;
            if (itemText === 'Today') {
                jumpToToday();
                switchView('today');
            } else if (itemText === 'Events') {
                switchView('events');
            } else if (itemText === 'Admin Users') {
                switchView('admin-users');
            } else if (itemText === 'Settings') {
                switchView('settings');
            } else if (itemText === 'Calendar') {
                switchView('month');
            }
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
    } else if (currentView === 'settings') {
        renderSettingsView();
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
    document.getElementById('adminUsersView').style.display = 'none';
    document.getElementById('settingsView').style.display = 'none';
    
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
    } else if (view === 'admin-users') {
        document.getElementById('adminUsersView').style.display = 'block';
        // Reload admin users table when view is accessed
        if (window.loadAdminUsersTable) {
            window.loadAdminUsersTable();
        }
    } else if (view === 'settings') {
        document.getElementById('settingsView').style.display = 'block';
        renderSettingsView();
    }
    
    updateMonthDisplay();
}

function renderMonthView() {
    const calendarBody = document.getElementById('calendarBody');
    calendarBody.innerHTML = '';
    
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    const endDate = new Date(lastDay);
    endDate.setDate(endDate.getDate() + (6 - lastDay.getDay()));
    
    console.log('Rendering month view:', {
        month: currentMonth,
        year: currentYear,
        firstDay: firstDay.toDateString(),
        firstDayOfWeek: firstDay.getDay(),
        startDate: startDate.toDateString(),
        startDayOfWeek: startDate.getDay()
    });
    
    const currentDate = new Date(startDate);
    let dayCount = 0;
    
    while (currentDate <= endDate) {
        const dayElement = createDayElement(currentDate);
        calendarBody.appendChild(dayElement);
        
        // Log first week for debugging
        if (dayCount < 7) {
            console.log(`Day ${dayCount}: ${currentDate.toDateString()} (${currentDate.toLocaleDateString('en-US', { weekday: 'short' })})`);
        }
        
        currentDate.setDate(currentDate.getDate() + 1);
        dayCount++;
    }
}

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
    
    return scheduleDiv;
}

function createWeekEventElement(event) {
    const eventDiv = document.createElement('div');
    eventDiv.className = `week-event ${event.type}`;
    eventDiv.textContent = event.title;
    eventDiv.title = event.description;
    
    eventDiv.addEventListener('click', function(e) {
        e.stopPropagation();
        showEventDetails(event);
    });
    
    return eventDiv;
}

function getWeekStart(date) {
    const result = new Date(date);
    const day = result.getDay();
    const diff = result.getDate() - day;
    result.setDate(diff);
    return result;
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
    
    // Calendar days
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
    
    // Month stats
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
    const todayEvents = getEventsForDate(date);
    
    if (todayEvents.length === 0) {
        eventsList.innerHTML = `
            <div class="no-events">
                <div class="no-events-icon">
                    <i class="fas fa-calendar-check"></i>
                </div>
                <div class="no-events-text">No events scheduled for today</div>
                <div class="no-events-subtext">Enjoy your free day or add a new event!</div>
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
    
    // Combine daily schedule with other events
    const allItems = [...dailySchedule];
    
    // Add non-schedule events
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
    
    // Sort all items by time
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
    const todayEvents = getEventsForDate(date);
    
    // Count events by type
    const eventCounts = {
        total: todayEvents.length,
        instructional: todayEvents.filter(e => e.type === 'instructional').length,
        assessments: todayEvents.filter(e => e.type === 'assessment').length,
        training: todayEvents.filter(e => e.type === 'training').length,
        custom: todayEvents.filter(e => e.custom).length
    };
    
    // Get current term info
    const termInfo = getCurrentTerm(date);
    
    statsGrid.innerHTML = `
        <div class="stat-card">
            <div class="stat-number">${eventCounts.total}</div>
            <div class="stat-label">Total Events</div>
        </div>
        <div class="stat-card">
            <div class="stat-number">${eventCounts.instructional}</div>
            <div class="stat-label">Classes</div>
        </div>
        <div class="stat-card">
            <div class="stat-number">${eventCounts.assessments}</div>
            <div class="stat-label">Assessments</div>
        </div>
        <div class="stat-card">
            <div class="stat-number">${termInfo ? termInfo.week : 'N/A'}</div>
            <div class="stat-label">Term Week</div>
        </div>
        <div class="stat-card">
            <div class="stat-number">${eventCounts.custom}</div>
            <div class="stat-label">Custom Events</div>
        </div>
        <div class="stat-card">
            <div class="stat-number">${termInfo ? termInfo.term : 'Break'}</div>
            <div class="stat-label">Current Term</div>
        </div>
    `;
}

function getCurrentTerm(date) {
    const dateStr = formatDateForComparison(date);
    
    // Term 1: September 9 - December 18, 2025
    if (dateStr >= '2025-09-09' && dateStr <= '2025-12-18') {
        const startDate = new Date(2025, 8, 9); // September 9, 2025
        const weekNumber = Math.floor((date - startDate) / (7 * 24 * 60 * 60 * 1000)) + 1;
        return { term: '1', week: weekNumber };
    }
    
    // Term 2: January 6 - March 26, 2026
    if (dateStr >= '2026-01-06' && dateStr <= '2026-03-26') {
        const startDate = new Date(2026, 0, 6); // January 6, 2026
        const weekNumber = Math.floor((date - startDate) / (7 * 24 * 60 * 60 * 1000)) + 1;
        return { term: '2', week: weekNumber };
    }
    
    // Term 3: April 14 - July 9, 2026
    if (dateStr >= '2026-04-14' && dateStr <= '2026-07-09') {
        const startDate = new Date(2026, 3, 14); // April 14, 2026
        const weekNumber = Math.floor((date - startDate) / (7 * 24 * 60 * 60 * 1000)) + 1;
        return { term: '3', week: weekNumber };
    }
    
    return null; // Holiday/break period
}

// Events View Module Functions
function setupEventsView() {
    // Search functionality
    document.getElementById('eventsSearch').addEventListener('input', function() {
        eventsSearchQuery = this.value.toLowerCase();
        renderEventsView();
    });
    
    // Filter dropdown
    document.getElementById('filterButton').addEventListener('click', function() {
        const menu = document.getElementById('filterMenu');
        menu.classList.toggle('active');
    });
    
    // Filter options
    document.querySelectorAll('.filter-option').forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected from all options
            document.querySelectorAll('.filter-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected to clicked option
            this.classList.add('selected');
            
            // Update filter
            eventsFilter = this.dataset.filter;
            
            // Update button text
            const filterText = this.textContent.trim();
            document.querySelector('#filterButton span').textContent = filterText;
            
            // Hide menu
            document.getElementById('filterMenu').classList.remove('active');
            
            // Update clear filters button
            updateClearFiltersButton();
            
            // Re-render events
            renderEventsView();
        });
    });
    
    // View toggle
    document.querySelectorAll('.view-toggle').forEach(toggle => {
        toggle.addEventListener('click', function() {
            document.querySelectorAll('.view-toggle').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            eventsViewType = this.dataset.view;
            renderEventsView();
        });
    });
    
    // Clear filters
    document.getElementById('clearFilters').addEventListener('click', function() {
        eventsFilter = 'all';
        eventsSearchQuery = '';
        document.getElementById('eventsSearch').value = '';
        document.querySelector('#filterButton span').textContent = 'All Types';
        
        // Reset filter selection
        document.querySelectorAll('.filter-option').forEach(opt => {
            opt.classList.remove('selected');
        });
        document.querySelector('.filter-option[data-filter="all"]').classList.add('selected');
        
        updateClearFiltersButton();
        renderEventsView();
    });
    
    // Close filter menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!e.target.closest('.filter-dropdown')) {
            document.getElementById('filterMenu').classList.remove('active');
        }
    });
}

function renderEventsView() {
    const allEvents = getAllEvents();
    const filteredEvents = filterEvents(allEvents);
    
    updateEventsCount(filteredEvents.length, allEvents.length);
    
    if (eventsViewType === 'list') {
        renderEventsListView(filteredEvents);
    } else {
        renderEventsGridView(filteredEvents);
    }
}

function getAllEvents() {
    const allEvents = [
        ...academicCalendarData.term1.events,
        ...academicCalendarData.term2.events,
        ...academicCalendarData.term3.events,
        ...academicCalendarData.specialEvents,
        ...customEvents
    ];
    
    // Sort events by date
    return allEvents.sort((a, b) => new Date(a.date) - new Date(b.date));
}

function filterEvents(events) {
    let filtered = events;
    
    // Apply type filter
    if (eventsFilter !== 'all') {
        if (eventsFilter === 'custom') {
            filtered = filtered.filter(event => event.custom);
        } else {
            filtered = filtered.filter(event => event.type === eventsFilter);
        }
    }
    
    // Apply search filter
    if (eventsSearchQuery) {
        filtered = filtered.filter(event => 
            event.title.toLowerCase().includes(eventsSearchQuery) ||
            event.description.toLowerCase().includes(eventsSearchQuery)
        );
    }
    
    return filtered;
}

function renderEventsListView(events) {
    const eventsList = document.getElementById('eventsList');
    const eventsGrid = document.getElementById('eventsGrid');
    
    eventsList.classList.add('active');
    eventsGrid.classList.remove('active');
    
    if (events.length === 0) {
        eventsList.innerHTML = `
            <div class="no-events-found">
                <div class="no-events-icon">
                    <i class="fas fa-search"></i>
                </div>
                <div class="no-events-text">No events found</div>
                <div class="no-events-subtext">Try adjusting your search or filter criteria</div>
            </div>
        `;
        return;
    }
    
    eventsList.innerHTML = '';
    
    events.forEach(event => {
        const eventItem = createEventListItem(event);
        eventsList.appendChild(eventItem);
    });
}

function renderEventsGridView(events) {
    const eventsList = document.getElementById('eventsList');
    const eventsGrid = document.getElementById('eventsGrid');
    
    eventsList.classList.remove('active');
    eventsGrid.classList.add('active');
    
    if (events.length === 0) {
        eventsGrid.innerHTML = `
            <div class="no-events-found" style="grid-column: 1 / -1;">
                <div class="no-events-icon">
                    <i class="fas fa-search"></i>
                </div>
                <div class="no-events-text">No events found</div>
                <div class="no-events-subtext">Try adjusting your search or filter criteria</div>
            </div>
        `;
        return;
    }
    
    eventsGrid.innerHTML = '';
    
    events.forEach(event => {
        const eventCard = createEventCard(event);
        eventsGrid.appendChild(eventCard);
    });
}

function createEventListItem(event) {
    const eventDate = new Date(event.date);
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    
    const eventItem = document.createElement('div');
    eventItem.className = 'event-item';
    eventItem.addEventListener('click', () => showEventDetails(event));
    
    let timeInfo = '';
    if (event.custom && !event.allDay) {
        timeInfo = `
            <div class="event-time">
                <i class="fas fa-clock"></i>
                ${event.startTime} - ${event.endTime}
            </div>
        `;
    }
    
    eventItem.innerHTML = `
        <div class="event-date-badge">
            <div class="event-month">${monthNames[eventDate.getMonth()]}</div>
            <div class="event-day">${eventDate.getDate()}</div>
        </div>
        <div class="event-info">
            <div class="event-title">${event.title}</div>
            <div class="event-description">${event.description}</div>
            <div class="event-meta">
                <div class="event-type-tag ${event.type}">${getEventTypeName(event.type)}</div>
                ${timeInfo}
                ${event.custom ? '<div class="event-custom-badge">Custom Event</div>' : ''}
            </div>
        </div>
    `;
    
    return eventItem;
}

function createEventCard(event) {
    const eventDate = new Date(event.date);
    
    const eventCard = document.createElement('div');
    eventCard.className = 'event-card';
    eventCard.addEventListener('click', () => showEventDetails(event));
    
    let timeInfo = '';
    if (event.custom && !event.allDay) {
        timeInfo = `
            <div class="event-time">
                <i class="fas fa-clock"></i>
                ${event.startTime} - ${event.endTime}
            </div>
        `;
    }
    
    eventCard.innerHTML = `
        <div class="event-card-header">
            <div class="event-type-tag ${event.type}">${getEventTypeName(event.type)}</div>
            ${event.custom ? '<div class="event-custom-badge">Custom</div>' : ''}
        </div>
        <div class="event-card-body">
            <div class="event-card-date">${formatDateForDisplay(event.date)}</div>
            <div class="event-card-title">${event.title}</div>
            <div class="event-card-description">${event.description}</div>
            <div class="event-card-footer">
                ${timeInfo}
            </div>
        </div>
    `;
    
    return eventCard;
}

function updateEventsCount(filtered, total) {
    const countElement = document.getElementById('eventsCount');
    if (filtered === total) {
        countElement.textContent = `${total} events`;
    } else {
        countElement.textContent = `${filtered} of ${total} events`;
    }
}

function updateClearFiltersButton() {
    const clearButton = document.getElementById('clearFilters');
    if (eventsFilter !== 'all' || eventsSearchQuery) {
        clearButton.style.display = 'block';
    } else {
        clearButton.style.display = 'none';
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
    
    // Add day of week for debugging
    const dayOfWeek = date.toLocaleDateString('en-US', { weekday: 'short' });
    dayNumber.title = `${dayOfWeek}, ${date.toDateString()}`;
    
    dayDiv.appendChild(dayNumber);
    
    // Add events for this date and determine background color
    const events = getEventsForDate(date);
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
    
    eventDiv.addEventListener('click', function(e) {
        e.stopPropagation();
        showEventDetails(event);
    });
    
    return eventDiv;
}

function isWeekday(date) {
    const dayOfWeek = date.getDay();
    return dayOfWeek >= 1 && dayOfWeek <= 5; // Monday = 1, Friday = 5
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
    // Check if the date is a weekday within a term period
    if (!isWeekday(date)) {
        return false;
    }
    
    const termPeriod = isWithinTermPeriod(date);
    if (!termPeriod) {
        return false;
    }
    
    // Check if there are any specific events for this date that override instructional
    const dateString = formatDateForComparison(date);
    const allEvents = [
        ...academicCalendarData.term1.events,
        ...academicCalendarData.term2.events,
        ...academicCalendarData.term3.events,
        ...academicCalendarData.specialEvents,
        ...customEvents
    ];
    
    const existingEvents = allEvents.filter(event => event.date === dateString);
    const hasOverridingEvent = existingEvents.some(event => 
        event.type !== 'instructional' && 
        ['vacation', 'holiday', 'assessment', 'training', 'ib-events'].includes(event.type)
    );
    
    return !hasOverridingEvent;
}

function getEventsForDate(date) {
    const dateString = formatDateForComparison(date);
    const allEvents = [
        ...academicCalendarData.term1.events,
        ...academicCalendarData.term2.events,
        ...academicCalendarData.term3.events,
        ...academicCalendarData.specialEvents,
        ...customEvents
    ];
    
    // Get explicitly defined events for this date
    const explicitEvents = allEvents.filter(event => event.date === dateString);
    
    // Check if this should be an automatic instructional day
    // Only add if no events exist OR if only instructional events exist
    const hasInstructionalEvent = explicitEvents.some(event => event.type === 'instructional');
    const hasNonInstructionalEvent = explicitEvents.some(event => event.type !== 'instructional');
    
    if (isInstructionalDay(date) && !hasNonInstructionalEvent && !hasInstructionalEvent) {
        // Add automatic instructional day only if no events exist
        const termPeriod = isWithinTermPeriod(date);
        const autoEvent = {
            date: dateString,
            title: `${termPeriod.name} - Instructional Day`,
            type: 'instructional',
            description: 'Regular teaching day',
            automatic: true // Flag to indicate this was automatically generated
        };
        explicitEvents.push(autoEvent);
        console.log(`Auto-added instructional day for ${dateString}:`, autoEvent);
    }
    
    return explicitEvents;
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

function getDailyScheduleForDate(date) {
    // Only return schedule for instructional days (weekdays during term periods)
    if (!isInstructionalDay(date)) {
        return [];
    }
    
    const dayOfWeek = date.getDay(); // 0=Sunday, 1=Monday, ..., 6=Saturday
    const scheduleItems = [];
    
    // Process each time slot in the daily schedule
    Object.entries(academicCalendarData.dailySchedule).forEach(([time, activity]) => {
        // Check if this activity applies to this day of week
        if (activity.days && !activity.days.includes(dayOfWeek)) {
            return; // Skip if this activity doesn't apply to this day
        }
        
        // Handle special scheduling (like morning activities that vary by day)
        let activityTitle = activity.title;
        if (activity.schedule && activity.schedule[dayOfWeek]) {
            activityTitle = activity.schedule[dayOfWeek];
        }
        
        // Create schedule item with duration info
        scheduleItems.push({
            time: time,
            endTime: activity.endTime,
            duration: activity.duration,
            title: activityTitle,
            description: activity.description,
            type: 'schedule'
        });
    });
    
    // Sort by time
    scheduleItems.sort((a, b) => a.time.localeCompare(b.time));
    
    return scheduleItems;
}

function previousMonth() {
    if (currentView === 'month') {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
    } else if (currentView === 'week') {
        currentWeekStart.setDate(currentWeekStart.getDate() - 7);
        // Update current month/year based on week start
        currentMonth = currentWeekStart.getMonth();
        currentYear = currentWeekStart.getFullYear();
    } else if (currentView === 'year') {
        currentYear--;
    }
    renderCalendar();
    updateMonthDisplay();
}

function nextMonth() {
    if (currentView === 'month') {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
    } else if (currentView === 'week') {
        currentWeekStart.setDate(currentWeekStart.getDate() + 7);
        // Update current month/year based on week start
        currentMonth = currentWeekStart.getMonth();
        currentYear = currentWeekStart.getFullYear();
    } else if (currentView === 'year') {
        currentYear++;
    }
    renderCalendar();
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
        
        const startMonth = monthNames[currentWeekStart.getMonth()];
        const endMonth = monthNames[weekEnd.getMonth()];
        const startDate = currentWeekStart.getDate();
        const endDate = weekEnd.getDate();
        
        if (currentWeekStart.getMonth() === weekEnd.getMonth()) {
            document.getElementById('currentMonth').textContent = 
                `${startMonth} ${startDate}-${endDate}, ${currentYear}`;
        } else {
            document.getElementById('currentMonth').textContent = 
                `${startMonth} ${startDate} - ${endMonth} ${endDate}, ${currentYear}`;
        }
    } else if (currentView === 'year') {
        document.getElementById('currentMonth').textContent = `${currentYear}`;
    } else if (currentView === 'today') {
        const today = new Date();
        const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
        document.getElementById('currentMonth').textContent = 
            `Today - ${dayNames[today.getDay()]}, ${monthNames[today.getMonth()]} ${today.getDate()}`;
    } else if (currentView === 'events') {
        document.getElementById('currentMonth').textContent = 'All Events';
    }
}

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
            ${event.custom ? '<div class="custom-event-notice" style="margin-top: 1rem; padding: 0.5rem; background: #f0f9ff; border-radius: 0.5rem; color: #0369a1; font-size: 0.875rem;"><i class="fas fa-info-circle"></i> Custom Event</div>' : ''}
        </div>
    `;
    
    // Update modal footer for custom events
    const modalSave = document.getElementById('modalSave');
    const modalCancel = document.getElementById('modalCancel');
    
    if (event.custom) {
        modalSave.textContent = 'Edit Event';
        modalSave.className = 'btn btn-primary';
        modalSave.onclick = () => openEditEventModal(event);
        
        // Add delete button
        modalCancel.textContent = 'Delete';
        modalCancel.className = 'btn btn-danger';
        modalCancel.onclick = () => confirmDeleteEvent(event);
    } else {
        modalSave.textContent = 'Close';
        modalSave.className = 'btn btn-primary';
        modalSave.onclick = () => closeEventModal();
        
        modalCancel.textContent = 'Cancel';
        modalCancel.className = 'btn btn-secondary';
        modalCancel.onclick = () => closeEventModal();
    }
    
    document.getElementById('eventModal').classList.add('active');
}

function closeEventModal() {
    document.getElementById('eventModal').classList.remove('active');
}

function openEditEventModal(event) {
    // Close details modal
    closeEventModal();
    
    // Open edit modal with pre-filled data
    document.getElementById('addEventModal').classList.add('active');
    document.querySelector('#addEventModal .modal-header h3').textContent = 'Edit Event';
    
    // Pre-fill form fields
    document.getElementById('eventTitle').value = event.title;
    document.getElementById('eventDescription').value = event.description;
    document.getElementById('eventDate').value = event.date;
    document.getElementById('eventType').value = event.type;
    
    if (!event.allDay) {
        document.getElementById('allDay').checked = false;
        document.getElementById('startTime').value = event.startTime;
        document.getElementById('endTime').value = event.endTime;
        document.getElementById('timeInputs').style.display = 'block';
    } else {
        document.getElementById('allDay').checked = true;
        document.getElementById('timeInputs').style.display = 'none';
    }
    
    // Change form submission to update instead of add
    const form = document.getElementById('addEventForm');
    form.onsubmit = (e) => updateCustomEvent(e, event);
    
    // Change button text
    const submitBtn = document.querySelector('#addEventForm button[type="submit"]');
    if (submitBtn) {
        submitBtn.textContent = 'Update Event';
    }
}

function confirmDeleteEvent(event) {
    if (confirm(`Are you sure you want to delete the event "${event.title}"?`)) {
        deleteCustomEvent(event);
    }
}

function updateCustomEvent(e, originalEvent) {
    e.preventDefault();
    
    const title = document.getElementById('eventTitle').value.trim();
    const description = document.getElementById('eventDescription').value.trim();
    const date = document.getElementById('eventDate').value;
    const type = document.getElementById('eventType').value;
    const allDay = document.getElementById('allDay').checked;
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    
    // Validation
    if (!title) {
        showFieldError('titleError');
        return;
    }
    
    if (!date) {
        showFieldError('dateError');
        return;
    }
    
    if (!allDay && (!startTime || !endTime)) {
        showFieldError('timeError');
        return;
    }
    
    if (!allDay && startTime >= endTime) {
        showFieldError('timeError', 'End time must be after start time');
        return;
    }
    
    // Find and update the event in customEvents array
    const eventIndex = customEvents.findIndex(e => 
        e.date === originalEvent.date && 
        e.title === originalEvent.title && 
        e.custom === true
    );
    
    if (eventIndex !== -1) {
        const updatedEvent = {
            date: date,
            title: title,
            type: type,
            description: description,
            custom: true,
            allDay: allDay,
            startTime: allDay ? null : startTime,
            endTime: allDay ? null : endTime
        };
        
        customEvents[eventIndex] = updatedEvent;
        saveCustomEvents();
        
        // Show success message and refresh calendar
        showSuccessMessage('Event updated successfully!');
        renderCalendar();
        
        // Reset form and close modal after delay
        setTimeout(() => {
            closeAddEventModal();
            resetAddEventForm();
        }, 1500);
    }
}

function getEventTypeName(type) {
    const typeNames = {
        'instructional': 'Instructional Week',
        'vacation': 'Mid-term Break / Vacation',
        'holiday': 'Public Holiday',
        'assessment': 'Assessment / Conference',
        'training': 'Teacher Training / PD',
        'ib-events': 'IB Special Event'
    };
    return typeNames[type] || type;
}

function formatDateForDisplay(dateString) {
    const date = new Date(dateString);
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
}

function getTermInfo(dateString) {
    const date = new Date(dateString);
    let termInfo = '';
    
    // Determine which term this event belongs to
    if (date >= new Date(2025, 8, 9) && date <= new Date(2025, 11, 18)) { // Sept 9 - Dec 18, 2025
        termInfo = `
            <div class="term-info">
                <strong>Term:</strong> ${academicCalendarData.term1.name} (${academicCalendarData.term1.dates})<br>
                <strong>Theme:</strong> ${academicCalendarData.term1.theme}
            </div>
        `;
    } else if (date >= new Date(2026, 0, 6) && date <= new Date(2026, 2, 26)) { // Jan 6 - Mar 26, 2026
        termInfo = `
            <div class="term-info">
                <strong>Term:</strong> ${academicCalendarData.term2.name} (${academicCalendarData.term2.dates})<br>
                <strong>Theme:</strong> ${academicCalendarData.term2.theme}
            </div>
        `;
    } else if (date >= new Date(2026, 3, 14) && date <= new Date(2026, 6, 9)) { // Apr 14 - Jul 9, 2026
        termInfo = `
            <div class="term-info">
                <strong>Term:</strong> ${academicCalendarData.term3.name} (${academicCalendarData.term3.dates})<br>
                <strong>Theme:</strong> ${academicCalendarData.term3.theme}
            </div>
        `;
    }
    
    return termInfo;
}

function closeModal() {
    document.getElementById('eventModal').classList.remove('active');
}

// Utility functions for future enhancements
function jumpToToday() {
    const today = new Date();
    currentMonth = today.getMonth();
    currentYear = today.getFullYear();
    
    if (currentView === 'week') {
        currentWeekStart = getWeekStart(today);
    }
    
    renderCalendar();
    updateMonthDisplay();
}

function searchEvents(query) {
    const allEvents = [
        ...academicCalendarData.term1.events,
        ...academicCalendarData.term2.events,
        ...academicCalendarData.term3.events,
        ...academicCalendarData.specialEvents
    ];
    
    return allEvents.filter(event => 
        event.title.toLowerCase().includes(query.toLowerCase()) ||
        event.description.toLowerCase().includes(query.toLowerCase())
    );
}

// Export functions for potential future use
window.libertyCalendar = {
    jumpToToday,
    searchEvents,
    academicCalendarData,
    customEvents
};

// Add Event Module Functions
function openAddEventModal() {
    document.getElementById('addEventModal').classList.add('active');
    // Set default date to today
    const today = new Date();
    document.getElementById('eventDate').value = formatDateForInput(today);
}

function closeAddEventModal() {
    document.getElementById('addEventModal').classList.remove('active');
    resetAddEventForm();
}

function setupAddEventForm() {
    // Event type selection
    document.querySelectorAll('.event-type-option').forEach(option => {
        option.addEventListener('click', function() {
            // Remove selected class from all options
            document.querySelectorAll('.event-type-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Add selected class to clicked option
            this.classList.add('selected');
            
            // Check the radio button
            const radio = this.querySelector('input[type="radio"]');
            radio.checked = true;
            
            // Clear error
            document.getElementById('typeError').style.display = 'none';
        });
    });
    
    // All day checkbox toggle
    document.getElementById('allDay').addEventListener('change', function() {
        const timeInputs = document.getElementById('timeInputs');
        if (this.checked) {
            timeInputs.style.display = 'none';
        } else {
            timeInputs.style.display = 'grid';
        }
    });
    
    // Form validation on input
    document.getElementById('eventTitle').addEventListener('input', function() {
        if (this.value.trim()) {
            document.getElementById('titleError').style.display = 'none';
        }
    });
    
    document.getElementById('eventDate').addEventListener('change', function() {
        if (this.value) {
            document.getElementById('dateError').style.display = 'none';
        }
    });
}

function validateAddEventForm() {
    let isValid = true;
    
    // Validate title
    const title = document.getElementById('eventTitle').value.trim();
    if (!title) {
        document.getElementById('titleError').style.display = 'block';
        isValid = false;
    }
    
    // Validate date
    const date = document.getElementById('eventDate').value;
    if (!date) {
        document.getElementById('dateError').style.display = 'block';
        isValid = false;
    }
    
    // Validate event type
    const eventType = document.querySelector('input[name="eventType"]:checked');
    if (!eventType) {
        document.getElementById('typeError').style.display = 'block';
        isValid = false;
    }
    
    return isValid;
}

function saveNewEvent() {
    if (!validateAddEventForm()) {
        return;
    }
    
    // Get form data
    const title = document.getElementById('eventTitle').value.trim();
    const description = document.getElementById('eventDescription').value.trim();
    const date = document.getElementById('eventDate').value;
    const allDay = document.getElementById('allDay').checked;
    const startTime = document.getElementById('startTime').value;
    const endTime = document.getElementById('endTime').value;
    const eventType = document.querySelector('input[name="eventType"]:checked').value;
    
    // Create new event object
    const newEvent = {
        title: title,
        description: description || 'No description provided',
        date: date,
        type: eventType,
        allDay: allDay,
        startTime: allDay ? null : startTime,
        endTime: allDay ? null : endTime,
        custom: true // Flag to identify custom events
    };
    
    // Add to custom events array
    customEvents.push(newEvent);
    
    // Save to localStorage for persistence
    localStorage.setItem('libertyCalendarCustomEvents', JSON.stringify(customEvents));
    
    // Show success message
    const successMessage = document.getElementById('successMessage');
    successMessage.style.display = 'block';
    
    // Refresh calendar
    renderCalendar();
    
    // Close modal after a delay
    setTimeout(() => {
        closeAddEventModal();
        successMessage.style.display = 'none';
    }, 1500);
}

function showSuccessMessage(message) {
    const successMessage = document.getElementById('successMessage');
    successMessage.textContent = message;
    successMessage.style.display = 'block';
}

function resetAddEventForm() {
    document.getElementById('addEventForm').reset();
    document.querySelectorAll('.event-type-option').forEach(opt => {
        opt.classList.remove('selected');
    });
    document.querySelectorAll('.error-message').forEach(error => {
        error.style.display = 'none';
    });
    document.getElementById('timeInputs').style.display = 'grid';
    document.getElementById('successMessage').style.display = 'none';
    
    // Reset modal title and form submission for add mode
    document.querySelector('#addEventModal .modal-header h3').textContent = 'Add New Event';
    const form = document.getElementById('addEventForm');
    form.onsubmit = addCustomEvent; // Reset to original add function
    
    // Reset button text
    const submitBtn = document.querySelector('#addEventForm button[type="submit"]');
    if (submitBtn) {
        submitBtn.textContent = 'Add Event';
    }
}

function formatDateForInput(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function loadCustomEvents() {
    const saved = localStorage.getItem('libertyCalendarCustomEvents');
    if (saved) {
        customEvents = JSON.parse(saved);
    }
}

function deleteCustomEvent(event) {
    if (confirm('Are you sure you want to delete this event?')) {
        // Remove from custom events array
        const index = customEvents.findIndex(e => 
            e.title === event.title && 
            e.date === event.date && 
            e.type === event.type
        );
        
        if (index > -1) {
            customEvents.splice(index, 1);
            // Update localStorage
            localStorage.setItem('libertyCalendarCustomEvents', JSON.stringify(customEvents));
            // Refresh calendar
            renderCalendar();
            // Close modal
            closeModal();
        }
    }
}

// ==========================================
// SETTINGS VIEW FUNCTIONALITY
// ==========================================

// Default settings
const defaultSettings = {
    theme: 'light',
    accentColor: '#f97316',
    compactView: false,
    showWeekends: true,
    defaultView: 'month',
    weekStartDay: 0, // 0 = Sunday, 1 = Monday
    timeFormat: 12, // 12 or 24 hour
    eventReminders: false,
    autoSave: true
};

// Current settings (loaded from localStorage or defaults)
let currentSettings = { ...defaultSettings };

function renderSettingsView() {
    loadSettings();
    updateSettingsUI();
    bindSettingsEventListeners();
}

function loadSettings() {
    const saved = localStorage.getItem('libertyCalendarSettings');
    if (saved) {
        try {
            const parsedSettings = JSON.parse(saved);
            currentSettings = { ...defaultSettings, ...parsedSettings };
        } catch (error) {
            console.error('Error loading settings:', error);
            currentSettings = { ...defaultSettings };
        }
    }
}

function saveSettings() {
    localStorage.setItem('libertyCalendarSettings', JSON.stringify(currentSettings));
    applySettings();
}

function updateSettingsUI() {
    // Update theme select
    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) themeSelect.value = currentSettings.theme;

    // Update accent color
    document.querySelectorAll('.color-option').forEach(option => {
        option.classList.remove('active');
        if (option.dataset.color === currentSettings.accentColor) {
            option.classList.add('active');
        }
    });

    // Update toggles
    const compactView = document.getElementById('compactView');
    if (compactView) compactView.checked = currentSettings.compactView;

    const showWeekends = document.getElementById('showWeekends');
    if (showWeekends) showWeekends.checked = currentSettings.showWeekends;

    const eventReminders = document.getElementById('eventReminders');
    if (eventReminders) eventReminders.checked = currentSettings.eventReminders;

    const autoSave = document.getElementById('autoSave');
    if (autoSave) autoSave.checked = currentSettings.autoSave;

    // Update selects
    const defaultView = document.getElementById('defaultView');
    if (defaultView) defaultView.value = currentSettings.defaultView;

    const weekStartDay = document.getElementById('weekStartDay');
    if (weekStartDay) weekStartDay.value = currentSettings.weekStartDay;

    const timeFormat = document.getElementById('timeFormat');
    if (timeFormat) timeFormat.value = currentSettings.timeFormat;
}

function bindSettingsEventListeners() {
    // Theme change
    const themeSelect = document.getElementById('themeSelect');
    if (themeSelect) {
        themeSelect.addEventListener('change', (e) => {
            currentSettings.theme = e.target.value;
            saveSettings();
        });
    }

    // Accent color change
    document.querySelectorAll('.color-option').forEach(option => {
        option.addEventListener('click', () => {
            document.querySelectorAll('.color-option').forEach(opt => opt.classList.remove('active'));
            option.classList.add('active');
            currentSettings.accentColor = option.dataset.color;
            saveSettings();
        });
    });

    // Toggle switches
    const toggles = [
        { id: 'compactView', setting: 'compactView' },
        { id: 'showWeekends', setting: 'showWeekends' },
        { id: 'eventReminders', setting: 'eventReminders' },
        { id: 'autoSave', setting: 'autoSave' }
    ];

    toggles.forEach(({ id, setting }) => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', (e) => {
                currentSettings[setting] = e.target.checked;
                saveSettings();
            });
        }
    });

    // Select dropdowns
    const selects = [
        { id: 'defaultView', setting: 'defaultView' },
        { id: 'weekStartDay', setting: 'weekStartDay' },
        { id: 'timeFormat', setting: 'timeFormat' }
    ];

    selects.forEach(({ id, setting }) => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener('change', (e) => {
                currentSettings[setting] = setting === 'weekStartDay' || setting === 'timeFormat' 
                    ? parseInt(e.target.value) 
                    : e.target.value;
                saveSettings();
            });
        }
    });

    // Data management buttons
    const exportBtn = document.getElementById('exportData');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportCalendarData);
    }

    const importInput = document.getElementById('importData');
    if (importInput) {
        importInput.addEventListener('change', importCalendarData);
    }

    const clearBtn = document.getElementById('clearData');
    if (clearBtn) {
        clearBtn.addEventListener('click', clearAllData);
    }

    const resetBtn = document.getElementById('resetSettings');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetToDefaults);
    }

    // Request notification permission if reminders are enabled
    const eventReminders = document.getElementById('eventReminders');
    if (eventReminders) {
        eventReminders.addEventListener('change', (e) => {
            if (e.target.checked && 'Notification' in window) {
                Notification.requestPermission();
            }
        });
    }
}

function applySettings() {
    // Apply theme
    document.documentElement.setAttribute('data-theme', currentSettings.theme);
    
    // Apply accent color (update CSS custom properties)
    document.documentElement.style.setProperty('--accent-color', currentSettings.accentColor);
    
    // Apply compact view
    if (currentSettings.compactView) {
        document.body.classList.add('compact-view');
    } else {
        document.body.classList.remove('compact-view');
    }

    // Refresh calendar if settings affect display
    if (currentView !== 'settings') {
        renderCalendar();
    }
}

function exportCalendarData() {
    const data = {
        customEvents: customEvents,
        settings: currentSettings,
        exportDate: new Date().toISOString(),
        version: '1.0.0'
    };

    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `liberty-calendar-backup-${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);

    showNotification('Calendar data exported successfully!', 'success');
}

function importCalendarData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (data.customEvents) {
                customEvents = data.customEvents;
                localStorage.setItem('libertyCalendarCustomEvents', JSON.stringify(customEvents));
            }
            
            if (data.settings) {
                currentSettings = { ...defaultSettings, ...data.settings };
                localStorage.setItem('libertyCalendarSettings', JSON.stringify(currentSettings));
                updateSettingsUI();
                applySettings();
            }

            renderCalendar();
            showNotification('Calendar data imported successfully!', 'success');
        } catch (error) {
            console.error('Import error:', error);
            showNotification('Error importing data. Please check the file format.', 'error');
        }
    };
    reader.readAsText(file);
    
    // Reset file input
    event.target.value = '';
}

function clearAllData() {
    if (confirm('Are you sure you want to clear all data? This action cannot be undone.')) {
        // Clear custom events
        customEvents = [];
        localStorage.removeItem('libertyCalendarCustomEvents');
        
        // Reset settings to defaults
        currentSettings = { ...defaultSettings };
        localStorage.removeItem('libertyCalendarSettings');
        
        // Update UI
        updateSettingsUI();
        applySettings();
        renderCalendar();
        
        showNotification('All data cleared successfully!', 'success');
    }
}

function resetToDefaults() {
    if (confirm('Are you sure you want to reset all settings to their default values?')) {
        currentSettings = { ...defaultSettings };
        localStorage.setItem('libertyCalendarSettings', JSON.stringify(currentSettings));
        updateSettingsUI();
        applySettings();
        showNotification('Settings reset to defaults!', 'success');
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-exclamation-circle' : 'fa-info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;

    // Add to page
    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 100);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => document.body.removeChild(notification), 300);
    }, 3000);
}

// Initialize settings when app loads
function initializeSettings() {
    loadSettings();
    applySettings();
}

// Test function to verify calendar layout
function testCalendarLayout() {
    console.log('Testing calendar layout for September 2025...');
    
    // Test September 2025 layout
    const september2025 = new Date(2025, 8, 1); // September 1, 2025
    console.log('September 1, 2025:', {
        date: september2025.toDateString(),
        dayOfWeek: september2025.getDay(), // Should be 1 (Monday)
        dayName: september2025.toLocaleDateString('en-US', { weekday: 'long' })
    });
    
    // Test September 9th specifically
    const september9 = new Date(2025, 8, 9); // September 9, 2025
    console.log('September 9, 2025 (Term 1 start):', {
        date: september9.toDateString(),
        dayOfWeek: september9.getDay(), // Should be 2 (Tuesday)
        dayName: september9.toLocaleDateString('en-US', { weekday: 'long' })
    });
    
    // Test the calendar start calculation
    const firstDay = new Date(2025, 8, 1);
    const startDate = new Date(firstDay);
    startDate.setDate(startDate.getDate() - firstDay.getDay());
    
    console.log('Calendar should start on:', {
        date: startDate.toDateString(),
        dayOfWeek: startDate.getDay(), // Should be 0 (Sunday)
        dayName: startDate.toLocaleDateString('en-US', { weekday: 'long' })
    });
    
    // Show first week of September 2025 calendar
    console.log('First week of September 2025 calendar:');
    const currentDate = new Date(startDate);
    for (let i = 0; i < 7; i++) {
        const isCurrentMonth = currentDate.getMonth() === 8; // September
        console.log(`Position ${i}: ${currentDate.toDateString()} (${currentDate.toLocaleDateString('en-US', { weekday: 'short' })}) - ${isCurrentMonth ? 'Current Month' : 'Other Month'}`);
        currentDate.setDate(currentDate.getDate() + 1);
    }
    
    // Test automatic instructional day detection
    console.log('\nTesting automatic instructional day detection:');
    const sept9 = new Date(2025, 8, 9);
    const sept10 = new Date(2025, 8, 10);
    const sept13 = new Date(2025, 8, 13); // Saturday
    
    [sept9, sept10, sept13].forEach(date => {
        const termPeriod = isWithinTermPeriod(date);
        const isWeekdayResult = isWeekday(date);
        const isInstructional = isInstructionalDay(date);
        
        console.log(`${date.toDateString()}:`, {
            dayName: date.toLocaleDateString('en-US', { weekday: 'long' }),
            isWeekday: isWeekdayResult,
            termPeriod: termPeriod?.name || 'None',
            isInstructional: isInstructional
        });
    });
}

// Load custom events on initialization
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
    // Run test after a short delay to ensure everything is loaded
    setTimeout(testCalendarLayout, 1000);
});