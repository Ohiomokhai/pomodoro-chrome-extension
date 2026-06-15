document.getElementById('startButton').addEventListener('click', () => {
  showStartConfirmation();
})

function showStartConfirmation(){
        Swal.fire({
            title: 'Get ready for a productive Pomodoro session!',
            text: 'Focus and achieve your goals!',
            icon: 'info',
            confirmButtonColor: 'rgba(60, 60, 172, 0.721)',
            confirmButtonText: 'Start',
            showCloseButton: true,
            closeButtonAriaLabel: 'Close',
            customClass: {
                popup: 'custom-swal-popup',
                title: 'custom-swal-title',
                htmlContainer: 'custom-swal-html-container',
                closeButton: 'custom-swal-close-button',
                confirmButton: 'custom-swal-confirm-button',
            },
            allowOutsideClick: false,
        }).then(() => {
        chrome.runtime.sendMessage({ action: 'startPomodoro' });
    });
}

document.getElementById('stopButton').addEventListener('click', () => {
    showStopConfirmation();
});

function showStopConfirmation() {
    Swal.fire({
        title: 'Are you sure?',
        text: 'Stopping the Pomodoro session will reset the timer.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: '#3085d6',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, stop it!'
    }).then((result) => {
        if (result.isConfirmed) {
            chrome.runtime.sendMessage({ action: 'stopPomodoro' });
        }
    });
}

chrome.runtime.sendMessage({ action: "openNewTab" });

chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'updateTime') {
        const time = document.getElementById('timee');const minutes = Math.floor(message.time / 60);
        let seconds = message.time % 60;
        seconds = seconds < 10 ? '0' + seconds : seconds
        time.innerText = `${minutes}:${seconds}`;
    } 
});

chrome.runtime.onMessage.addListener((message) => {
    if (message.action === 'updateStatus') {
        const backgroundColor = document.getElementById('container');
        const statusElement = document.getElementById('status');

        switch (message.status) {
            case 'Pomodoro':
                statusElement.innerText = 'Pomodoro';
                statusElement.style.color = 'white';
                statusElement.style.background = 'none';
                backgroundColor.style.transition = 'background-color 5s ease-in'
                backgroundColor.style.backgroundColor = ' hsl(223, 25%, 40%)';
                break;

            case 'Short Break':
                statusElement.innerText = 'Short Break';
                backgroundColor.style.transition = 'background-color 5s ease-in';
                backgroundColor.style.backgroundColor = 'hsl(48, 23%, 40%)';
                break;

            case 'Long Break':
                statusElement.innerText = 'Long Break';
                backgroundColor.style.transition = 'background-color 5s ease-in';
                backgroundColor.style.backgroundColor = 'hsl(105, 16%, 40%)';
                break;

            case 'Pomodoro Stopped':
                statusElement.innerText = 'Pomodoro Stopped';
                statusElement.style.backgroundColor = 'firebrick';
                statusElement.style.color = 'white';
                backgroundColor.style.transition = 'background-color 3s ease-in';
                backgroundColor.style.backgroundColor = 'gray';
                break;              

            default:
                break;
        }
    }
});

