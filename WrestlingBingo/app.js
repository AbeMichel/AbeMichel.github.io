let neutral = true;
let bottom = false;
let top = false;
let misc = false;

const cells = [...document.querySelectorAll('.bingo-cell:not(.free-space)')];

function Shuffle(a) {
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }

}

function Refresh() {
    const neutralItems = [
        "Double Leg",
        "Single Leg",
        "High Crotch",
        "Outside Single",
        "Low Single",
        "Arm Drag",
        "2-on-1 Shovel",
        "Olympic Head Lock",
        "Lat Drop",
        "Arm Spin",
        "Fireman's Carry",
        "Dresser Dump",
        "Throw By",
        "Knee Pick",
        "Snatch Single",
        "Blast Double",
        "Inside Trip",
        "Outside Trip",
        "Foot Sweep",
        "Duck Under",
        "Super Duck",
        "Slide-By",
        "Imanari Roll",
        "Score from Underhook",
        "Score from FHL",
        "Score from Russian Tie",
        "Score from Space",
        "Score from Tie",
        "Score from Overhook",
        "Score from Double Unders",
        "Score from Space",
    ];
    const bottomItems = [
        "Stand-up",
        "Sit-out",
        "Switch",
        "Granby",
    ];
    const topItems = [
        ""
    ];
    const miscItems = [

    ];
    const possibleBingoItems = [
        ...(neutral ? neutralItems : []), 
        ...(bottom ? bottomItems : []), 
        ...(top ? topItems : []), 
        ...(misc ? miscItems : [])
    ];

    Shuffle(possibleBingoItems);
    
    for (let i = 0; i < Math.min(possibleBingoItems.length, cells.length); i++) {
        let chosen = possibleBingoItems[i];
        if (neutralItems.includes(chosen) && Math.random() < 0.25) {
            chosen += Math.random() < 0.5 ? ' (Left Side)' : ' (Right Side)';
        }
        cells[i].innerHTML = chosen;
        cells[i].classList.remove('selected');
    }

}

function Clear() {
    cells.forEach(c => c.classList.remove('selected'));
}

cells.forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('selected');
    });
});

document.getElementById("refresh-btn")?.addEventListener('click', Refresh)
document.getElementById("clear-btn")?.addEventListener('click', Clear)

Refresh();