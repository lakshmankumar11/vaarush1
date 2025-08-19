function updateDateTime() {
    const dateTimeElements = document.querySelectorAll('#datetime, #datetime2');
    const now = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
    const formattedDateTime = now.toLocaleDateString('en-US', options);

    dateTimeElements.forEach(element => {
        element.textContent = formattedDateTime;
    });
}

// Update date and time every second

setInterval(updateDateTime, 1000);
updateDateTime();  // Initial call to set the date and time immediately on page load
