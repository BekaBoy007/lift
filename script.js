const lift = document.querySelector(".block");
const buttons = document.querySelectorAll("button");

const floorHeight = 80;

let current = 0;     
let queue = [];      
let moving = false;  

buttons.forEach(btn => {
    btn.onclick = () => {
        const floor = +btn.dataset.floor;

        if (floor === current || queue.includes(floor)) return;

        queue.push(floor);
        move();
    };
});

function move() {
    if (moving || queue.length === 0) return;

    moving = true;
    const target = queue.shift();

    lift.style.transform =
        `translate(-50%, -${target * floorHeight}px)`;

    const time = Math.abs(target - current) * 1000;

    setTimeout(() => {
        current = target;
        moving = false;
        move();
    }, time);
}
