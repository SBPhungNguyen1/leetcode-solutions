function reorderSpaces(text: string): string {
    let spaces = 0;
    for (let i = 0; i < text.length; i++) {
        if (text[i] === " ")
            spaces++;
    }
    const words = text.split(" ").filter(item => item !== "");

    if (words.length === 1)
        return words[0] + " ".repeat(spaces);

    let result = "";
    const gap = Math.floor(spaces / (words.length - 1));
    const remain = spaces % (words.length - 1);

    console.log(gap, remain);

    for (let i = 0; i < words.length - 1; i++) {
        result += words[i] + " ".repeat(gap);
    }
    return result + words[words.length - 1] + " ".repeat(remain);
};