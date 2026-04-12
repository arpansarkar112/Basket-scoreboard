let homeScore = 0;
let guestScore = 0;

function increaseScore(teamId, increment) {

    let scoreEl = document.getElementById(teamId);
    if (teamId === "home-score") {
        homeScore += increment;
        scoreEl.textContent = homeScore;
    } 
    else {
        guestScore += increment;
        scoreEl.textContent = guestScore;
    }
}

function resetScore(teamId) {
    let scoreEl = document.getElementById(teamId);
    
    if (teamId === "home-score") {
        homeScore = 0; 
        scoreEl.textContent = homeScore;
    } else {
        guestScore = 0; 
        scoreEl.textContent = guestScore;
    }
}