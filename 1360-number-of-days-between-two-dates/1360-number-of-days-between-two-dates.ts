function daysBetweenDates(date1: string, date2: string): number {
    // get 01/01/1970 to be the 1;
    return Math.abs(countDays(date1) - countDays(date2));
};

function countDays (date: string) : number {
    const [year, month, day] = date.split('-');
    let total = 365 * (parseInt(year) - 1970) +  parseInt(day);
    const months = [0,31,28,31,30,31,30,31,31,30,31,30,31];
    for (let i = 1; i < parseInt(month); i++) {
        total += months[i];
    }
    for (let i = 1970; i < parseInt(year); i = i + 2) {
        if (isLeapYear(i))
            total += 1;
    }
    if (parseInt(month) > 2 && isLeapYear(parseInt(year)))
        total++;
    return total;
}

function isLeapYear (year: number) : boolean {
    if (year % 400 === 0 || (year % 100 !== 0 && year % 4 === 0))
        return true;
    return false;
}