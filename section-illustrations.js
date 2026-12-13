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
    path(c, "M38 102 Q39 79 50 78 Q65 75 70 96 L70 110 H37Z", lilac);
    oval(c, 53, 71, 11, 12, peach, ink);
    path(c, "M42 70 Q39 57 51 57 Q61 54 65 64 Q57 63 53 67 Q47 63 45 72Z", ink);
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

  // Program: two calcium-loaded calmodulin lobes embrace a target helix.
  // https://www.rcsb.org/structure/1CLL and https://www.rcsb.org/structure/1CDL
  function calmodulin(c, t) {
    const leftX = 53+31*t, rightX = 186-34*t;
    const leftY = 85+7*t, rightY = 58+8*t;
    path(c, `M${leftX+13} ${leftY} C91 ${89+36*t} 151 ${55+62*t} ${rightX-12} ${rightY+5}`, null, ink, 8);
    path(c, `M${leftX+13} ${leftY} C91 ${89+36*t} 151 ${55+62*t} ${rightX-12} ${rightY+5}`, null, lilac, 5);
    placed(c, 120, 19+57*t, -.38, () => {
      path(c, "M-26 1 Q-21 -12 -15 1 T-4 1 T7 1 T18 1 Q22 -9 26 -1", null, ink, 7);
      path(c, "M-26 1 Q-21 -12 -15 1 T-4 1 T7 1 T18 1 Q22 -9 26 -1", null, peach, 4.2);
    });
    for (const [x,y,angle] of [[leftX,leftY,-.2-.6*t],[rightX,rightY,2.85-.3*t]]) {
      placed(c, x, y, angle, () => {
        path(c, "M-27 -8 Q-27 -28 -11 -29 Q2 -31 8 -20 Q19 -24 25 -13 Q32 -2 18 4 Q7 6 14 17 Q17 30 3 31 Q-13 36 -19 21 Q-36 16 -27 -8Z", teal);
        oval(c,-16,-15,4.3,4.3,gold,ink);
        oval(c,2,18,4.3,4.3,gold,ink);
        face(c,-7,-1);
      });
    }
  }

  // Pitch example: pulling the two free ends unzips the stem of an RNA hairpin.
  // The loop stays continuous. https://pmc.ncbi.nlm.nih.gov/articles/PMC8784153/
  function hairpin(c, t) {
    const left=[], right=[];
    let spread = 0;
    let depth = 57;
    for (let i = 0; i < 6; i++) {
      if (i > 0) {
        const bend = Math.max(0, t * 1.45 - (5 - i) * .34);
        spread += 14 * Math.sin(bend);
        depth += 14 * Math.cos(bend);
      }
      left.push([103 - spread, depth]);
      right.push([137 + spread, depth]);
    }
    const backbone = new Path2D();
    backbone.moveTo(...left[5]);
    for (let i=4;i>=0;i--) backbone.lineTo(...left[i]);
    backbone.bezierCurveTo(75,9,165,9,137,57);
    for (let i=1;i<6;i++) backbone.lineTo(...right[i]);
    c.strokeStyle=ink; c.lineWidth=7; c.stroke(backbone);
    c.strokeStyle=lilac; c.lineWidth=3.8; c.stroke(backbone);
    for (let i=0;i<6;i++) {
      const [x,y]=left[i], [r]=right[i];
      const angle = Math.min(.65,(r-x-34)/75);
      placed(c,x,y,angle,()=>path(c,"M1 0 h11",null,i%2 ? "#bc857f" : "#739f94",5));
      placed(c,r,y,-angle,()=>path(c,"M-1 0 h-11",null,i%2 ? "#739f94" : "#bc857f",5));
      if (r-x<40) {
        c.setLineDash([1,3]); path(c,`M${x+14} ${y} L${r-14} ${y}`,null,ink,1.4); c.setLineDash([]);
      }
    }
    for (const [x,y] of [[101,38],[111,28],[125,26],[139,36]]) oval(c,x,y,4.2,4.2,peach,ink);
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

  // Sponsors: GroES caps one of the two stacked GroEL rings, enclosing a client.
  // https://www.rcsb.org/structure/1AON
  function chaperonin(c, t) {
    const y=24+27*t;
    path(c,"M68 79 Q120 93 172 79 L166 119 Q119 143 74 119Z",lilac);
    for(const x of [85,102,120,138,155]) path(c,`M${x} 94 q2 13 0 29`,null,"#9e7cab",2);
    path(c,"M67 53 Q118 30 173 53 L172 83 Q121 104 68 83Z",teal);
    oval(c,120,54,53,13,"#c8e1d3",ink);
    oval(c,120,54,36,7,"#718a86");
    // Cutaway in the front wall reveals the same chain inside the chamber.
    path(c,"M89 66 Q119 73 151 66 L149 80 Q119 94 91 80Z","#e9f2e7","#78998b",1.3);
    path(c,"M98 76 q2 -7 9 -2 t9 1 q3 -8 10 -2 t13 0",null,"#a26455",2.8);
    face(c,119,109);
    placed(c,120,y,0,()=>{
      path(c,"M-48 3 Q-44 -7 -31 -8 Q-24 -19 -14 -16 Q-2 -25 9 -16 Q25 -21 32 -9 Q45 -9 48 3 Q3 19 -48 3Z",peach);
      path(c,"M-31 -5 Q-27 -1 -28 4 M-13 -11 Q-9 -6 -10 2 M12 -11 Q9 -6 11 2 M30 -5 Q27 -1 28 4",null,"#bc8278",1.7);
    });
  }

  // FAQ: a binding cleft can have different shapes in free and bound structures.
  // https://www.rcsb.org/structure/1OMP and https://www.rcsb.org/structure/1ANF
  function maltose(c,t) {
    const close=Math.max(0,(t-.27)/.73);
    placed(c,120,68-43*(1-Math.min(1,t/.68)),-.14,()=>{
      for(const x of [-9,10]) {
        path(c,`M${x-6} -6 l7 -3 6 5 -1 8 -8 2 -6 -5Z`,gold,ink,1.7);
      }
      path(c,"M-3 0 Q0 -5 4 0",null,ink,1.6);
    });
    path(c,"M101 114 Q118 126 137 114",null,ink,6);
    path(c,"M101 114 Q118 126 137 114",null,cream,3.5);
    for(const side of [-1,1]) {
      placed(c,120+side*12,115,side*(.52-.45*close),()=>{
        c.scale(side,1);
        path(c,"M0 4 Q-12 -2 -5 -17 Q1 -24 -3 -39 Q-7 -54 3 -64 Q5 -84 26 -86 Q40 -97 52 -82 Q69 -75 59 -57 Q69 -40 54 -29 Q51 -10 29 -11 Q21 7 0 4Z",side===-1 ? lilac : peach);
        path(c,"M15 -65 q13 -11 22 -4 M35 -31 q13 -4 15 -14",null,side===-1 ? "#9a78a7" : "#c18377",2);
        face(c,15,-38);
      });
    }
  }

  const scenes=[
    ["about",kinase,"an adenylate kinase lid closing over its nucleotide pocket"],
    ["speakers",lightSwitchTalk,"Dronpa watching a talk, switching on under violet light, and glowing green under blue light"],
    ["program",calmodulin,"calcium-loaded calmodulin wrapping around a target peptide"],
    ["submissions",hairpin,"the free ends of an RNA hairpin unzipping and rezipping"],
    ["organizers",hemoglobin,"the relative rotation of two alpha-beta dimers in hemoglobin"],
    ["sponsors",chaperonin,"a GroES cap covering a GroEL folding chamber"],
    ["faq",maltose,"the two domains of maltose-binding protein closing around maltose"]
  ];
  for (const [id, paint, description] of scenes) {
    const section = document.getElementById(id);
    const title = section.querySelector("h2");
    const heading = document.createElement("div");
    heading.className = "illustrated-heading";
    const titleGroup = title.parentElement === section ? title : title.parentElement;
    titleGroup.before(heading);
    heading.append(titleGroup);

    const button = document.createElement("button");
    button.type = "button";
    button.className = "section-art";
    const canvas = document.createElement("canvas");
    canvas.width = 480;
    canvas.height = 300;
    canvas.setAttribute("aria-hidden","true");
    button.append(canvas);
    heading.append(button);

    const c=canvas.getContext("2d");
    c.scale(2,2);
    c.lineCap="round";
    c.lineJoin="round";
    animateConformation(button,description,(t, phase)=>{
      c.clearRect(0,0,240,150);
      paint(c,t,phase);
    });
  }
})();
