function canMakeSubsequence(s: string, t: string): boolean {
    const sourceLength = s.length;
    const targetLength = t.length;

    if (sourceLength > targetLength) {
        return false;
    }

    const prefixPosition: number[] = new Array(sourceLength);
    let targetIndex = 0;

    for (let sourceIndex = 0; sourceIndex < sourceLength; sourceIndex++) {
        while (targetIndex < targetLength && t[targetIndex] !== s[sourceIndex]) {
            targetIndex++;
        }

        prefixPosition[sourceIndex] = targetIndex;

        if (targetIndex < targetLength) {
            targetIndex++;
        }
    }

    // Match the suffix as late as possible while scanning from the right.
    let suffixPosition = targetLength;
    let scanIndex = targetLength - 1;

    for (let sourceIndex = sourceLength - 1; sourceIndex >= 0; sourceIndex--) {
        const prefixEnd = sourceIndex === 0 ? -1 : prefixPosition[sourceIndex - 1];

        if (prefixEnd + 1 < suffixPosition) {
            return true;
        }

        while (scanIndex >= 0 && t[scanIndex] !== s[sourceIndex]) {
            scanIndex--;
        }

        if (scanIndex < 0) {
            return false;
        }

        suffixPosition = scanIndex;
        scanIndex--;
    }

    return false;
}