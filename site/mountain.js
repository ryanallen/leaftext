// One outline per night. The curved edge flattens at quarter, then bends back into a crescent.
export function lunarCycle(day) {
  const age = day % 28;
  const edge = Math.cos((Math.PI * age) / 14);
  const lit = new Path2D();
  if (age !== 14) {
    const pole = Math.PI / 2;
    lit.arc(0, 0, 1, -pole, pole, true);
    if (age === 7 || age === 21) lit.lineTo(0, -1);
    else lit.ellipse(0, 0, Math.abs(edge), 1, 0, pole, -pole, edge > 0);
    lit.closePath();
  }
  return {
    light: (1 + edge) / 2,
    draw(ctx, moon, u, sunColor) {
      ctx.beginPath();
      ctx.arc(0, 0, 1, 0, 2 * Math.PI);
      ctx.fillStyle = moon ? '#06112355' : sunColor;
      ctx.fill();
      if (moon) {
        if (age > 14) ctx.scale(-1, 1);
        ctx.fillStyle = '#fff4cf';
        ctx.fill(lit);
      }
      // An annular solar eclipse at new moon and a lunar eclipse at full, every other month.
      if (day !== (moon ? 28 : 14)) return;
      const x = (u - 0.125) * 55;
      if (Math.abs(x) > 2.4) return;
      ctx.clip();
      ctx.beginPath();
      ctx.arc(x, moon ? 0.45 : 0, moon ? 1.3 : 0.91, 0, 2 * Math.PI);
      ctx.fillStyle = moon ? '#26324c' : '#222e42';
      ctx.fill();
    },
  };
}

