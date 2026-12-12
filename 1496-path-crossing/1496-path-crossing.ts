function isPathCrossing(path: string): boolean {
    const set = new Set();
    set.add('0-0');
    let x = 0, y = 0;
    for (let i = 0; i < path.length; i++) {
        if (path[i] === "E")
            x++;
        else if (path[i] === "W")
            x--;
        else if (path[i] === "S")
            y--;
        else 
            y++;
        const value = x + '-' + y;
        if (set.has(value))
            return true;
        set.add(value);
    }
    return false;
};