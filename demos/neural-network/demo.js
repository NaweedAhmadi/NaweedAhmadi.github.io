(() => {
  const EPOCHS = 250;
  const DATA_X = [-1, 0, 1, 2, 3, 4];
  const DATA_Y = DATA_X.map((x) => 2 * x - 1);

  const $ = (id) => document.getElementById(id);
  const chart = $("chart"), trainButton = $("train"), slider = $("x");
  const status = $("status"), predictionText = $("prediction");

  // Chart area and the range of values it shows
  const box = { left: 44, right: 706, top: 14, bottom: 366 };
  const range = { x: [-2, 20], y: [-10, 45] };
  const px = (x) => box.left + ((x - range.x[0]) / (range.x[1] - range.x[0])) * (box.right - box.left);
  const py = (y) => box.bottom - ((y - range.y[0]) / (range.y[1] - range.y[0])) * (box.bottom - box.top);

  const add = (tag, attrs, text) => {
    const el = document.createElementNS("http://www.w3.org/2000/svg", tag);
    for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
    if (text !== undefined) el.textContent = text;
    chart.append(el);
    return el;
  };

  const clip = document.createElementNS("http://www.w3.org/2000/svg", "clipPath");
  clip.id = "area";
  clip.innerHTML = `<rect x="${box.left}" y="${box.top}" width="${box.right - box.left}" height="${box.bottom - box.top}"/>`;
  chart.append(clip);

  for (let y = -10; y <= 40; y += 10) {
    add("line", { class: "grid", x1: box.left, x2: box.right, y1: py(y), y2: py(y) });
    add("text", { class: "tick", x: box.left - 8, y: py(y) + 4, "text-anchor": "end" }, String(y).replace("-", "−"));
  }
  for (let x = 0; x <= 20; x += 5) {
    add("text", { class: "tick", x: px(x), y: box.bottom + 22, "text-anchor": "middle" }, x);
  }
  const fit = add("line", { class: "fit", "clip-path": "url(#area)", visibility: "hidden" });
  DATA_X.forEach((x, i) => add("circle", { class: "point", cx: px(x), cy: py(DATA_Y[i]), r: 5.5 }));
  const guess = add("circle", { class: "guess", r: 6.5, visibility: "hidden" });

  let slope = 0, intercept = 0, trained = false;
  const signed = (n) => (n < 0 ? `− ${Math.abs(n).toFixed(3)}` : `+ ${n.toFixed(3)}`);

  function draw() {
    const [x0, x1] = range.x;
    const line = { x1: px(x0), y1: py(slope * x0 + intercept), x2: px(x1), y2: py(slope * x1 + intercept), visibility: "visible" };
    for (const [key, value] of Object.entries(line)) fit.setAttribute(key, value);

    const x = Number(slider.value);
    const y = slope * x + intercept;
    $("xValue").textContent = String(x).replace("-", "−");
    guess.setAttribute("cx", px(x));
    guess.setAttribute("cy", py(y));
    guess.setAttribute("visibility", trained ? "visible" : "hidden");
    predictionText.textContent = trained
      ? `For x = ${x}, the network predicts ${y.toFixed(2)}. The true answer is ${2 * x - 1}.`.replaceAll("-", "−")
      : "";
  }

  async function train() {
    trainButton.disabled = true;
    trained = false;
    status.textContent = "Training…";

    const model = tf.sequential({ layers: [tf.layers.dense({ units: 1, inputShape: [1] })] });
    model.compile({ loss: "meanSquaredError", optimizer: tf.train.sgd(0.01) });
    const xs = tf.tensor2d(DATA_X, [6, 1]);
    const ys = tf.tensor2d(DATA_Y, [6, 1]);

    const readWeights = () => {
      [slope, intercept] = model.getWeights().map((w) => w.dataSync()[0]);
      draw();
    };
    const animate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (animate) readWeights();

    let loss = 0;
    try {
      await model.fit(xs, ys, {
        epochs: EPOCHS,
        yieldEvery: "never",
        callbacks: {
          onEpochEnd: async (epoch, logs) => {
            loss = logs.loss;
            // The first steps change the line most, so show each of those
            if (animate && (epoch < 40 || epoch % 5 === 0)) {
              readWeights();
              await tf.nextFrame();
            }
          },
        },
      });
      trained = true;
      readWeights();
      status.textContent = `After ${EPOCHS} steps it learned y = ${slope.toFixed(3)}x ${signed(intercept)}. Its error (mean squared) is ${loss.toFixed(4)}.`;
    } catch (error) {
      console.error(error);
      status.textContent = "Training stopped because of an error. Select “Train again” to retry.";
    } finally {
      tf.dispose([xs, ys]);
      model.dispose();
      trainButton.disabled = false;
    }
  }

  slider.addEventListener("input", onSlide);
  function onSlide() {
    $("xValue").textContent = slider.value.replace("-", "−");
    if (trained) draw();
  }

  if (!window.tf) {
    status.textContent = "TensorFlow.js didn’t load, so the demo can’t run. Check your connection and reload the page.";
    return;
  }
  trainButton.addEventListener("click", train);
  train();
})();
