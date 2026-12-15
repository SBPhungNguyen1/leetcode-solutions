function numWaterBottles(numBottles: number, numExchange: number): number {
    let full = numBottles;
    let empty = 0;
    let count = 0;
    while (true) {
        count += full;
        empty += full;
        full = Math.floor(empty / numExchange);
        if (empty >= numExchange)
            empty = empty % numExchange;
        else 
            break;
    }
    return count;
};