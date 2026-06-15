const POMODORO_TIME = 0.8 * 60;
const POMODORO_TIME_2 = 0.79 * 60;
const SHORT_BREAK_TIME = 0.4 * 60;
const LONG_BREAK_TIME = 0.5 * 60;
const POMODORO_BEFORE_LONG_BREAK = 4;

let isPomodoro = true;
let timerInterval;
let isNewTabOpened = false;
let remainingTime;
let pomodoroCounter = 0;
let trackCounter = 0;

chrome.runtime.onMessage.addListener(function(request) {
    if (request.action === "openNewTab" && !isNewTabOpened) {
        isNewTabOpened = true;
        chrome.tabs.create({ url: "content.html"}, function(tab) {
        });
    }
});       

function updateTimerDisplay() {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        const activeTabId = tabs[0].id;
        chrome.tabs.sendMessage(activeTabId, { action: 'updateTime', time: remainingTime });
    });
}

function updateStatus(status) {
    chrome.tabs.query({ active: true, currentWindow: true }, function(tabs) {
        const activeTabId = tabs[0].id;
        chrome.tabs.sendMessage(activeTabId, { action: 'updateStatus', status: status });
    });
}

function startTimer(duration) {
    remainingTime = duration;
    timerInterval = setInterval(() => {
        updateTimerDisplay();
        if (remainingTime <= 0) {
            clearInterval(timerInterval);
            console.log('Time up!')
            togglePomodoroState();
        }
        remainingTime--;
    }, 1000);
}

function startPomodoro() {
    trackCounter++;
    console.log(`${trackCounter}`);

    switch (true) {
        case (trackCounter < POMODORO_BEFORE_LONG_BREAK):
            clearTimer();
            startTimer(POMODORO_TIME);
            updateStatus('Pomodoro');
            chrome.alarms.create('pomodoro', { delayInMinutes: POMODORO_TIME / 60 });
            console.log('Pomodoro has started');
            break;

        case (trackCounter === POMODORO_BEFORE_LONG_BREAK):
            trackCounter = 0;
            clearTimer();
            startTimer(POMODORO_TIME);
            console.log('Getting ready for long break');
            updateStatus('Pomodoro');
            chrome.alarms.create('pomodoro_2', { delayInMinutes: POMODORO_TIME_2 / 60 });
            break;

        default:
            break;
    }
}


function startBreak() {
    pomodoroCounter++;
    console.log(`${pomodoroCounter}`);

    switch (true) {
        case pomodoroCounter < POMODORO_BEFORE_LONG_BREAK:
            startShortbreak();
            break;
        case pomodoroCounter === POMODORO_BEFORE_LONG_BREAK:
            pomodoroCounter = 0;
            startLongBreak();
            break;
        default:
            break;
    }
}

function startShortbreak(){
    clearTimer();
    startTimer(SHORT_BREAK_TIME);
    updateStatus('Short Break')
    chrome.alarms.create('short_break', {delayInMinutes:SHORT_BREAK_TIME / 60});
    console.log('Short break has started!');
}

function startLongBreak(){
    clearTimer();
    startTimer(LONG_BREAK_TIME);
    updateStatus('Long Break');
    chrome.alarms.create('long_break', {delayInMinutes: LONG_BREAK_TIME / 60});
    console.log('Long break has started!');
}

function togglePomodoroState() {
    switch (isPomodoro) {
        case true:
            startBreak();
            break;
        case false:
            startPomodoro();
            break;
        }
        isPomodoro = !isPomodoro;
    }    

function stopPomodoro(){
    clearAll();
    updateStatus('Pomodoro Stopped');
    console.log('Pomodoro stopped')
} 

function clearAll(){
    clearTimer();
    chrome.alarms.clear('pomodoro');
    chrome.alarms.clear('short_break');
    chrome.alarms.clear('long_break');
}

function clearTimer(){
    if(timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

function createNotification(message){
    chrome.notifications.create({
        type: 'basic',
        iconUrl: 'images/pomodoro.png',
        title: 'Pomodoro',
        message: message
    })
};

chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'startPomodoro') {
        startPomodoro();
    } else if (message.action === 'stopPomodoro') {
        stopPomodoro();
    }
  });  


chrome.alarms.onAlarm.addListener((alarm) => {
    switch (alarm.name) {
        case 'pomodoro':
            createNotification('Pomodoro session is over. Take a short break! 🍃 ');
            break;
        case 'short_break':
            createNotification('Short break is over. Start another Pomodoro session!🙂');
            break;
        case 'long_break':
            createNotification('Long break is over. Start another Pomodoro session!🌟');
            break;
        case 'pomodoro_2':
            createNotification('4 Pomodoro sessions are completed. Take a long break 🎉');
            break;
        default:
            break;
    }
});

