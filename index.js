// code for hamburger menu
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-menu");

if (menuToggle && navLinks){
    menuToggle.addEventListener("click", () => {
        navLinks.classList.toggle("active");
        menuToggle.classList.toggle("is-active");
    })
}

// code for fighter details page
const fightersData = {
    ali : {
        id: "ali",
        name: "Muhammad Ali",
        Nickname: "The Greatest",
        img: "/fighter_pics/Ali.jpg",
        desc: "Muhammad Ali was an American professional boxer and activist. Nicknamed 'The Greatest', he is regarded as one of the most significant sports figures of the 20th century. A three-time World Heavyweight Champion, Ali was known for his quick footwork, unshakeable confidence, catchy trash talk and profound social activism.",
        record: "56 Wins - 5 Losses",
        career: "1960 - 1981"
    },
    tyson : {
        id: "tyson",
        name: "Mike Tyson",
        Nickname: "Iron Mike",
        img: "/fighter_pics/mike-tyson.jpg",
        desc: "Mike Tyson is an American former professional boxer. He reigned as the undisputed world heavyweight champion and holds the record as the youngest boxer to win a heavyweight title. Tyson was a phenomenon known for his ferocious knockout power and intimidating aura. In his prime, he was considered the 'Baddest Man on the Planet'.",
        record: "50 Wins - 6 Losses",
        career: "1985 - 2005"
    },
    khabib : {
        id: "khabib",
        name: "Khabib Nurmagomedov",
        Nickname: "The Eagle",
        img: "/fighter_pics/Khabib.jpg",
        desc: "Khabib Abdulmanapovich Nurmagomedov is a Russian former professional mixed martial artist. He competed in the Lightweight division of the UFC, where he was the longest-reigning UFC Lightweight Champion. Khabib utilized elite Sambo and wrestling to maul opponents, retiring with a pristine 29-0 record.",
        record: "29 Wins - 0 Losses",
        career: "2008 - 2020"
    },
    islam : {
        id: "islam",
        name: "Islam Makhachev",
        Nickname: "That Guy",
        img: "/fighter_pics/makhachev.jpg",
        desc: "Islam Ramazanovich Makhachev is a Russian professional mixed martial artist and current pound-for-pound king, known for his elite grappling, wrestling, and evolving striking, Islam combines suffocating Dagestani wrestling with highly technical striking, dominating the Lightweight division with a near-perfect record.",
        record: "28 Wins - 1 Loss",
        career: "2010 - Present"
    },
    dc : {
        id: "dc",
        name: "Daniel Cormier",
        Nickname: "DC",
        img: "/fighter_pics/dc.jpg",
        desc: "One of only four 'Champ-Champs' in UFC history. An Olympic wrestler who held both the Heavyweight and Light Heavyweight belts simultaneously, celebrated for his elite grappling and boxing.",
        record: "22 Wins - 3 Losses",
        career: "2009 - 2020" 
    },
    gsp : {
        id: "gsp",
        name: "Georges St-Pierre",
        Nickname: "Rush",
        img: "/fighter_pics/gsp.jpg",
        desc: "Georges St-Pierre is a Canadian former professional mixed martial artist. He is widely regarded as one of the greatest fighters in MMA history. The quintessential martial artist. GSP dominated the Welterweight division for years with his athletic wrestling and jab, later returning to capture the Middleweight title, cementing his legacy.",
        record: "26 Wins - 2 Losses",
        career: "2002 - 2017"
    },
    adesanya : {
        id: "adesanya",
        name: "Israel Adesanya",
        Nickname: "The Last Stylebender",
        img: "/fighter_pics/adesanya.webp",
        desc: "A master of striking. Adesanya translated his elite kickboxing background into a dominant reign as Middleweight Champion, known for his feints, footwork, and counter-striking.",
        record: "24 Wins - 3 Losses",
        career: "2012 - Present" 
    },
    pereira : {
        id: "pereira",
        name: "Alex Pereira",
        Nickname: "Poatan",
        img: "/fighter_pics/pereira.jpg",
        desc: "Possessor of the 'Touch of Death'. A former two-division Glory Kickboxing champion who rapidly conquered the UFC, winning titles at both Middleweight and Light Heavyweight.",
        record: "11 Wins - 2 Losses",
        career: "2015 - Present" 
    },
    jones : {
        id: "jones",
        name: "Jon Jones",
        Nickname: "Bones",
        img: "/fighter_pics/jones.jpg",
        desc: "Jonathan Dwight Jones is an American professional mixed martial artist. Jones is widely considered the greatest MMA talent of all time. Jones holds the record for most title fight wins, reigning supreme as both the Light Heavyweight and Heavyweight Champion.",
        record: "28 Wins - 1 Loss",
        career: "2008 - 2025" 
    },
    silva : {
        id: "silva",
        name: "Anderson Silva",
        Nickname: "The Spider",
        img: "/fighter_pics/silva.jpg",
        desc: "Anderson da Silva is a Brazilian-American mixed martial artist and boxer. A martial arts wizard, Silva holds the record for the longest title reign in UFC history (2,457 days). Known for his Matrix-like dodging and pinpoint striking accuracy.",
        record: "34 Wins - 11 Losses",
        career: "1997 - 2020" 
    },
    dj : {
        id: "dj",
        name: "Demetrious Johnson",
        Nickname: "Mighty Mouse",
        img: "/fighter_pics/dj.jpg",
        desc: "Demetrious Johnson is an American mixed martial artist, widely regarded as one of the greatest flyweights in MMA history. He was the inaugural UFC Flyweight Champion and holds the record for most consecutive title defenses in UFC history (11).",
        record: "25 Wins - 4 Losses - 1 Draw",
        career: "2006 - 2023" 
    },
    khamzat : {
        id: "khamzat",
        name: "Khamzat Chimaev",
        Nickname: "Borz",
        img: "/fighter_pics/khamzat.jpg",
        desc: "Khamzat Chimaev is a Russian-born Swedish mixed martial artist competing in the UFC. Known for his relentless wrestling and striking, Chimaev has quickly risen to prominence as one of the most dominant undefeated fighters in modern MMA.",
        record: "15 Wins - 0 Losses",
        career: "2018 - present" 
    },
    joshua : {
        id: "joshua",
        name: "Anthony Joshua",
        Nickname: "AJ",
        img: "/fighter_pics/joshua.jpg",
        desc: "Anthony Joshua is a British professional boxer and former two-time unified heavyweight champion, holding the WBA, IBF, WBO, and IBO titles during his career. He is known for his knockout power and Olympic gold medal in the 2012 London Games.",
        record: "29 Wins - 4 Losses",
        career: "2013 - present" 
    }
}

