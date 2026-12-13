function reformatDate(date: string): string {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const splits = date.split(' ');
    let result = splits[2]+'-';
    const day = splits[0].slice(0, -2);
    const indexMonth = months.indexOf(splits[1]) + 1;
    result += indexMonth >= 10 ? indexMonth : "0" + indexMonth;
    result += "-";
    result += + Number(day) >= 10 ? day : "0" + day;
    return result;
};