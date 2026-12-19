(() => {
    // ID
    const canvas = document.getElementById('canvas_vanderpol');
    const slider = document.getElementById("slider_vanderpol");
    const valueText = document.getElementById("value_vanderpol");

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
    let mu = Number(slider.value)

    // if any parameter changed
    slider.addEventListener("change", (e) => {
        // reset initial values of variable
        x = 0.5;
        y = 0;

        // change parameter
        valueText.textContent = e.target.value;
        mu = Number(e.target.value);

        // redraw an orbit
        ctx.beginPath();
    });

    // function for RK4
    function dudt(x, y){
        return [y - mu * (((x**3)/3)-x), -x]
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

        // v := dx/dt
        const v = y - mu*(((x**3)/3)-x);

        // draw an orbit in the (x, dx/dt) plane
        ctx.arc(x * scale + x_origin, -v * scale + y_origin, 0, 0, Math.PI * 2);
        ctx.stroke();

        // highlight the curret point 
        const dot = new Path2D();
        dot.arc(x * scale + x_origin, -v * scale + y_origin, 5, 0, Math.PI * 2);
        ctx.fillStyle = "black";
        ctx.fill(dot);

        requestAnimationFrame(draw);
    }

    draw();
})();