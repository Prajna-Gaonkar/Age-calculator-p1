function calculateAge() {

    // Birth Details
    let birthYear = parseInt(document.getElementById("year").value);
    let birthDay = parseInt(document.getElementById("date").value);
    let birthMonthName = document.getElementById("month").value;

    // Convert month name to month number
    const months = [
        "January", "February", "March", "April",
        "May", "June", "July", "August",
        "September", "October", "November", "December"
    ];

    let birthMonth = months.indexOf(birthMonthName);

    // Get Current Date from input
    let currentDateInput = document.getElementById("currentDate").value;

    // Check if date is selected
    if (currentDateInput === "") {
        document.getElementById("result").innerHTML =
            "Please select today's date.";
        return;
    }

    let today = new Date(currentDateInput);

    let currentYear = today.getFullYear();
    let currentMonth = today.getMonth();
    let currentDay = today.getDate();

    // Initial age calculation
    let ageYear = currentYear - birthYear;
    let ageMonth = currentMonth - birthMonth;
    let ageDay = currentDay - birthDay;

    // If days are negative
    if (ageDay < 0) {

        // Get days in previous month
        let previousMonth = new Date(currentYear, currentMonth, 0);
        let daysInPreviousMonth = previousMonth.getDate();

        ageDay += daysInPreviousMonth;
        ageMonth--;
    }

    // If months are negative
    if (ageMonth < 0) {
        ageMonth += 12;
        ageYear--;
    }

    // Display Result
    document.getElementById("result").innerHTML =
        `You Are ${ageYear} Years, ${ageMonth} Months, ${ageDay} Days Old.`;
}