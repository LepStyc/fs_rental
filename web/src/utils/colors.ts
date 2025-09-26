const Colors: { [key: string]: string } = {
    '~s~': '#fff',
    '~u~': '#17191daa',
    '~r~': '#c9302f',
    '~g~': '#5fa05d',
    '~b~': '#0fb3da',
    '~y~': '#c0a24b',
    '~o~': '#fb8936',
    '~p~': '#b19bd9',
    '~m~': '#684b38'
}

const formatedColors = (value: string) => {
    let currentColor = ''; // Track the current color
    let cleanedString = ''; // String without color codes
    let i = 0;

    while (i < value.length) {
        if (value[i] === '~') {
            const code = value.slice(i, i + 3);
            if (Colors[code as keyof typeof Colors]) {
                currentColor = Colors[code];
                i += 3;
                continue;
            }
        }

        cleanedString += value[i];
        i++;
    }

    return { color: currentColor || '#fff', text: cleanedString };
}

export default formatedColors; 