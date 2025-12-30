let homeScore = 0
let guestScore = 0
let homeScoreEl = document.getElementById("homeScore")
let guestScoreEl = document.getElementById("guestScore")
let homeScoreBtnOne = document.getElementById("home-score-btn-1")
let guestScoreBtnOne = document.getElementById("guest-score-btn-1")

document.getElementById("homeScore").textContent = homeScore
document.getElementById("guestScore").textContent = guestScore

function addOne () {
    homeScore += 1
    homeScoreEl.textContent = homeScore
}

function addTwo () {
    homeScore += 2
    homeScoreEl.textContent = homeScore
}

function addThree () {
    homeScore += 3
    homeScoreEl.textContent = homeScore
}

function addONE () {
    guestScore += 1
    guestScoreEl.textContent = guestScore
}


function addTWO () {
    guestScore += 2
    guestScoreEl.textContent = guestScore
}


function addTHREE () {
    guestScore += 3
    guestScoreEl.textContent = guestScore
}