// One day takes 88 seconds. Cache the ridge silhouettes and deform each pine from its trunk.
export function installMountain(root, held, signal) {
  const canvas = root.querySelector('.art');
  const { sin, cos, PI, pow, abs, min, max } = Math,
    TAU = 2 * PI;
  let seed = 84;
  const r = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const sat = (x) => min(1, max(0, x));
  function smooth(x) {
    x = sat(x);
    return x * x * (3 - 2 * x);
  }
  function surface(w, h) {
    let el = document.createElement('canvas');
    el.width = w;
    el.height = h;
    return el;
  }
  const title = root.querySelector('.title h1');
  const beams = surface(1, 1);
  beams.className = 'rays';
  beams.setAttribute('aria-hidden', 'true');
  title.before(beams);
  const rays = beams.getContext('2d');
  const letters = surface(1, 1).getContext('2d');
  const scratch = surface(1, 1).getContext('2d');
  let lightX, lightY, scale, sunlight, moonlight;
  // Measure on resize so the rays follow the italic word and both lines on phones.
  function traceTitle() {
    const box = title.getBoundingClientRect();
    const art = canvas.getBoundingClientRect();
    const parent = title.parentElement.getBoundingClientRect();
    const size = parseFloat(getComputedStyle(title).fontSize);
    const w = min(parent.width, size * 11);
    const h = box.height + size * 2.6;
    if (!w || !h) return;
    scale = min(0.5, 384 / w, 128 / h);
    const x = box.left + (box.width - w) / 2;
    const y = box.top - size * 1.3;
    lightX = art.left - x;
    lightY = art.top - y;
    beams.style.left = x - parent.left + 'px';
    beams.style.top = y - parent.top + 'px';
    beams.style.width = w + 'px';
    beams.style.height = h + 'px';
    for (const layer of [letters.canvas, scratch.canvas, beams]) {
      layer.width = Math.ceil(w * scale);
      layer.height = Math.ceil(h * scale);
    }
    // Fade before the cropped sides on wide screens and before the navigation on phones.
    function tint(color) {
      const wide = w < parent.width;
      const gradient = rays.createLinearGradient(0, 0, wide ? beams.width : 0, wide ? 0 : beams.height);
      gradient.addColorStop(0, color + '00');
      gradient.addColorStop(wide ? 0.17 : 0.29, color);
      gradient.addColorStop(0.83, color);
      gradient.addColorStop(1, color + '00');
      return gradient;
    }
    sunlight = tint('#ffae44');
    moonlight = tint('#a7d7ff');
    const text = document.createTreeWalker(title, NodeFilter.SHOW_TEXT);
    const range = document.createRange();
    letters.scale(scale, scale);
    for (let node; (node = text.nextNode());) {
      const style = getComputedStyle(node.parentElement);
      letters.font = style.fontStyle + ' ' + style.fontSize + ' ' + style.fontFamily;
      letters.letterSpacing = style.letterSpacing;
      for (const word of node.data.matchAll(/\S+/g)) {
        range.setStart(node, word.index);
        range.setEnd(node, word.index + word[0].length);
        const bounds = range.getBoundingClientRect();
        letters.fillText(word[0], bounds.left - x, bounds.top - y + bounds.height * 0.8);
      }
    }
  }
  // Each pass doubles the light samples along the line from the disk through the type.
  function castLight(x, y, moon, strength) {
    const w = beams.width, h = beams.height;
    if (!scale || strength <= 0) {
      rays.clearRect(0, 0, w, h);
      return;
    }
    const cx = (lightX + x) * scale, cy = (lightY + y) * scale;
    let source = letters.canvas, zoom = 1.009, fade = 0.958;
    for (let i = 0; i < 6; i++) {
      const out = i % 2 ? rays : scratch;
      out.globalCompositeOperation = 'copy';
      out.globalAlpha = 1 / (1 + fade);
      out.drawImage(source, 0, 0);
      out.globalCompositeOperation = 'lighter';
      out.globalAlpha = fade / (1 + fade);
      out.drawImage(source, cx * (1 - zoom), cy * (1 - zoom), w * zoom, h * zoom);
      source = out.canvas;
      zoom *= zoom;
      fade *= fade;
    }
    rays.globalCompositeOperation = 'source-in';
    rays.globalAlpha = strength * (moon ? 0.58 : 0.74);
    rays.fillStyle = moon ? moonlight : sunlight;
    rays.fillRect(0, 0, w, h);
  }
  const ctx = canvas.getContext('2d', { alpha: false });
  const rgb = (s) => s.match(/../g).map((v) => parseInt(v, 16));
  function blend(a, b, x) {
    let A = rgb(a),
      B = rgb(b);
    return A.map((v, j) => Math.round(v + (B[j] - v) * x))
      .map((v) => v.toString(16).padStart(2, '0'))
      .join('');
  }
  function mix(a, b, x) {
    return '#' + blend(a, b, x);
  }
  function glow(x, y, R, color, strength) {
    const f = ctx.createRadialGradient(x, y, 0, x, y, R);
    f.addColorStop(0, color);
    f.addColorStop(1, color + '00');
    ctx.globalAlpha = sat(strength);
    ctx.fillStyle = f;
    ctx.fillRect(x - R, y - R, R * 2, R * 2);
    ctx.globalAlpha = 1;
  }
  function point(x, y, size, color) {
    ctx.beginPath();
    ctx.arc(x, y, size, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
  }
  function pine(g, x, y, h) {
    g.save();
    g.translate(x, y);
    g.rotate((r() - 0.5) * 0.09);
    g.beginPath();
    g.moveTo(0, -h);
    g.lineTo(-h * 0.014, 1);
    g.lineTo(h * 0.014, 1);
    g.closePath();
    const a = 0.14 + r() * 0.065;
    for (let i = 0; i < h * 0.65 + 16; i++) {
      const t = r(),
        Y = -h * t,
        w = (1 - t) * h * a * (0.37 + 0.63 * r()) * (r() > 0.5 ? -1 : 1);
      g.moveTo(0, Y - h * 0.018);
      g.lineTo(w, Y + abs(w) * 0.45);
      for (let j = 5; j >= 0; j--) {
        let u = j * 0.2;
        g.lineTo(w * (u + 0.14), Y + abs(w) * (0.48 * u - r() * 0.32));
        g.lineTo(w * (u - 0.02), Y + abs(w) * 0.41 * u);
      }
      g.lineTo(0, Y + h * 0.01);
    }
    g.fill();
    g.restore();
  }
  const hills = [
    [535, 162, 7],
    [548, 136, 15],
    [591, 157, 30],
    [638, 181, 37],
    [660, 175, 48],
    [727, 207, 59],
    [776, 180, 80],
    [860, 207, 99],
    [961, 220, 123],
  ];
  const colors = [
    'eef1e4 fbf7eb fbf7eb fbeaca f6c692 efbf91 daa078 ac8e69 858665 697a59 455f47 2f503e 193b30 0e2a24 102e25',
    'd99c93 f3c4a8 ffd49c ff9168 e36147 df7256 c46657 9d4e53 734055 553a50 393249 23263a 191c30 11172a 0f1221',
    '10182f 172540 253c5c 405b81 946f83 465777 394966 32415e 253451 21304a 182941 102036 0b192b 071324 060f1e',
  ].map((s) => s.split(' '));
  const ridge = surface(1440, 1000),
    rg = ridge.getContext('2d'),
    profiles = [];
  for (let i = 0; i < hills.length; i++) {
    const [Y, A, H] = hills[i],
      pts = [];
    let z = 0;
    for (let x = -3; x <= 1443; x++) {
      z = 0.95 * z + (r() - 0.5) * 5;
      let y = Y - (A * abs(x - 720)) / 720 + sin(x * 0.009 + i * 1.1 + 0.6) * 28 + cos(x * 0.025 + i) * 13 + sin(x * 0.046 + i) * 5 + z;
      if (i === 0) y += 27;
      pts.push(y);
    }
    const shape = new Path2D();
    shape.moveTo(-3, 1000);
    for (let x = -3; x <= 1443; x++) {
      const y = pts[x + 3];
      shape.lineTo(x, y);
      if (i > 1 && r() < 0.54) {
        let h = H * (0.2 + r() * 0.65) * 0.6;
        shape.lineTo(x + 0.5, y - h);
        shape.lineTo(x + 1.1, y - h * 0.28);
        shape.lineTo(x + 1.3, y - h * 0.72);
        shape.lineTo(x + 2, y);
      }
    }
    shape.lineTo(1443, 1000);
    shape.closePath();
    profiles.push(shape);
  }
  let ridgeColor = '';
  function landscape(C) {
    if (ridgeColor === C[5]) return;
    ridgeColor = C[5];
    rg.clearRect(0, 0, 1440, 1000);
    profiles.forEach((path, i) => {
      rg.fillStyle = C[i + 5];
      rg.fill(path);
    });
  }
  const trees = [
    [18, 935, 493],
    [86, 867, 241],
    [139, 905, 316],
    [184, 906, 199],
    [228, 940, 228],
    [1265, 915, 315],
    [1320, 946, 296],
    [1400, 960, 476],
    [1440, 949, 348],
    [1190, 914, 185],
    [106, 940, 164],
    [63, 1012, 303],
    [1360, 1010, 313],
  ].map(([x, y, h]) => {
    const pic = surface(260, 565),
      g = pic.getContext('2d');
    g.fillStyle = '#fff';
    pine(g, 130, 556, 536);
    return { x, y, h, pic, phase: r() * TAU };
  });
  // The moving pines only occupy the two lower corners. Pack those strips side by side.
  const forest = surface(640, 620),
    fg = forest.getContext('2d');
  function wind(t, col) {
    fg.clearRect(0, 0, 640, 620);
    for (let { x, y, h, pic, phase } of trees) {
      let wave = t * TAU,
        gust = sin(3 * wave - x * 0.005) * 0.45 + sin(5 * wave - x * 0.008 + phase * 0.23) * 0.27 + sin(9 * wave + phase) * 0.12;
      let last = 0;
      for (let i = 0; i < 14; i++) {
        const u = (i + 1) / 14,
          bend = (0.025 + 0.074 * gust + 0.008 * sin(wave * 9 + phase + u)) * u * u * h;
        const height = h / 14;
        fg.save();
        fg.translate((x < 720 ? x : x - 800) + last, y - 380 - i * height);
        fg.transform(1, 0, (last - bend) / height, 1, 0, 0);
        fg.drawImage(pic, 0, 556 - (i + 1) * 38, 260, 39, -h * 0.244, -height, h * 0.488, (height * 39) / 38);
        fg.restore();
        last = bend;
      }
    }
    fg.globalCompositeOperation = 'source-in';
    fg.fillStyle = col;
    fg.fillRect(0, 0, 640, 620);
    fg.globalCompositeOperation = 'source-over';
    ctx.drawImage(forest, 0, 0, 320, 620, 0, 380, 320, 620);
    ctx.drawImage(forest, 320, 0, 320, 620, 1120, 380, 320, 620);
  }
  const stars = Array.from({ length: 430 }, () => [r() * 1440, r() * 560, 0.35 + 1.35 * r() ** 4, r() * TAU]);
  const sparks = Array.from({ length: 54 }, () => [r() < 0.5 ? r() * 235 : 1440 - r() * 235, 530 + r() * 425, r() * TAU, r()]);
  const clouds = Array.from({ length: 75 }, () => [r() * 1960, r() * 300 + 174, 32 + r() * 160, r() * 2.4 + 0.5, r()]);
  const grain = surface(220, 220),
    gg = grain.getContext('2d'),
    dust = gg.createImageData(220, 220);
  for (let i = 0; i < dust.data.length; i += 4) {
    dust.data.fill(r() > 0.5 ? 255 : 0, i, i + 3);
    dust.data[i + 3] = r() * 18;
  }
  gg.putImageData(dust, 0, 0);
  const fleck = ctx.createPattern(grain, 'repeat');
  let flight = held?.flight ?? null;
  let flightHeight = 460, spacing = 7;
  function birds(dark) {
    // Sync in darkness only. Dragging the sun changes the sky clock while the flock is paused.
    if (dark === 1) {
      flight = null;
      return;
    }
    flight ??= (progress + 0.14) % 1;
    const u = flight;
    const x = u * 3300 - 90;
    if (x > 1440 + 3 * 51 + 15) return;
    for (let i = 0; i < 7; i++) {
      let k = i % 2 ? 1 : -1,
        dx = (i + 1) >> 1,
        y = flightHeight + spacing * (sin(16 * u + i * 0.23) * 0.65 + dx * k);
      let z = sin(u * TAU * 82 - i * 2.7),
        a = 11 + 4 * cos(i * 5),
        lift = a * (0.32 + 0.43 * z);
      ctx.save();
      ctx.translate(x - dx * 51, y);
      ctx.rotate(-0.18 + 0.065 * sin(u * TAU * 4 + i));
      ctx.globalAlpha = (1 - dark) * (0.86 - 0.09 * dx);
      ctx.fillStyle = '#162921';
      ctx.beginPath();
      ctx.moveTo(-a, -lift);
      ctx.quadraticCurveTo(-a * 0.5, -lift - 3, 0, 0);
      ctx.quadraticCurveTo(a * 0.48, -lift - 3, a, -lift);
      ctx.quadraticCurveTo(a * 0.6, -lift * 0.75, 0, 3);
      ctx.quadraticCurveTo(-a * 0.54, -lift * 0.75, -a, -lift);
      ctx.fill();
      ctx.restore();
    }
  }
  let lastTheme = '',
    prevMode = false;
  function render(t) {
    t = ((t % 1) + 1) % 1;
    progress = t;
    const a = TAU * t,
      alt = sin(a),
      dusk = 1 - smooth(abs(alt) / 0.39),
      night = smooth((0.025 - alt) / 0.41);
    const C = colors[0].map((v, i) => mix(blend(v, colors[1][i], Math.round(dusk * 42) / 42), colors[2][i], Math.round(night * 44) / 44));
    const small = innerWidth <= 820;
    const rect = canvas.getBoundingClientRect(),
      ratio = rect.width / rect.height;
    if (!rect.width || !rect.height) return;
    const width = min(1860, Math.ceil(rect.width * min(devicePixelRatio, 1.45))),
      height = min(1292, Math.ceil(width / ratio));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }
    ctx.setTransform(width / 1440, 0, 0, height / 1000, 0, 0);
    let sky = ctx.createLinearGradient(0, 0, 0, 760);
    for (let i = 0; i < 5; i++) sky.addColorStop(i / 4, C[i]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 1440, 1000);
    if (night > 0) {
      for (let [x, y, size, p] of stars) {
        ctx.globalAlpha = night * (0.53 + 0.36 * sin(a * 4 + p)) * (abs(x - 720) < 400 ? 0.55 : 1);
        point(x, y, size, '#fff3de');
      }
      ctx.globalAlpha = 1;
      for (let j = 0; j < 2; j++) {
        let v = (t - 0.64 - j * 0.142) / 0.047;
        if (v > 0 && v < 1) {
          let x = 275 + j * 952 - v * 223,
            y = 105 + j * 4 + v * 130;
          ctx.globalAlpha = sin(PI * v) * night;
          let streak = ctx.createLinearGradient(x, y, x + 92, y - 54);
          streak.addColorStop(0, '#fffbdb');
          streak.addColorStop(1, '#ffffff00');
          ctx.strokeStyle = streak;
          ctx.lineWidth = 1.8;
          ctx.beginPath();
          ctx.moveTo(x, y);
          ctx.lineTo(x + 92, y - 54);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
    for (let moon of [false, true]) {
      let u = (t + (moon ? 0.5 : 0)) % 1;
      if (u >= 0.5) continue;

      let x = 720 - (small ? 399 : 604) * cos(TAU * u);
      const altitude = sin(u * TAU);
      const descent = pow(1 - altitude, small ? 2.3 : 3.4);
      const radius = small ? (moon ? 53 : 70) : (moon ? 30 : 36) + smooth(descent * 2) * (moon ? 15 : 26);
      // The upright disk has a different vertical radius in canvas coordinates on a wide screen.
      const belowRidge = (small ? 455 : 515) + radius * ratio / 1.44;
      const peak = small ? 184 : 123;
      let y = peak + (belowRidge - peak) * descent;

      if (manual) ({ x, y } = manual);
      if (returning) {
        const elapsed = (performance.now() - returning.time) / 950;
        const factor = smooth(elapsed);
        x = returning.x + (x - returning.x) * factor;
        y = returning.y + (y - returning.y) * factor;
        if (elapsed >= 1) returning = null;
      }
      positionHandle(x, y, radius, rect);
      const visibleLight = smooth((belowRidge - y) / 160);
      castLight((x * rect.width) / 1440, (y * rect.height) / 1000, moon, visibleLight * (moon ? cycle.light : 1));
      if (y < belowRidge) {
        const brightness = (moon ? 0.03 + cycle.light * 0.29 : 0.25 + dusk * 0.43) * visibleLight;
        glow(x, y, moon ? 180 : 285, moon ? '#abcfff' : '#ffaf4f', brightness);
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(radius, (radius * ratio) / 1.44);
        cycle.draw(ctx, moon, u, moon ? null : mix('ef704a', 'ffdd72', dusk));
        ctx.restore();
      }
    }
    const cloudColor = mix('fffae6', '7e99c8', night);
    for (let [x, y, w, h, o] of clouds) {
      const X = ((x + t * 1960) % 1960) - 260;
      ctx.globalAlpha = o * (0.38 - night * 0.26);
      ctx.beginPath();
      ctx.ellipse(X, y, w, h, 0, 0, TAU);
      ctx.fillStyle = cloudColor;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.save();
    if (small) ctx.transform(1, 0, 0, 0.78, 0, 8);
    landscape(C);
    ctx.drawImage(ridge, 0, 0);
    wind(t, C[14]);
    ctx.restore();
    birds(night);
    if (small) {
      ctx.fillStyle = C[14];
      ctx.fillRect(0, 787, 1440, 213);
    }
    if (night > 0)
      for (let [x, y, p, v] of sparks) {
        let f = pow(0.5 + 0.5 * sin(a * 5 + p), 3) * night,
          X = x + 18 * cos(a * 3 + p),
          Y = y + 22 * sin(a * 2 + p);
        glow(X, Y, 16, '#ffc546', 0.36 * f);
        ctx.globalAlpha = f;
        point(X, Y, 1.2 + v * 1.6, '#ffe996');
        ctx.globalAlpha = 1;
      }
    ctx.fillStyle = fleck;
    ctx.globalAlpha = 0.83 - 0.45 * night;
    ctx.fillRect(0, 0, 1440, 1000);
    ctx.globalAlpha = 1;
    // Start the page fade just before the middle of each crossing so it peaks with the twilight wash.
    const mode = night > (cos(a) < 0 ? 0.29 : 0.71);
    if (C[0] !== lastTheme || mode !== prevMode) {
      root.style.setProperty('--twilight', String(0.7 * pow(4 * night * (1 - night), 3)));
      const style = root.style;
      style.setProperty('--sky', C[0]);
      style.setProperty('--forest', C[14]);
      if (lastTheme && mode !== prevMode) root.classList.add('cycle-started');
      root.classList.toggle('night', mode);
      prevMode = mode;
      lastTheme = C[0];
    }
  }
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const preferred = matchMedia('(prefers-color-scheme: dark)');
  const scene = root.querySelector('.sky'),
    handle = root.querySelector('.sun');
  const start = () => (preferred.matches ? 0.898 : 0.458);
  let progress = held?.progress ?? start(),
    paused = held?.paused ?? reduced.matches;
  let lunarDay = held?.lunarDay ?? 0,
    cycle = lunarCycle(lunarDay);
  let manual = held?.manual ?? null,
    pointer = null,
    position,
    returning = null;
  let last = 0,
    frame = 0,
    visible = true,
    covered = false;

  function label() {
    const name = progress < 0.5 ? 'sun' : 'moon';
    handle.setAttribute('aria-label', (paused ? 'Resume the ' : 'Pause the ') + name);
    handle.title = (paused ? 'Click to resume' : 'Click to pause') + ' · Drag to move · Arrow keys to adjust';
  }
  function positionHandle(x, y, radius, rect) {
    const offset = scene.getBoundingClientRect();
    const size = max(44, (2 * radius * rect.width) / 1440);
    position = { x, y };
    const style = handle.style;
    style.left = rect.left - offset.left + (x * rect.width) / 1440 + 'px';
    style.top = rect.top - offset.top + (y * rect.height) / 1000 + 'px';
    style.width = size + 'px';
    style.height = size + 'px';
    if (!handle.title || !handle.title.includes('Drag') || handle.getAttribute('aria-label').endsWith('moon') !== progress >= 0.5) label();
  }
  function animate(now) {
    frame = 0;
    if (!visible || covered || document.hidden || paused || !root.isConnected) return;
    if (now - last >= 40) {
      if (last) {
        if (flight !== null) flight += min(66, now - last) / 88000;
        progress += min(100, now - last) / 88000;
        if (progress >= 1) {
          progress -= 1;
          lunarDay = (lunarDay + 1) % 56;
          cycle = lunarCycle(lunarDay);
        }
      }
      last = now;
      render(progress);
    }
    frame = requestAnimationFrame(animate);
  }
  function play() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    last = 0;
    if (visible && !covered && !document.hidden && !paused) frame = requestAnimationFrame(animate);
  }
  function toggle() {
    paused = !paused;
    if (!paused && manual) {
      returning = { ...manual, time: performance.now() };
      manual = null;
    } else if (paused && returning) {
      manual = position;
      returning = null;
    }
    label();
    play();
  }
  function move(x, y) {
    const rect = canvas.getBoundingClientRect(),
      small = innerWidth <= 820;
    const margin = (32 * 1440) / rect.width;
    const left = ((scene.getBoundingClientRect().left - rect.left) * 1440) / rect.width + margin;
    // Keep the disc clear of the navigation and within reach above the treeline.
    x = max(left, min(1440 - left, x));
    y = max(small ? 155 : 90, min(small ? 315 : 371, y));
    const half = progress < 0.5 ? 0 : 0.5;
    progress = half + Math.acos(max(-1, min(1, (720 - x) / (small ? 399 : 604)))) / TAU;
    // Leave enough time to return from a drag before the disk changes sides.
    progress = min(half + 0.487, progress);
    manual = { x, y };
    returning = null;
    paused = true;
    label();
    play();
    render(progress);
  }
  handle.hidden = false;
  const on = (target, name, fn) => target.addEventListener(name, fn, { signal });
  on(handle, 'pointerdown', (e) => {
    if (e.button !== 0 || pointer) return;
    handle.setPointerCapture(e.pointerId);
    pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, origin: position, drag: false, paused };
    paused = true;
    play();
  });
  on(handle, 'pointermove', (e) => {
    if (!pointer || pointer.id !== e.pointerId) return;
    const dx = e.clientX - pointer.x,
      dy = e.clientY - pointer.y;
    if (!pointer.drag && Math.hypot(dx, dy) < 4) return;
    pointer.drag = true;
    const rect = canvas.getBoundingClientRect();
    move(pointer.origin.x + (dx * 1440) / rect.width, pointer.origin.y + (dy * 1000) / rect.height);
  });
  function release(e) {
    if (!pointer || pointer.id !== e.pointerId) return;
    if (!pointer.drag) {
      paused = pointer.paused;
      if (e.type === 'pointerup') toggle();
      else play();
    }
    pointer = null;
  }
  on(handle, 'lostpointercapture', release);
  on(handle, 'pointercancel', release);
  on(handle, 'pointerup', release);
  on(handle, 'click', (e) => {
    if (e.detail === 0) toggle();
  });
  on(handle, 'keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      e.stopPropagation();
      if (!e.repeat) toggle();
      return;
    }
    const step = e.shiftKey ? 60 : 15;
    const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (delta) {
      e.preventDefault();
      e.stopPropagation();
      move(position.x + delta[0], position.y + delta[1]);
    }
  });
  const resize = () => {
    // Keep the entire V in the open band between the downloads and the story picker.
    const art = canvas.getBoundingClientRect();
    if (art.height) {
      const top = root.querySelector('.actions').getBoundingClientRect().bottom;
      const bottom = root.querySelector('.stage').getBoundingClientRect().top;
      flightHeight = (((top + bottom) / 2 - art.top) * 1000) / art.height;
      spacing = min(22, ((bottom - top) * 80) / art.height);
    }
    traceTitle();
    if (manual) move(manual.x, manual.y);
    else render(progress);
  };
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    play();
  });
  observer.observe(scene);
  const resizer = new ResizeObserver(resize);
  resizer.observe(scene);
  resizer.observe(title);
  on(document, 'visibilitychange', play);
  on(reduced, 'change', () => {
    paused = reduced.matches;
    label();
    play();
  });
  on(preferred, 'change', () => {
    if (reduced.matches && !manual) {
      progress = start();
      render(progress);
    }
  });
  render(progress);
  play();
  return {
    state: () => ({ paused, progress, manual, lunarDay, flight }),
    cover(value) {
      covered = value;
      play();
    },
    stop() {
      observer.disconnect();
      resizer.disconnect();
      cancelAnimationFrame(frame);
      beams.remove();
    },
  };
}
