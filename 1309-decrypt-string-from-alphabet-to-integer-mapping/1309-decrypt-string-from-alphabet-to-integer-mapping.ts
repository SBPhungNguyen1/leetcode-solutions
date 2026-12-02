function freqAlphabets(s: string): string {
    let answer = '';
    const map = new Map();

    map.set('1', 'a');
    map.set('2', 'b');
    map.set('3', 'c');
    map.set('4', 'd');
    map.set('5', 'e');
    map.set('6', 'f');
    map.set('7', 'g');
    map.set('8', 'h');
    map.set('9', 'i');
    map.set('10#', 'j');
    map.set('11#', 'k');
    map.set('12#', 'l');
    map.set('13#', 'm');
    map.set('14#', 'n');
    map.set('15#', 'o');
    map.set('16#', 'p');
    map.set('17#', 'q');
    map.set('18#', 'r');
    map.set('19#', 's');
    map.set('20#', 't');
    map.set('21#', 'u');
    map.set('22#', 'v');
    map.set('23#', 'w');
    map.set('24#', 'x');
    map.set('25#', 'y');
    map.set('26#', 'z');

    for (let i = s.length - 1; i >= 0; i--) {
        if (s[i] === '#') {
            let key = `${s[i] + s[i - 1] + s[i - 2]}`.split('').reverse().join('');
            answer += map.get(key);
            i = i - 2;
        }
        else {
            answer += map.get(s[i]);
        }
    }

    return answer.split('').reverse().join('');
};