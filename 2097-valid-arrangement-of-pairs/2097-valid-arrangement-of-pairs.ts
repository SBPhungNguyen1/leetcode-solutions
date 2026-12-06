function validArrangement(pairs: number[][]): number[][] {
    const into = new Map<number, number[]>();
    const exits = new Map<number, number>();

    for (const [a, b] of pairs) {
        if (!into.has(b))
            into.set(b, []);
        into.get(b)!.push(a);
        exits.set(a, (exits.get(a) ?? 0) + 1);
    }

    let last = pairs[0][1];
    for (const [b, starts] of into)
        if (starts.length > (exits.get(b) ?? 0)) {  
            last = b;
            break;
        }

    const ans: number[][] = [], stack = [last];
    while (stack.length) {
        const starts = into.get(stack.at(-1)!);
        if (starts?.length) {
            stack.push(starts.pop()!);
        } else {
            const a = stack.pop()!;
            if (stack.length)
                ans.push([a, stack.at(-1)!]);
        }
    }

    return ans;
}