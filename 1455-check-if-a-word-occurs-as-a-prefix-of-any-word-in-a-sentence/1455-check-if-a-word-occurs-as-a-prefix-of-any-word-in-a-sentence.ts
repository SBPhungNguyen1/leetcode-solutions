function isPrefixOfWord(sentence: string, searchWord: string): number {
    let splits = sentence.split(" ");
    for (let i = 0; i < splits.length; i++) {
        if (splits[i].length < searchWord.length)
            continue;
        else {
            const check = splits[i].slice(0, searchWord.length);
            if (check === searchWord)
                return i + 1;
        }
    }
    return -1;
};