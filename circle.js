function polar2rectangular(theta) {
    return [radius*Math.sin(theta)+x_origin, -radius*Math.cos(theta)+y_origin]
}

const canvas = document.getElementById('canvas_1');
const ctx = canvas.getContext('2d');

// parameter
const x_origin = 200
const y_origin = 200
const radius = 10
const angular_velocity = 1

// initial condition
let phase = 0

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    phase += (2*Math.PI/360) * angular_velocity;

    const [x, y] = polar2rectangular(phase)

    ctx.beginPath();
    ctx.arc(x, y, 5, 0, Math.PI * 2);
    ctx.fill();

    requestAnimationFrame(draw);
}

draw()