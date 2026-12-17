// Schematic illustrations. Each source below documents the depicted mechanism.
(() => {
  const ink = "#573f61";
  const lilac = "#c5a6d7";
  const cream = "#fae8c8";
  const peach = "#f1b398";
  const teal = "#a7cdbd";
  const gold = "#ecc775";

  function path(c, shape, fill, line = ink, width = 2) {
    const p = new Path2D(shape);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (line) { c.strokeStyle = line; c.lineWidth = width; c.stroke(p); }
  }

  function oval(c, x, y, rx, ry, fill, line = null) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, 2 * Math.PI);
    c.fillStyle = fill;
    c.fill();
    if (line) { c.strokeStyle = line; c.lineWidth = 1.8; c.stroke(); }
  }

  function face(c, x, y) {
    oval(c, x - 6, y, 1.7, 2.3, ink);
    oval(c, x + 6, y, 1.7, 2.3, ink);
    path(c, `M ${x-2.5} ${y+4} q 2.5 3.5 5 0`, null, ink, 1.4);
  }

  function placed(c, x, y, angle, paint) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    paint();
    c.restore();
  }

  // About: the mobile LID covers the nucleotide pocket of adenylate kinase.
  // https://www.rcsb.org/structure/4AKE and https://www.rcsb.org/structure/1AKE
  function kinase(c, t) {
    path(c, "M54 86 Q48 68 62 65 Q77 60 87 76 Q97 90 115 91 Q137 96 150 73 Q158 61 175 68 Q199 78 189 100 Q195 116 176 122 Q163 140 142 129 Q116 139 98 125 Q74 133 63 112 Q47 107 54 86Z", lilac);
    path(c, "M65 91 Q71 80 80 89 M155 111 Q173 117 179 98", null, "#956fa8", 2.4);
    face(c, 89, 102);
    placed(c, 121 + 23*(1-t), 75 - 21*(1-t), -.28, () => {
      path(c, "M-19 -2 l6 -7 9 3 2 8 -7 5 -10 -4Z", cream);
      path(c, "M-2 0 l7 0 5 4 6 -4", null);
      for (const x of [8,15,22]) oval(c, x, 2, 3.8, 3.8, gold, ink);
    });
    placed(c, 73, 75, -.76 + .67*t, () => {
      path(c, "M-5 -1 Q-6 -13 8 -17 Q22 -32 37 -24 Q53 -31 66 -19 Q84 -18 86 -8 Q85 4 73 4 Q62 -3 53 -1 Q38 4 28 -2 Q14 5 3 8 Q-4 9 -5 -1Z", peach);
      path(c, "M12 -11 Q20 -20 28 -17 M61 -15 Q69 -16 73 -11", null, "#bb7974");
    });
  }

  // A presenter demonstrates Dronpa. Violet light switches it on; blue light
  // excites green fluorescence and can eventually switch it off again.
  // https://pubmed.ncbi.nlm.nih.gov/15972810/
  function lightSwitchTalk(c, t, phase) {
    function envelope(start, end, ramp) {
      return Math.max(0, Math.min(1, (phase - start) / ramp, (end - phase) / ramp));
    }
    const violet = envelope(.18, .43, .09);
    const blue = envelope(.44, .92, .12);
    const glow = blue * envelope(.48, .90, .12);
    const gesture = Math.sin(2 * Math.PI * phase);

    // Slide, presenter, and a handheld demonstration light.
    path(c, "M14 26 Q14 23 18 23 H81 Q85 23 85 27 V64 H14Z", "#f0e8f5");
    path(c, "M23 52 H32 Q37 52 40 43 T49 42 Q54 52 58 39 T68 39 H76", null, "#9e78b1", 2.4);
    // Keep the presenter's bun and jacket legible at the smallest mobile size.
    oval(c, 41, 61, 7.5, 7.5, "#624459", ink);
    path(c, "M42 67 Q40 54 53 55 Q66 53 66 67 Q61 78 64 84 Q51 90 40 81Z", "#624459");
    path(c, "M38 102 Q39 79 50 78 Q65 75 70 96 L70 110 H37Z", lilac);
    oval(c, 53, 71, 11, 12, peach, ink);
    path(c, "M42 70 Q39 57 51 56 Q62 54 65 63 Q57 61 53 66 Q49 70 45 70 L44 76Z", "#624459");
    path(c, "M46 82 l5 7 6 -8", null, "#f3deeb", 2);
    oval(c, 59, 70, 1.3, 1.5, ink);
    path(c, "M58 76 q3 2 5 -1", null, ink, 1.4);
    path(c, "M27 96 H70 L66 122 H32Z", cream);
    path(c, "M25 96 H71", null, ink, 4);
    const handY = 81 - 4 * gesture;
    path(c, `M66 88 Q75 92 83 ${handY}`, null, ink, 4);
    oval(c, 83, handY, 3.7, 3.7, peach, ink);
    path(c, `M85 ${handY} l10 1`, null, ink, 4);

    if (violet || blue) {
      c.save();
      c.globalAlpha = .78 * (violet || blue);
      path(c, `M97 ${handY+1} Q126 ${handY-3} 165 92`, null, violet ? "#a269d8" : "#4495dc", 2.7);
      c.restore();
    }

    // The chromophore sits inside the barrel; the whole protein keeps its fold.
    placed(c, 179, 92, -.16 - .08*t, () => {
      const halo = c.createRadialGradient(0, 0, 13, 0, 0, 53);
      halo.addColorStop(0, `rgba(133,229,116,${.8*glow})`);
      halo.addColorStop(1, "rgba(133,229,116,0)");
      oval(c, 0, 0, 53, 53, halo);
      path(c, "M-23 -20 Q-1 -34 23 -20 L21 20 Q0 36 -22 21Z", teal);
      oval(c, 0, -20, 23, 6.7, "#dcebd4", ink);
      path(c, "M-17 -13 Q-19 -1 -16 14 M15 -13 Q19 0 16 16", null, "#789a8a", 1.8);
      face(c, -6, -6);
      placed(c, 2, 12, .15 - .5*envelope(.29,.94,.13), () => {
        path(c, "M-9 0 l4 -5 6 1 1 6 -6 3Z M2 1 l4 -2 4 1", glow > .1 ? "#9dea7d" : cream, ink, 1.4);
      });
      c.save();
      c.globalAlpha = glow;
      path(c, "M26 -23 l7 -6 M31 -7 l9 -2 M29 12 l7 3", null, "#599e69", 2);
      path(c, "M23 -42 Q24 -35 31 -34 Q24 -33 23 -26 Q22 -33 15 -34 Q22 -35 23 -42Z", "#b6ed92", "#639969", 1.4);
      c.restore();
    });
  }

  // RNA polymerase separates the DNA locally. The nascent RNA stays paired at
  // its growing end and peels away upstream. https://www.rcsb.org/structure/2O5I
  function polymerase(c, _t, phase) {
    // The growing tip of the lettering follows the enzyme's exit channel.
    const progress = Math.min(phase / .84, 1);
    const message = "How do proteins move?";
    c.font = "italic 16px Georgia, serif";
    const textWidth = Math.min(c.measureText(message).width, 153);
    const written = 9 + (textWidth - 9) * progress;
    const exit = 11 + written;
    const x = exit + 25;
    c.save();
    c.globalAlpha = Math.min(1, (1 - phase) / .055, .7 + phase * 8);
    placed(c, x, 85, 0, () => {
      path(c, "M-35 -7 Q-40 -23 -27 -28 Q-23 -43 -8 -36 Q4 -47 17 -34 Q37 -37 37 -16 Q48 -6 36 8 Q38 28 21 31 Q11 46 -6 36 Q-24 42 -32 27 Q-46 19 -35 -7Z", lilac);
      path(c, "M-26 -19 q7 -10 15 -6 M17 20 q9 1 13 -9", null, "#a581b2", 2);
      face(c, 13, -19);
    });

    function strandY(position, side) {
      const distance = Math.abs(position - x);
      const bubble = Math.max(0, 1 - (distance / 29) ** 2) ** 2;
      const helix = Math.sin(position * .115) * 5.4;
      return 87 + side * (helix * (1 - bubble) + 12 * bubble);
    }
    for (let i = 10; i < 231; i += 6) {
      if (Math.abs(i - x) > 23) {
        path(c, `M${i} ${strandY(i, -1)} L${i} ${strandY(i, 1)}`, null, "#b7a8bb", 1.4);
      }
    }
    for (const side of [-1, 1]) {
      const strand = new Path2D();
      strand.moveTo(9, strandY(9, side));
      for (let i = 10; i <= 231; i++) strand.lineTo(i, strandY(i, side));
      c.strokeStyle = side === 1 ? "#578e83" : "#83609a";
      c.lineWidth = 3.2;
      c.stroke(strand);
    }

    const hybridEnd = x + 5;
    const rna = `M11 48 H${exit} Q${exit+3} 49 ${exit+6} 60
      Q${x-16} 75 ${x-10} 89 Q${x-6} 94 ${hybridEnd} 94`;
    for (const dx of [-6, -1, 4]) {
      path(c, `M${x+dx} 95 L${x+dx} ${strandY(x+dx, 1)-1}`, null, "#937d7c", 1.1);
    }
    path(c, rna, null, ink, 4.8);
    path(c, rna, null, peach, 2.9);
    oval(c, hybridEnd, 94, 2.5, 2.5, gold, ink);

    c.beginPath();
    c.rect(8, 15, written + 3, 31);
    c.clip();
    c.fillStyle = ink;
    c.fillText(message, 11, 44, textWidth);
    c.restore();
  }

  // Organizers: coordinated motion of the two alpha-beta dimers in hemoglobin.
  // https://www.rcsb.org/structure/2DN2 and https://www.rcsb.org/structure/2DN1
  function hemoglobin(c, t) {
    function dimer(x,y,angle) {
      placed(c,x,y,angle,()=>{
        for (const [dx,dy,color] of [[-22,-4,peach],[22,4,lilac]]) {
          placed(c,dx,dy,0,()=>{
            path(c,"M-23 -8 Q-28 -23 -11 -25 Q2 -36 14 -24 Q31 -22 28 -7 Q38 9 22 20 Q8 29 -3 23 Q-21 31 -27 15 Q-35 3 -23 -8Z",color);
            placed(c,0,-10,-.22,()=>path(c,"M-6 -4 h12 v8 h-12Z","#b97777",ink,1.2));
            face(c,0,5);
          });
        }
      });
    }
    dimer(110,56,-.32);
    dimer(128-4*t,99,-.32+.26*t);
  }

  // The membrane c-ring turns the central shaft. The peripheral stalk holds
  // the catalytic head still; its three beta sites release ATP in turn.
  // https://pdb101.rcsb.org/motm/72
  function atpSynthase(c, _t, phase) {
    // Synthesis is counterclockwise looking from F1 toward the membrane.
    // Canvas y increases downward, so the projected angle decreases.
    // https://pmc.ncbi.nlm.nih.gov/articles/PMC3066536/
    const angle = -2 * Math.PI * phase;
    for (let x = 18; x < 221; x += 9) {
      if (x > 78 && x < 150) continue;
      path(c, `M${x-1} 100 l2 8 m0 3 l-2 8`, null, "#d2bebb", 1.5);
      for (const y of [99, 120]) oval(c, x, y, 4, 3.6, "#e8d5c9");
    }
    // Fixed stator and its peripheral stalk.
    path(c, "M86 109 Q74 105 79 87 L79 54 Q77 37 93 35", null, ink, 7);
    path(c, "M86 109 Q74 105 79 87 L79 54 Q77 37 93 35", null, peach, 4);
    path(c, "M82 95 Q71 99 76 110 Q71 125 83 125 L96 119 L96 98Z", peach);
    // Show rotation in projection: the front subunits travel across the ring.
    path(c, "M89 98 Q113 89 138 98 V118 Q114 132 89 118Z", teal);
    oval(c, 113.5, 98, 24.5, 6, "#d6e8d9", ink);
    for (let i = 0; i < 10; i++) {
      const a = angle + i * Math.PI / 5;
      if (Math.sin(a) < 0) continue;
      const x = 113.5 + 23 * Math.cos(a);
      const offset = 4 * Math.sin(a);
      path(c, `M${x} ${100+offset} v15`, null, "#638b81", 2.2);
    }
    path(c, "M108 98 V53 H119 V98 Q114 102 108 98Z", gold);
    if (Math.sin(angle) >= 0) {
      const stripe = 114 + 3.4 * Math.cos(angle);
      path(c, `M${stripe} 71 q-2 9 0 24`, null, "#ad7953", 2);
    }
    // The purple and peach lobes surround the rotating shaft.
    for (const [x,y,color] of [[98,38,lilac],[116,31,peach],[131,38,lilac],
                                [134,50,peach],[114,56,lilac],[95,52,peach]]) {
      oval(c, x, y, 14.5, 16, color, ink);
    }
    face(c, 114, 55);

    const protonPhase = (phase * 6) % 1;
    for (const [x,y] of [[78+7*protonPhase, 141-18*protonPhase],
                          [89-6*protonPhase, 93-13*protonPhase]]) {
      oval(c, x, y, 3.7, 3.7, "#f2cebc");
      path(c, `M${x-1.9} ${y} h3.8 M${x} ${y-1.9} v3.8`, null, "#9c594e", 1);
    }

    const beat = (phase * 3 + .42) % 3;
    const release = beat % 1;
    const [siteX, siteY, direction] = [[141,42,1],[90,42,-1],[122,61,1]][Math.floor(beat)];
    c.save();
    c.globalAlpha = Math.min(1, release/.08, (1-release)/.16);
    placed(c, siteX+direction*(8+43*release), siteY-22*Math.sin(release*Math.PI)-8*release, -.13, () => {
      oval(c, 1, 2, 12, 11, "#c49045", ink);
      oval(c, 0, 0, 12, 11, "#f6cd70", ink);
      oval(c, 0, 0, 9.3, 8.2, "#ffe19a");
      c.fillStyle = "#70471f";
      c.font = "bold 9px system-ui, sans-serif";
      c.textAlign = "center";
      c.fillText("ATP", 0, 3);
    });
    c.restore();
  }

  // A cutaway of the muscle nicotinic receptor. Two extracellular binding
  // sites operate the central gate. The punctuation is a visual metaphor.
  // https://pdb101.rcsb.org/motm/71
  function ionChannel(c, _t, phase) {
    function ease(value) {
      const p = Math.max(0, Math.min(1, value));
      return p * p * (3 - 2 * p);
    }
    function draw(binding, gate, flow, opacity) {
      c.clearRect(0, 0, 240, 172);
      for (let x = 18; x <= 223; x += 9) {
        if (x > 82 && x < 158) continue;
        path(c, `M${x-2} 78 l1 10 m3 3 l-1 10`, null, "#cebbb8", 1.7);
        oval(c, x, 77, 4, 3.7, "#e3d3ca");
        oval(c, x, 102, 4, 3.7, "#e3d3ca");
      }
      for (const side of [-1, 1]) {
        c.save();
        c.translate(120, 0);
        c.scale(side, 1);
        // The lining helices touch at the constriction in the resting state.
        path(c, "M13 38 Q15 24 27 26 Q36 20 43 29 Q52 32 52 40 L43 44 Q38 49 47 51 L52 52 Q56 64 44 72 L38 104 Q36 116 25 108 L19 73 Q7 65 13 54Z", side < 0 ? lilac : teal);
        path(c, `M19 65 Q${12+gate*7} 70 ${10+gate*6} 76
          L${1+gate*10} 92 Q${-2+gate*11} 99 ${4+gate*9} 105
          Q${11+gate*8} 111 ${14+gate*8} 102 L26 74 Q29 66 19 65Z`, peach);
        face(c, 27, 43);
        c.restore();
        const qx = 120 + side * (91 - 44*binding);
        const qy = 21 + 25*binding - 11*Math.sin(Math.PI*binding);
        placed(c, qx, qy, side*(1-binding)*.18, () => {
          path(c, "M-6 -4 Q-7 -11 0 -11 Q8 -11 7 -4 Q7 0 2 2 Q0 3 0 6", null, ink, 5.5);
          path(c, "M-6 -4 Q-7 -11 0 -11 Q8 -11 7 -4 Q7 0 2 2 Q0 3 0 6", null, gold, 3);
          oval(c, 0, 10, 2, 2, gold, ink);
        });
      }

      // Each ion converges on the pore, crosses the membrane, then takes
      // its place in the exclamation mark on the intracellular side.
      c.save();
      c.globalAlpha = opacity;
      const launchX = [113, 128, 102, 137, 119];
      const endY = [122, 128, 134, 140, 154];
      for (let i = 0; i < launchX.length; i++) {
        const u = Math.max(0, Math.min(1, (flow - i*.095)/.62));
        const entry = ease(u/.27);
        const transit = ease((u-.24)/.44);
        const gather = ease((u-.68)/.32);
        const x = launchX[i] + (120-launchX[i])*entry + 12*gather;
        const y = (11 + (i%3)*5)*(1-entry) + 52*entry + 58*transit + (endY[i]-110)*gather;
        oval(c, x, y, 3.4, 3.4, "#abdbc3", "#4d746c");
      }
      c.restore();
    }

    const release = ease((phase - .80) / .15);
    const binding = ease((phase - .035) / .19) * (1 - release);
    const gate = ease((phase - .20) / .12) * (1 - release);
    const flow = ease((phase - .32) / .35);
    // Dissolve the punctuation before replenishing ions outside the closed pore.
    const reset = phase >= .95;
    const opacity = reset ? ease((phase - .95) / .05) : 1 - release;
    c.save();
    c.translate(15, 0);
    c.scale(.87, .87);
    draw(binding, gate, reset ? 0 : flow, opacity);
    c.restore();
  }

  // Kinesin-1 alternates its two heads on successive tubulin dimers along
  // one protofilament. https://pubmed.ncbi.nlm.nih.gov/14684828/
  function mountProgramTimeline() {
    const table = document.querySelector("#program .program");
    const wrapper = document.createElement("div");
    wrapper.className = "program-timeline";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "section-art timeline-art";
    const canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    button.append(canvas);
    table.before(wrapper);
    wrapper.append(button, table);

    const c = canvas.getContext("2d");
    const rail = document.createElement("canvas");
    const bindingX = 55;
    const walkMs = 28000;
    const breakMs = 4000;
    let width, height, start, pitch, steps, scale, lunchStep;
    let phase = 0;

    function resize() {
      const bounds = button.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      if (!width || !height) return;
      scale = width / 82;
      const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rail.width = Math.round(width * pixelRatio);
      canvas.height = rail.height = Math.round(height * pixelRatio);
      const g = rail.getContext("2d");
      g.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      c.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      const centers = Array.from(table.tBodies[0].rows, row => {
        const rect = row.getBoundingClientRect();
        return rect.top + rect.height / 2 - bounds.top;
      });
      const first = centers[0], last = centers[centers.length - 1];
      steps = Math.max(1, Math.round((last - first) / (15 * scale)));
      pitch = (last - first) / steps;
      start = first - pitch / 2;
      const lunchRow = table.querySelector("[data-lunch-break]");
      lunchStep = lunchRow ? Math.round((centers[lunchRow.sectionRowIndex] - first) / pitch) : null;

      // Each schedule entry branches directly off the same continuous lattice.
      for (const y of centers) {
        path(g, `M${(bindingX + 13)*scale} ${y} H${width-4}`, null, "#a58cae", 1.4);
        oval(g, width-4, y, 2.7, 2.7, "#825e90");
      }
      for (let column = 0; column < 3; column++) {
        const x = (bindingX + 4 + 5 * column) * scale;
        for (let i = -1; i <= 2 * steps + 2; i++) {
          const y = start + pitch * (i / 2 + column * .09);
          oval(g, x, y, 3.6*scale, pitch*.27, i % 2 ? "#c9b5d6" : "#a4c6ba");
        }
      }
      draw(phase);
    }

    function draw(currentPhase) {
      phase = currentPhase;
      if (!pitch) return;
      c.clearRect(0, 0, width, height);
      c.drawImage(rail, 0, 0, width, height);
      const elapsed = phase * (walkMs + breakMs);
      const arrival = lunchStep === null ? Infinity : lunchStep / steps * walkMs * .96;
      const resting = elapsed >= arrival && elapsed < arrival + breakMs;
      const walking = elapsed - Math.min(breakMs, Math.max(0, elapsed - arrival));
      const position = resting ? lunchStep : Math.min(steps - .00001, walking / (walkMs * .96) * steps);
      const stride = Math.floor(position);
      const f = position - stride;
      const swing = f * f * (3 - 2*f);
      const plantedY = start + (stride + 1) * pitch;
      const movingY = start + (stride + 2*swing) * pitch;
      const middleY = (plantedY + movingY) / 2;

      c.save();
      c.globalAlpha = Math.min(1, (1-phase)/.035, .80 + phase*12);
      // Scale the motor around its binding site, keeping the step spacing fixed.
      const motorScale = scale * 1.25;
      c.translate(bindingX * scale, middleY);
      c.scale(motorScale, motorScale);
      c.translate(-43, 0);
      c.lineCap = "round";
      c.lineJoin = "round";
      // A small vesicle rides on the stalk; only the rear head lifts and passes.
      path(c, "M12 -16 Q17 -12 21 -8 T33 0", null, ink, 4);
      path(c, "M12 -16 Q21 -16 22 -8 T33 0", null, "#a585b5", 2);
      oval(c, 12, -17, 10.5, 10.5, cream, ink);
      placed(c, 12, -17, 0, () => { c.scale(.6,.6); face(c, 0, 0); });
      if (resting) {
        // A little sandwich makes the scheduled stop distinct from a paused animation.
        path(c, "M14 -10 L21 -17 L29 -10 L28 -6 L15 -6Z", cream, ink, 1.4);
        path(c, "M15 -9 Q18 -7 20 -9 T24 -9 L28 -9", null, "#78a688", 1.8);
      }
      function head(x, y, color) {
        path(c, `M32 0 Q${x-8} ${y} ${x} ${y}`, null, ink, 3);
        oval(c, x, y, 5.4, 4.3, color, ink);
      }
      head(43, (plantedY-middleY)/motorScale, stride % 2 ? peach : lilac);
      head(43 - 10*Math.sin(Math.PI*f), (movingY-middleY)/motorScale, stride % 2 ? lilac : peach);
      c.restore();
    }

    resize();
    new ResizeObserver(resize).observe(table);
    animateConformation(button, "kinesin walking along the workshop timeline and stopping for lunch", (_t, phase) => draw(phase), walkMs + breakMs);
  }

  mountProgramTimeline();

  const scenes=[
    ["about",kinase,"an adenylate kinase lid closing over its nucleotide pocket"],
    ["speakers",lightSwitchTalk,"a woman presenting a talk to Dronpa, which switches on under violet light and glows green under blue light"],
    ["submissions",polymerase,"RNA polymerase writing the question “How do proteins move?” as its transcript grows"],
    ["organizers",hemoglobin,"the relative rotation of two alpha-beta dimers in hemoglobin"],
    ["sponsors",atpSynthase,"a proton-driven ATP synthase rotor powering the release of gold ATP coins"],
    ["faq",ionChannel,"question-mark ligands opening an ion channel so ions flow through and form an exclamation mark"]
  ];
  for (const [id, paint, description] of scenes) {
    const section = document.getElementById(id);
    const title = section.querySelector("h2");
    const heading = document.createElement("div");
    heading.className = "illustrated-heading";
    const titleGroup = title.parentElement === section ? title : title.parentElement;
    titleGroup.before(heading);
    heading.append(titleGroup);

    const art = document.createElement(id === "faq" ? "figure" : "button");
    if (id === "faq") art.setAttribute("role", "img");
    else art.type = "button";
    art.className = "section-art";
    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 300;
    canvas.setAttribute("aria-hidden","true");
    art.append(canvas);
    heading.append(art);

    const c=canvas.getContext("2d");
    c.scale(2,2);
    c.lineCap="round";
    c.lineJoin="round";
    animateConformation(art,description,(t, phase)=>{
      c.clearRect(0,0,240,150);
      paint(c,t,phase);
    });
  }
})();