const urlParams = new URLSearchParams(window.location.search);
const fighterId = urlParams.get("id");
const fighter = fightersData[fighterId];

if (fighter){
    document.getElementById("fighter-img").src = fighter.img;
    document.getElementById("fighter-name").textContent = fighter.name;
    document.getElementById("fighter-nickname").textContent = fighter.Nickname;
    document.getElementById("fighter-desc").textContent = fighter.desc;
    document.getElementById("fighter-record").textContent = fighter.record;
    document.getElementById("fighter-career").textContent = fighter.career;
}
else {
    try {
     document.querySelector(".detailContainer").textContent = "Fighter Not Found";   
    } catch (error) {
        console.error(error);
    }
}

// code for Home page
const homeFightersSection = document.getElementById("home-fighters");

if (homeFightersSection){
    const keys = Object.keys(fightersData);
    
    function updateCards(){
        let indices = new Set();

        while(indices.size < 3){
            indices.add(Math.floor(Math.random() * keys.length))
        }
        
        const selectedIndices = Array.from(indices);
        
        const f1 = fightersData[keys[selectedIndices[0]]];
        document.getElementById("img1").src = f1.img;
        document.getElementById("name1").textContent = f1.name;
        document.getElementById("name1").textContent = f1.name;
        document.getElementById("link1").href = `fighterDetail.html?id=${f1.id}`;

        const f2 = fightersData[keys[selectedIndices[1]]];
        document.getElementById("img2").src = f2.img;
        document.getElementById("name2").textContent = f2.name;
        document.getElementById("link2").href = `fighterDetail.html?id=${f2.id}`;

        const f3 = fightersData[keys[selectedIndices[2]]];
        document.getElementById("img3").src = f3.img;
        document.getElementById("name3").textContent = f3.name;
        document.getElementById("link3").href = `fighterDetail.html?id=${f3.id}`;
    }
    setInterval(updateCards, 5000);
}

