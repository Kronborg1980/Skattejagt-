# Norrönas skattejagt

Smyril Lines skattejagt for børn ombord på MS Norröna. Dansk, føroyskt, English og Deutsch.

Børnene løser opgaver på seks dæk. Hvert dæk giver et signalflag, og flagene staver S-M-Y-R-I-L.
Når ordet er løst, får barnet et diplom, som receptionen kan stemple.

| Fil | Hvad den er |
|---|---|
| `content.js` | Alle opgaver, svar og tekster på fire sprog, og personalekoden. **Det er her, du retter.** |
| `index.html` | Selve appen |
| `sw.js` | Gør at appen virker uden internet. Ret `VERSION`, når du har ændret noget |
| `manifest.webmanifest`, `icons/`, `fonts/` | Ikon, logo og skrifttype (ligger lokalt, intet hentes udefra) |

## Ret en opgave

Åbn `content.js`, find opgaven, ret teksten på alle fire sprog, og ret `VERSION` i `sw.js`.
I quizzer er **det første svar altid det rigtige**. Appen blander dem selv.
En tæl-opgave (`number`) skal have et facit, fx `answer:6`. Står der `answer:null`, er opgaven skjult, til du skriver tallet.

## Personalekode

Koden til at stemple diplomet står øverst i `content.js` (`staffCode`). Den ligger i åben kode,
så den beskytter ikke noget vigtigt.

## Privatliv

Ingen konto, ingen sporing og ingen server. Navn, svar og billeder gemmes kun på gæstens egen telefon.
