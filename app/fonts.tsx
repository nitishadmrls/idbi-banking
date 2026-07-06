import localFont from "next/font/local";


export const erode = localFont({
    src: [
        {
            path: './fonts/erode/Erode-Variable.ttf',
            style: 'normal',
            weight: '100 900',
        },
        {
            path: './fonts/erode/Erode-VariableItalic.ttf',
            style: 'normal',
            weight: '100 900',
        },
    ],
    display: 'swap',
    variable: '--font-erode',
});

export const recia = localFont({
    src: [
        {
            path: './fonts/recia/Recia-Variable.ttf',
            style: 'normal',
            weight: '100 900',
        },
        {
            path: './fonts/recia/Recia-VariableItalic.ttf',
            style: 'italic',
            weight: '100 900',
        },
    ],
    variable: '--font-recia',
    display: 'swap',
});