const quotes = [
    "hellere lille og vågen...",
    "man skal ikke slå større brød op...",
    "I'll be back",
    "så komkmer du også her?...",
    "Palle er sej...",
    "Viser tænder"
];

const usedIndexes = new Set();
const quoteElement = document.getElementById("quote");

function generateQuote() {
    if (usedIndexes.size >= quotes.length){
        usedIndexes.clear();
    }
    while (true){
        const randomIdx = Math.floor(Math.random() * quotes.length);

        if (usedIndexes.has(randomIdx)) continue;

        const quote = quotes[randomIdx];
        quoteElement.innerHTML = quote;
        usedIndexes.add(randomIdx);
        break;
    }
    
}