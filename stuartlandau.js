(() => {
    // ID
    const canvas = document.getElementById('canvas_stuartlandau');
    const slider1 = document.getElementById("slider1_stuartlandau");
    const slider2 = document.getElementById("slider2_stuartlandau");
    const slider3 = document.getElementById("slider3_stuartlandau");
    const valueText1 = document.getElementById("value1_stuartlandau");
    const valueText2 = document.getElementById("value2_stuartlandau");
    const valueText3 = document.getElementById("value3_stuartlandau");

    // coordinates
    const ctx = canvas.getContext('2d');
    const x_origin = 150
    const y_origin = 150
    const scale = 50

    // setting for high resolution 
    const dpr = window.devicePixelRatio || 1;
    canvas.style.width = canvas.width + 'px';
    canvas.style.height = canvas.height + 'px';
    canvas.width *= dpr;
    canvas.height *= dpr;
    ctx.scale(dpr, dpr);

    // differential time
    const step = 0.05

    // initial values of variables
    let x = 0.5
    let y = 0

    // parameter
    let mu = Number(slider1.value)
    let omega = Number(slider2.value)
    let b = Number(slider3.value)

    // if any parameter changed
    slider1.addEventListener("change", (e) => {
        // reset initial values of variable
        x = 0.5;
        y = 0;

        // change parameter
        valueText1.textContent = e.target.value;
        mu = Number(e.target.value);

        // redraw an orbit
        ctx.beginPath();
    });
    slider2.addEventListener("change", (e) => {
        // reset initial values of variable
        x = 0.5;
        y = 0;

        // change parameter
        valueText2.textContent = e.target.value;
        omega = Number(e.target.value);

        // redraw an orbit
        ctx.beginPath();
    });
    slider3.addEventListener("change", (e) => {
        // reset initial values of variable
        x = 0.5;
        y = 0;

        // change parameter
        valueText3.textContent = e.target.value;
        b = Number(e.target.value);

        // redraw an orbit
        ctx.beginPath();
    });

    // function for RK4
    function dudt(x, y){
        return [mu*x - omega*y - (x**2 + y**2)*(x-b*y), omega*x + mu*y - (x**2 + y**2)*(b*x+y)]
    }

    // draw an orbit
    function draw() {
        // clear the canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // numerical simulation by RK4
        const k1 = dudt(x, y)
        const k2 = dudt(x + step * k1[0]/2, y + step * k1[1]/2)
        const k3 = dudt(x + step * k2[0]/2, y + step * k2[1]/2)
        const k4 = dudt(x + step * k3[0],   y + step * k3[1])

        x += step * (k1[0] + 2*k2[0] + 2*k3[0] + k4[0]) / 6
        y += step * (k1[1] + 2*k2[1] + 2*k3[1] + k4[1]) / 6

        // draw an orbit in the (x, y) plane
        ctx.arc(x * scale + x_origin, y * scale + y_origin, 0, 0, Math.PI * 2);
        ctx.stroke();

        // highlight the curret point 
        const dot = new Path2D();
        dot.arc(x * scale + x_origin, y * scale + y_origin, 5, 0, Math.PI * 2);
        ctx.fillStyle = "black";
        ctx.fill(dot);

        requestAnimationFrame(draw);
    }

    draw();
})();