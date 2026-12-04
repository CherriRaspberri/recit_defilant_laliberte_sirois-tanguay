// ScrollTrigger setup
gsap.registerPlugin(ScrollTrigger, SplitText, CustomEase, CustomWiggle);

// Local JS files imports
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import * as ch07 from "./chapitres/ch-07.js";

import { createNavigation } from "./navigation.js";
import { createProgressBar } from "./navigation.js";

const chapterModules = [ ch01, ch02, ch03, ch04, ch05, ch06, ch07 ];

// #region Vue implementation 

//---
// Vue component implementation - Navigation bar - Olivier Laliberté - 2026

// Fetches every chapter in HTML document
const chaptersList = document.querySelectorAll(".chapter");
// Creates an array made of all chapters 
// Every chapter comes with their chapter id and title
const chaptersArray = Array.from(chaptersList).map((section) => ({
    id: section.id
}));

//---
// API fetch and implementation - Olivier Laliberté - 2026

// Creates URL to try to fetch
const apiUrl = new URL("https://api.open-meteo.com/v1/forecast");
apiUrl.search = new URLSearchParams({
    latitude: "45.5088",
    longitude: "-73.5878",
    hourly: "temperature_2m_max,rain",
    timezone: "America/New_York",
    limit: "1"
});

// Loads API request : temperature 
// Returns the next hourly temperature
async function loadTemperature() {
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error("Météo introuvable (" + response.status + ")");
    }
    const data = await response.json();
    return data.hourly.temperature_2m_max[0];
}
// Loads API request : rain 
async function loadRain() {
    const response = await fetch(apiUrl);
    if (!response.ok) {
        throw new Error("Météo introuvable (" + response.status + ")");
    }
    const data = await response.json();
    return data.hourly.rain[0];
}

// API variable instances
let temperatures;
let rain;
// API const instances
const GOOD_TEMP = 20;
const NO_RAIN = 0;

// Fetches weather from API
async function showWeather() {
    // Requests to API - puts received values into variables
    try {
        temperatures = await loadTemperature();
        rain = await loadRain();
    } catch (error) {
        // Error catch
        console.error(error + " : defaulting to failproof values.");
        // Failproof values : 
        // Temp : 20 (hot)
        temperatures = 20;
        // Rain : 0 (sunny)
        rain = 0;
    }
}

// Sends data to widget in HTML
// 2 variables of data : 
// - temperature : checks levels of temp
// - rain : checks levels of rain in mm
// function : isGoodPoolWeather : returns a boolean
function createWeatherWidget(temp, rain) {
    return Vue.createApp({
        data() {
            return {
                temperature: temp,
                rain: rain
            }
        },
        methods: {
            // Returns true or false depending on the temperature and the rain %
            isGoodPoolWeather() {
                let isGoodWeather = false;
                // Checks if there is no rain outside
                if (rain == NO_RAIN) {
                    // Checks if the tempearture is equal or above 
                    if (temp >= GOOD_TEMP) {
                        isGoodWeather = true;
                    }
                }
                // Returns a bool
                return isGoodWeather;
            }
        }
    }).mount(".pool-weather-widget");

}
// #endregion 

// #region Chapter creation
// 


// Loads chapters contents from json file
async function loadChapters() {
    const response = await fetch("./data/data.json");
    const chaptersList = response.json();
    return chaptersList;
}

// Returns a section with its content container. Chapter specific function "createMedia()" is called to insert elements inside the chapter.
function createChapter(chapter, chapterModule) {
    // Checks if JSON object has a water background. If so, structure change to implement water bg
    if (chapter.contenu.fond_eau) {
        return `
        <section class="chapter" id="${chapter.id}">
            <div id="${chapter.id}-water-bg"></div>
            <div class="title shrikhand-regular" id="${chapter.id}-title">
                <h2>${chapter.titre}</h2>
            </div>
            ${chapterModule.createMedia(chapter)}
        </section>
        `;
    }

    // If JSON object does not have a water bg, implement normal structure
    return `
        <section class="chapter" id="${chapter.id}">
            <div class="title shrikhand-regular" id="${chapter.id}-title">
                <h2>${chapter.titre}</h2>
            </div>
            ${chapterModule.createMedia(chapter)}
        </section>
    `;
}

// #endregion

// Init : used to initialize everything made with async functions
async function init() {
    // Fetches chapters from JSON file
    const chapters = await loadChapters();
    // Fetches DOM element recit 
    const recit = document.getElementById("recit");
    // Adds every chapter in the recit
    let chaptersListHTML = chapters.map((chapter, index) => {
        if (chapter.id === "ch02" || chapter.id === "ch03" || chapter.id === "ch04" || chapter.id === "ch05") {
            return createChapter(chapter, chapterModules[index]);
        }
    }).join('');

    recit.insertAdjacentHTML("beforeend", chaptersListHTML);

    // For each chapter, animates it
    chapters.forEach((chapter, index) => {
        if (chapter.id === "ch02" || chapter.id === "ch03" || chapter.id === "ch04") {
            const chapterElement = document.getElementById(chapter.id);
            chapterModules[index].animate();
        }
    });

    // Weather widget creation
    await showWeather();
    createWeatherWidget(temperatures, rain);
    // Selects every new chapter created
    let navChaptersList = document.querySelectorAll("section");
    // Adds the nav bar in the project
    window.nav = createNavigation(navChaptersList);
    // Adds progression bar in the project
    window.nav = createProgressBar();

    // Refreshes scrollTriggers 
    ScrollTrigger.refresh();
}
init();