// code for FIGHTERS page
const fightersMainSection = document.getElementById("fighters-mainSection");

if (fightersMainSection){
    const fighters = Object.values(fightersData);
    
    fighters.forEach(fighter => {
        const fightersHtml = `
            <a href="fighterDetail.html?id=${fighter.id}">
                <div class="fighter-card">
                    <img src=${fighter.img} alt=${fighter.name}>
                    <span>${fighter.name}</span>
                </div>
            </a>
        `;
        fightersMainSection.innerHTML += fightersHtml;
    })
}

// code for FIGHTS page
const fightsContainer = document.getElementById("fights-container");

if (fightsContainer){
    const mockFights = [
        {
            eventName: "UFC 312: Adesanya vs. Du Plessis",
            date: "14-02-2026",
            time: "22:00:00",
            fighter1: "Israel Adesanya",
            fighter2: "Dricus Du Plessis"
        },
        {
            eventName: "UFC Fight Night: Holloway vs. Topuria",
            date: "28-06-2026",
            time: "20:00:00",
            fighter1: "Max Holloway",
            fighter2: "Ilia Topuria"
        },
        {
            eventName: "UFC 313: Makhachev vs. Oliveira 2",
            date: "14-08-2026",
            time: "22:00:00",
            fighter1: "Islam Makhachev",
            fighter2: "Charles Oliveira"
        },
        {
            eventName: "PFL World Championship",
            date: "05-05-2026",
            time: "19:00:00",
            fighter1: "Francis Ngannou",
            fighter2: "Renan Ferreira"
        },
        {
            eventName: "Boxing: Fury vs. Joshua",
            date: "20-09-2026",
            time: "23:00:00",
            fighter1: "Tyson Fury",
            fighter2: "Anthony Joshua"
        }
    ];
    
    fightsContainer.innerHTML = '';

    mockFights.forEach(event => {
        const fightsHtml = `
        <div class="fight-card">
            <div class="event-name">${event.eventName}</div>
            <div class="fight-matchup">
                <span class="fighter-name">${event.fighter1}</span>
                <span class="vs-badge">VS</span>
                <span class="fighter-name">${event.fighter2}</span>
            </div>
            <div class="event-date">
                📅${event.date}<br>
                ⏰${event.time}
            </div>
         </div>
        `;
        fightsContainer.innerHTML += fightsHtml;
    });
};

// code for NEWS page
const newsContainer = document.getElementById("news-container");

if (newsContainer){
    const apiKey = "pub_07602a64a5e3416494f3ac6d3a188873";
    const url = `https://newsdata.io/api/1/latest?apikey=${apiKey}&q=ufc&language=en&removeduplicate=1`;
    
    try {
        fetch(url)
        .then(response => response.json())
        .then(data => {
            newsContainer.innerHTML = '';

            if (data.results && data.results.length > 0){
                data.results.forEach(article => {
                    const img = article.image_url ? article.image_url : "mma poster.jpg";

                    const newsHtml = `
                        <a href="${article.link}" target="_blank" class="news-card">
                            <img src="${img}" alt="News Image">
                            <div class="news-content">
                                <h3>${article.title}</h3>
                                <p>${article.description ? article.description.substring(0, 100) + '...' : 'Click to read more...'}</p>
                                <span class="read-more">Read Article &rarr;</span>
                            </div>
                        </a>
                    `;
                    newsContainer.innerHTML += newsHtml;
                });
            }
            else{
                newsContainer.innerHTML = "<h3>No news found.<h3/>"
            }
        })
    } catch (error) {
        console.error(error);
        newsContainer.innerHtml = "API not found";
    }
};