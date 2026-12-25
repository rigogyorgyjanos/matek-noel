export interface DictationStory {
    slug: string;
    title: string;
    sentences: string[];
}

// Minden mondat ponttal végződik, hogy hallás után is egyértelmű legyen
export const DICTATION_STORIES: DictationStory[] = [
    {
        slug: "hoember",
        title: "A hóember",
        sentences: [
            "Reggel nagy hó esett.",
            "Bence kiszaladt az udvarra.",
            "Három nagy hógolyót gurított.",
            "A hóember orra egy répa lett.",
            "Este a hóember még mindig mosolygott.",
        ],
    },
    {
        slug: "elveszett-cica",
        title: "Az elveszett cica",
        sentences: [
            "Lili cicája eltűnt a kertből.",
            "A kislány mindenhol kereste.",
            "Benézett a bokor alá is.",
            "A cica a fa tetején ült.",
            "Apa létrával hozta le.",
            "Lili boldogan megölelte.",
        ],
    },
    {
        slug: "kis-mokus",
        title: "A kis mókus",
        sentences: [
            "A mókus az erdőben lakott.",
            "Ősszel sok diót gyűjtött.",
            "Elrejtette egy odvas fába.",
            "Télen hideg szél fújt.",
            "A mókusnak volt elég ennivalója.",
        ],
    },
    {
        slug: "szuletesnap",
        title: "A születésnap",
        sentences: [
            "Ma van Marci születésnapja.",
            "Anya csokitortát sütött.",
            "Délután megjöttek a barátai.",
            "Együtt játszottak a szobában.",
            "Marci egy piros biciklit kapott.",
        ],
    },
    {
        slug: "kirandulas",
        title: "A kirándulás",
        sentences: [
            "Szombaton kirándulni mentünk.",
            "A hátizsákba szendvicset tettünk.",
            "Az erdőben láttunk egy őzet.",
            "A patak vize nagyon hideg volt.",
            "Este fáradtan értünk haza.",
        ],
    },
    {
        slug: "bator-kiskutya",
        title: "A bátor kiskutya",
        sentences: [
            "Volt egyszer egy kiskutya.",
            "Nagyon félt a vihartól.",
            "Egy éjjel sírást hallott.",
            "Egy kiscica ázott az esőben.",
            "A kiskutya kiment érte.",
            "Azóta jó barátok.",
        ],
    },
];
