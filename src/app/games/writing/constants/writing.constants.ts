export interface WritingLevel {
    slug: string;
    label: string;
    example: string;
    color: string;
    questionCount: number;
    texts: string[];
}

export const WRITING_LEVELS: WritingLevel[] = [
    {
        slug: "szavak",
        label: "Szavak",
        example: "alma",
        color: "bg-blue-600",
        questionCount: 10,
        texts: [
            "alma", "kutya", "cica", "iskola", "ceruza",
            "madár", "virág", "könyv", "labda", "hóember",
            "gyerek", "nyuszi", "lyuk", "golyó", "bagoly",
            "hajó", "folyó", "szőlő", "tűzoltó", "esernyő",
            "füzet", "kenyér", "medve", "róka", "csillag",
            "pillangó", "zsiráf", "dzsungel", "karácsony", "ajándék",
        ],
    },
    {
        slug: "rovid-mondatok",
        label: "Rövid mondatok",
        example: "Süt a nap.",
        color: "bg-violet-600",
        questionCount: 5,
        texts: [
            "Süt a nap.",
            "Esik a hó.",
            "A kutya ugat.",
            "Hol van a labda?",
            "Szeretem a csokit.",
            "Peti biciklizik.",
            "A cica tejet iszik.",
            "Anya mesét olvas.",
            "De szép ez a virág!",
            "Hány éves vagy?",
            "Zöld a fű a réten.",
            "Holnap úszni megyek.",
            "A bagoly éjjel repül.",
            "Kati almát eszik.",
            "Gyere velem játszani!",
        ],
    },
    {
        slug: "hosszu-mondatok",
        label: "Hosszú mondatok",
        example: "A kertben piros és sárga virágok nyílnak.",
        color: "bg-emerald-700",
        questionCount: 5,
        texts: [
            "A kertben piros és sárga virágok nyílnak.",
            "Reggel megmosom a fogamat, és iskolába megyek.",
            "A mókus diót gyűjt, mert közeleg a tél.",
            "Szombaton a nagymamával finom süteményt sütöttünk.",
            "A folyó partján két gólya keresett békát.",
            "Karácsonykor együtt díszítjük fel a fenyőfát.",
            "A kis hajó lassan úszott a tó közepén.",
            "Délután a barátommal fociztunk a játszótéren.",
            "Ha esik az eső, felveszem a gumicsizmámat.",
            "Az állatkertben láttunk zsiráfot, medvét és majmot.",
            "Este apa mesét olvas, aztán gyorsan elalszom.",
            "Milyen magasra repül a sárkány a szélben!",
        ],
    },
];

export const findWritingLevel = (slug?: string) =>
    WRITING_LEVELS.find((item) => item.slug === slug);
