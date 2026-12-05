
// My Private Feature

function clickScroll() {

    // Create Buttuns
    const topBtn = document.createElement("div");
    const bottomBtn = document.createElement("div");

    // Inner Text
    topBtn.textContent = "Up";
    bottomBtn.textContent = "Down";

    // Css Style IN Buttons
    topBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;

        width: 65px;
        height: 65px;

        background-color: #5b0d25;
        color: #fff;

        display: flex;
        justify-content: center;
        align-items: center;

        font-size: 0.9rem;

        cursor: pointer;

        border-radius: 50%;
        border: 8px solid #811538;
    `;
    bottomBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;

        width: 65px;
        height: 65px;

        background-color: #5b0d25;
        color: #fff;

        display: flex;
        justify-content: center;
        align-items: center;

        font-size: 0.9rem;

        cursor: pointer;

        border-radius: 50%;
        border: 8px solid #811538;
    `;
    
    // Show Or Hide Buttons Then Scrolling
    window.addEventListener("scroll", () => {

        topBtn.style.display = window.scrollY > 1860 ? "flex" : "none";

        bottomBtn.style.display = window.scrollY > 1860 ? "none" : "flex";

    });

    // Click Event For Buttons
    topBtn.addEventListener("click", () => window.scrollTo({top: 0, behavior: "smooth"}));
    bottomBtn.addEventListener("click", () => window.scrollTo({top: document.documentElement.scrollHeight, behavior: "smooth"}));

    // Append Buttons In Body
    document.body.append(topBtn,bottomBtn);

};
clickScroll();


function renderGroupStatistics() {

    fetch("worldcup.json")
    .then(response => response.json())
    .then(data => {

        const group = data.groups;

        for (let i = 0; i < group.length; i++) {

            let currentGroup = group[i];

            let teams = currentGroup.teams;

            let teamRows = "";

            for (let j = 0; j < teams.length; j++) {

                let currentTeam = teams[j];

                teamRows += `

                    <!-- team group ${j+1} -->
                    <li class="list-group-item">
                        <div class="row group-team">
                            <div class="col-sm-4">
                                <span class="flag">
                                    <img 
                                        class="rounded-circle"
                                        src="https://flagcdn.com/w80/${currentTeam.flag}.png" 
                                        alt="flag"
                                    >
                                </span>
                                <span class="flag-name">${currentTeam.code}</span>
                            </div>
                            <div class="col-sm-2">${currentTeam.wins}</div>
                            <div class="col-sm-2">${currentTeam.losses}</div>
                            <div class="col-sm-2">${currentTeam.draws}</div>
                            <div class="col-sm-2"><b>${currentTeam.points}</b></div>
                        </div>
                    </li>

                `;

            }

            let card = `

                <!-- group ${i+1} -->
                <div class="col-sm-6 group mb-4">
                    <div class="card border-0 shadow">
                        <div class="card-header bg-primary">
                            <b>${currentGroup.name}</b>
                        </div>
                        <div class="row m-0 bg-secondary group-statistics">
                            <div class="col-sm-4">Team</div>
                            <div class="col-sm-2">W</div>
                            <div class="col-sm-2">L</div>
                            <div class="col-sm-2">D</div>
                            <div class="col-sm-2">PTS</div>
                        </div>
                        <ul class="list-group list-group-flush">
                            ${teamRows}
                        </ul>
                    </div>
                </div>

            `;

            document.getElementById("standing-group").innerHTML += card;

        }

    });

};
renderGroupStatistics();

function renderEndingMatches() {

    const countryCodes = {

        QAT: "qa",
        ECU: "ec",
        SEN: "sn",
        NED: "nl",

        ENG: "gb-eng",
        IRN: "ir",
        USA: "us",
        WAL: "gb-wls",

        ARG: "ar",
        KSA: "sa",
        MEX: "mx",
        POL: "pl",

        DEN: "dk",
        TUN: "tn",
        FRA: "fr",
        AUS: "au",

        GER: "de",
        JPN: "jp",
        ESP: "es",
        CRC: "cr",

        MAR: "ma",
        CRO: "hr",
        BEL: "be",
        CAN: "ca",

        SUI: "ch",
        CMR: "cm",
        BRA: "br",
        SRB: "rs",

        URU: "uy",
        KOR: "kr",
        POR: "pt",
        GHA: "gh"

    };

    fetch("worldcupmatches.json")
    .then(response => response.json())
    .then(data => {

        const matchesContainer = document.querySelector("#matches");

        let card = ``;

        for (let i = 0; i < data.matches.length; i++) {
            
            card = `
            
                <!-- match ${i+1} -->
                <div class="col-sm-12 mb-5">
                    <div class="card shadow rounded-pill">
                        <div class="card-body p-0">
                            <div class="row">
                                <!-- first team -->
                                <div class="col-sm-3 bg-primary first-team">
                                    <span class="flag mt-1">
                                        <img 
                                            class="rounded-circle" 
                                            src="https://flagcdn.com/w80/${countryCodes[data.matches[i].homeTeam.code]}.png" 
                                            alt="flag"
                                        >
                                    </span>
                                    <span class="flag-name">${data.matches[i].homeTeam.name}</span>
                                </div>
                                <!-- team match info -->
                                <div class="col-sm-6 team-info">
                                    <div class="row">
                                        <div class="col-sm-4 d-flex justify-content-center align-items-center">
                                            <b class="team-score">${data.matches[i].homeTeam.score}</b>
                                        </div>
                                        <div class="col-sm-4">
                                            <h6><b>${data.matches[i].group}</b></h6>
                                            <h4>${data.matches[i].status.toUpperCase()}</h4>
                                            <h6>${data.matches[i].date}</h6>
                                        </div>
                                        <div class="col-sm-4 d-flex justify-content-center align-items-center">
                                            <b class="team-score">${data.matches[i].awayTeam.score}</b>
                                        </div>
                                    </div> 
                                </div>
                                <!-- second team -->
                                <div class="col-sm-3 bg-primary second-team">
                                    <span class="flag mt-1">
                                        <img 
                                            class="rounded-circle" 
                                            src="https://flagcdn.com/w80/${countryCodes[data.matches[i].awayTeam.code]}.png"
                                            alt="flag"
                                        >
                                    </span>
                                    <span class="flag-name">${data.matches[i].awayTeam.name}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

            `;
            
            matchesContainer.innerHTML += card;
            
        }

        matchesContainer.lastElementChild.classList.remove("mb-5");

    });

};
renderEndingMatches();


