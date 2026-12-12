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

  // Speakers: GPCR signaling, a research theme of the invited speakers.
  // In the active beta-2 receptor the intracellular end of TM6 swings out.
  // https://www.rcsb.org/structure/3SN6 and https://www.rcsb.org/structure/2RH1
  function receptor(c, t) {
    for (const y of [52, 96]) {
      const inward = y === 52 ? 1 : -1;
      for (let x = 24; x <= 216; x += 10) {
        path(c, `M${x-1} ${y} l-2 ${inward*15} M${x+1} ${y} l2 ${inward*14}`, null, "#d4c3bf", 1.4);
        oval(c, x, y, 4, 4, "#ead9cd");
      }
    }
    // Screen projection separates the seven membrane-spanning helices.
    const top = [61,78,95,110,128,144,169];
    const bottom = [67,76,99,105,126,143+24*t,177];
    for (let i=0; i<6; i++) {
      const above = i % 2 === 1;
      const x = above ? top : bottom;
      const y = above ? 45 : 104;
      path(c, `M${x[i]} ${y} Q${(x[i]+x[i+1])/2} ${above ? 15 : 129} ${x[i+1]} ${y}`, null, ink, 2.4);
    }
    for (let i=0; i<7; i++) {
      const rod = `M${top[i]} 44 L${bottom[i]} 103`;
      path(c, rod, null, ink, 12);
      path(c, rod, null, i===5 ? peach : lilac, 8.6);
      for (const f of [.25,.48,.71]) {
        const x=top[i]+(bottom[i]-top[i])*f;
        path(c, `M${x-2} ${44+59*f+1} l4 -2`, null, i===5 ? "#be8078" : "#9978a9", 1.4);
      }
    }
    placed(c, 97, 61, 0, () => { c.scale(.55,.7); face(c, 0, 0); });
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
    ["speakers",receptor,"the intracellular end of helix six swinging out in the beta-2 adrenergic receptor"],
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
    animateConformation(button,description,t=>{
      c.clearRect(0,0,240,150);
      paint(c,t);
    });
  }
})();
