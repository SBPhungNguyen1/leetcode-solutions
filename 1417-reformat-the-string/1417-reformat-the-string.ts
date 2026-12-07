function reformat(s: string): string {
    let countA = [];
    let countN = [];
    for (let i = 0; i < s.length; i++) {
        if (s[i].toString() >= 'a' && s[i].toString() <= 'z')
            countA.push(s[i]);
        else
            countN.push(s[i]);
    }
    if (Math.abs(countA.length - countN.length) > 1)
        return "";
    
    let result = "";
    let i = 0;
    let j = 0;
    if (countA.length > countN.length) {
        while (i < countA.length || j < countN.length) {
            if (i < countA.length) {
                result += countA[i];
                i++;
            }
            if (j < countN.length) {
                result += countN[j];
                j++;
            }    
        }
    } else {
        while (i < countA.length || j < countN.length) {
            if (j < countN.length) {
                result += countN[j];
                j++;
            }  

            if (i < countA.length) {
                result += countA[i];
                i++;
            }  
        }
    }
    return result;
};