export const splitWords = (text: string): string[] =>
    text.normalize("NFC").trim().split(/\s+/).filter(Boolean);

// Az első eltérő szó sorszáma, vagy -1, ha a két szöveg megegyezik.
// A kis- és nagybetű, az ékezet és az írásjel is számít, a dupla szóköz nem.
export const findFirstWrongWord = (
    expected: string,
    typed: string,
): number => {
    const expectedWords = splitWords(expected);
    const typedWords = splitWords(typed);
    const length = Math.max(
        expectedWords.length,
        typedWords.length,
    );

    for (let index = 0; index < length; index++) {
        if (expectedWords[index] !== typedWords[index]) {
            return index;
        }
    }

    return -1;
};
