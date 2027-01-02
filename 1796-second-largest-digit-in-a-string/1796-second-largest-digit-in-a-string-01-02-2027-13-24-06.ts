function secondHighest(s: string): number {
    let seen = false;
    for (const d of "9876543210") {
        if (s.includes(d)) {
            if (seen) {
                return Number(d);
            }
            seen = true;
        }
    }
    return -1;
}