const countryBackgrounds = {
    INR: "india.jpg",
    USD: "usa.jpg",
    GBP: "uk.jpg",
    EUR: "france.jpg",
    JPY: "japan.jpg",
    KRW: "korea.jpg",
    CNY: "china.jpg",
    CAD: "canada.jpg",
    AUD: "australia.jpg",
    SGD: "singapore.jpg"
};

const placeInfo = {
    INR: {
        name: "Taj Mahal",
        country: "India",
        description: "The Taj Mahal is a white marble mausoleum built by Mughal emperor Shah Jahan in memory of his wife Mumtaz Mahal. It is one of the Seven Wonders of the World.",
        fact: "It changes color depending on the time of day!"
    },
    USD: {
        name: "Statue of Liberty",
        country: "USA",
        description: "The Statue of Liberty is a colossal neoclassical sculpture gifted by France to the United States, symbolizing freedom and democracy.",
        fact: "The crown has 7 spikes representing the seven seas and continents."
    },
    EUR: {
        name: "Eiffel Tower",
        country: "France",
        description: "The Eiffel Tower is a wrought-iron lattice tower in Paris and one of the most recognizable landmarks in the world.",
        fact: "It grows about 15 cm taller in summer!"
    },
    GBP: {
        name: "Big Ben",
        country: "United Kingdom",
        description: "Big Ben refers to the Great Bell of the clock at the Palace of Westminster in London.",
        fact: "Big Ben is actually the name of the bell, not the tower!"
    },
    JPY: {
        name: "Mount Fuji",
        country: "Japan",
        description: "Mount Fuji is Japan’s tallest mountain and an active volcano, considered sacred and a symbol of Japan.",
        fact: "It last erupted in 1707."
    },
    KRW: {
        name: "Gyeongbokgung Palace",
        country: "South Korea",
        description: "Gyeongbokgung is the largest of the Five Grand Palaces built during the Joseon dynasty.",
        fact: "It was destroyed and rebuilt multiple times."
    },
    CNY: {
        name: "Great Wall",
        country: "China",
        description: "The Great Wall of China is a series of fortifications built to protect Chinese states.",
        fact: "It’s over 21,000 km long!"
    },
    CAD: {
        name: "Niagara Falls",
        country: "Canada",
        description: "Niagara Falls is a group of three waterfalls at the US–Canada border.",
        fact: "Over 3,000 tons of water flow every second."
    },
    AUD: {
        name: "Sydney Opera House",
        country: "Australia",
        description: "A multi-venue performing arts centre and one of the most famous buildings in the world.",
        fact: "It took 14 years to build!"
    },
    SGD: {
        name: "Marina Bay Sands",
        country: "Singapore",
        description: "An integrated resort with a stunning infinity pool overlooking Singapore.",
        fact: "The rooftop pool is 57 floors high!"
    }
};

const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const amountInput = document.getElementById("amount");
const resultText = document.getElementById("result");
const modal = document.getElementById("placeModal");

/* ===== Background Change ===== */
fromCurrency.addEventListener("change", () => {
    const selected = fromCurrency.value;
    const imageName = countryBackgrounds[selected];
    document.body.style.backgroundImage = `url("images/${imageName}")`;
});

/* ===== Convert Currency ===== */
async function convert() {
    const amount = amountInput.value;
    const from = fromCurrency.value;
    const to = toCurrency.value;

    if (amount === "" || amount <= 0) {
        resultText.innerText = "Please enter a valid amount 😅";
        return;
    }

    resultText.innerText = "Converting... ⏳";

    try {
        const response = await fetch(`https://open.er-api.com/v6/latest/${from}`);
        const data = await response.json();

        if (data.result !== "success") {
            throw new Error("API Error");
        }

        const rate = data.rates[to];
        const convertedAmount = (amount * rate).toFixed(2);

        resultText.innerText = `${amount} ${from} = ${convertedAmount} ${to}`;
    } catch (error) {
        console.error(error);
        resultText.innerText = "Something went wrong 😢";
    }
}

/* ===== Swap Currencies ===== */
function swapCurrencies() {
    const temp = fromCurrency.value;
    fromCurrency.value = toCurrency.value;
    toCurrency.value = temp;

    // Trigger background update
    const imageName = countryBackgrounds[fromCurrency.value];
    document.body.style.backgroundImage = `url("images/${imageName}")`;

    convert();
}

/* ===== Open Modal on Background Click ===== */
document.body.addEventListener("click", function(e) {
    // Do NOT open modal if click inside converter OR modal content
    if (e.target.closest(".converter") || e.target.closest(".modal-content")) return;

    const selected = fromCurrency.value;
    const info = placeInfo[selected];
    if (!info) return;

    document.getElementById("placeName").innerText = info.name;
    document.getElementById("placeCountry").innerText = info.country;
    document.getElementById("placeDesc").innerText = info.description;
    document.getElementById("placeFact").innerText = "Fun Fact: " + info.fact;

    modal.style.display = "flex";
});

/* ===== Close Modal ===== */
function closeModal() {
    modal.style.display = "none";
}

/* ===== Click Outside Modal to Close ===== */
modal.addEventListener("click", function(e) {
    if (e.target === modal) {
        closeModal();
    }
});
