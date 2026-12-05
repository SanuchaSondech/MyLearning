/**
 * Tab 4: k-Nearest Neighbor (k-NN) 2D Interactive Simulator
 */

window.initTab4 = function() {
  initKNNSimulator();
  initTab4Quiz();
};

function initKNNSimulator() {
  const canvas = document.getElementById('t4-knn-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let points = [
    // Class A (Red: 0)
    { x: 120, y: 100, label: 0, val: 25 },
    { x: 150, y: 130, label: 0, val: 28 },
    { x: 170, y: 90,  label: 0, val: 22 },
    { x: 200, y: 160, label: 0, val: 30 },
    { x: 130, y: 180, label: 0, val: 26 },
    { x: 220, y: 120, label: 0, val: 29 },
    { x: 180, y: 220, label: 0, val: 35 },

    // Class B (Blue: 1)
    { x: 320, y: 250, label: 1, val: 75 },
    { x: 360, y: 280, label: 1, val: 82 },
    { x: 340, y: 210, label: 1, val: 70 },
    { x: 390, y: 230, label: 1, val: 88 },
    { x: 420, y: 270, label: 1, val: 95 },
    { x: 310, y: 310, label: 1, val: 68 },
    { x: 370, y: 330, label: 1, val: 80 }
  ];

  let queryPoint = { x: 240, y: 180 };
  let kValue = 3;
  let distanceMetric = 'euclidean'; // 'euclidean' | 'manhattan'
  let clickMode = 'query'; // 'query' | 'add_a' | 'add_b'
  let isWeighted = false;
  let isRegression = false;

  function getDistance(p1, p2, metric) {
    if (metric === 'manhattan') {
      return Math.abs(p1.x - p2.x) + Math.abs(p1.y - p2.y);
    }
    return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Coordinate grid
    ctx.strokeStyle = '#1e293b';
    ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 40) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y < canvas.height; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Sort distances
    const distances = points.map((p, idx) => ({
      idx,
      point: p,
      dist: getDistance(queryPoint, p, distanceMetric)
    }));

    distances.sort((a, b) => a.dist - b.dist);
    const kNearest = distances.slice(0, Math.min(kValue, distances.length));

    // Draw neighborhood radius geometry
    if (kNearest.length > 0) {
      const maxDist = kNearest[kNearest.length - 1].dist;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)';
      ctx.fillStyle = 'rgba(56, 189, 248, 0.06)';
      ctx.lineWidth = 2;

      ctx.beginPath();
      if (distanceMetric === 'manhattan') {
        // Geometric diamond for L1 Norm |x-x0| + |y-y0| <= r
        ctx.moveTo(queryPoint.x, queryPoint.y - maxDist);
        ctx.lineTo(queryPoint.x + maxDist, queryPoint.y);
        ctx.lineTo(queryPoint.x, queryPoint.y + maxDist);
        ctx.lineTo(queryPoint.x - maxDist, queryPoint.y);
        ctx.closePath();
      } else {
        // Circle for L2 Euclidean Norm
        ctx.arc(queryPoint.x, queryPoint.y, maxDist, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.stroke();
    }

    // Draw connection lines to nearest neighbors
    kNearest.forEach(n => {
      ctx.strokeStyle = n.point.label === 0 ? 'rgba(239, 68, 68, 0.6)' : 'rgba(56, 189, 248, 0.6)';
      ctx.lineWidth = 2;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(queryPoint.x, queryPoint.y);
      ctx.lineTo(n.point.x, n.point.y);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    // Draw training points
    points.forEach(p => {
      ctx.beginPath();
      if (p.label === 0) {
        ctx.fillStyle = '#ef4444';
        ctx.arc(p.x, p.y, 7, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = '#fca5a5';
        ctx.lineWidth = 2;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#38bdf8';
        ctx.rect(p.x - 6, p.y - 6, 12, 12);
        ctx.fill();
        ctx.strokeStyle = '#bae6fd';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    });

    // Draw Query Point
    ctx.fillStyle = '#10b981';
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(queryPoint.x, queryPoint.y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(queryPoint.x, queryPoint.y, 3, 0, Math.PI * 2);
    ctx.fill();

    // Compute Voting / Regression Result
    const voteResultEl = document.getElementById('t4-vote-result');
    const voteStatsEl = document.getElementById('t4-vote-stats');

    if (!isRegression) {
      let scoreA = 0;
      let scoreB = 0;

      kNearest.forEach(n => {
        const weight = isWeighted ? (1 / Math.pow(Math.max(n.dist, 1), 2)) : 1;
        if (n.point.label === 0) scoreA += weight;
        else scoreB += weight;
      });

      if (voteStatsEl) {
        voteStatsEl.innerHTML = `
          <div style="display:flex; gap:1.5rem; font-size:0.9rem;">
            <span style="color:#ef4444;">• Class A (แดง): <strong>${scoreA.toFixed(2)}</strong> ${isWeighted ? 'คะแนนถ่วงน้ำหนัก' : 'เสียง'}</span>
            <span style="color:#38bdf8;">• Class B (ฟ้า): <strong>${scoreB.toFixed(2)}</strong> ${isWeighted ? 'คะแนนถ่วงน้ำหนัก' : 'เสียง'}</span>
          </div>
        `;
      }

      if (voteResultEl) {
        if (scoreA > scoreB) {
          voteResultEl.innerHTML = `<span style="color:#ef4444; font-weight:700;">ทำนายเป็น: Class A (แดง) 🔴</span>`;
        } else if (scoreB > scoreA) {
          voteResultEl.innerHTML = `<span style="color:#38bdf8; font-weight:700;">ทำนายเป็น: Class B (ฟ้า) 🟦</span>`;
        } else {
          voteResultEl.innerHTML = `<span style="color:#f59e0b; font-weight:700;">คะแนนเสียงเท่ากัน (Tie)! ⚖️</span>`;
        }
      }
    } else {
      // k-NN Regression: Average of values
      let sumVal = 0;
      let sumWeights = 0;
      kNearest.forEach(n => {
        const weight = isWeighted ? (1 / Math.pow(Math.max(n.dist, 1), 2)) : 1;
        sumVal += n.point.val * weight;
        sumWeights += weight;
      });
      const predVal = sumWeights > 0 ? (sumVal / sumWeights) : 0;

      if (voteStatsEl) {
        voteStatsEl.innerHTML = `
          <div style="font-size:0.9rem; color:#94a3b8;">
            ค่าจาก ${kNearest.length} จุดใกล้สุด: [ ${kNearest.map(n => n.point.val).join(', ')} ]
          </div>
        `;
      }
      if (voteResultEl) {
        voteResultEl.innerHTML = `<span style="color:#10b981; font-weight:700;">ผลทำนาย Regression: <strong>${predVal.toFixed(2)}</strong></span>`;
      }
    }
  }

  // Canvas Click
  canvas.addEventListener('click', (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (clickMode === 'query') {
      queryPoint = { x, y };
    } else if (clickMode === 'add_a') {
      points.push({ x, y, label: 0, val: 25 + Math.random() * 10 });
    } else if (clickMode === 'add_b') {
      points.push({ x, y, label: 1, val: 75 + Math.random() * 20 });
    }
    render();
  });

  // Controls
  const kSlider = document.getElementById('t4-k-slider');
  const kValEl = document.getElementById('t4-k-val');
  if (kSlider) {
    kSlider.addEventListener('input', () => {
      kValue = parseInt(kSlider.value);
      kValEl.innerText = kValue;
      render();
    });
  }

  const metricSelect = document.getElementById('t4-metric-select');
  if (metricSelect) {
    metricSelect.addEventListener('change', () => {
      distanceMetric = metricSelect.value;
      render();
    });
  }

  const modeRadios = document.querySelectorAll('input[name="t4-click-mode"]');
  modeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      clickMode = e.target.value;
    });
  });

  const weightToggle = document.getElementById('t4-weight-toggle');
  if (weightToggle) {
    weightToggle.addEventListener('change', (e) => {
      isWeighted = e.target.value === 'distance' || e.target.checked === true;
      render();
    });
  }

  const taskSelect = document.getElementById('t4-task-select');
  if (taskSelect) {
    taskSelect.addEventListener('change', (e) => {
      isRegression = e.target.value === 'regression';
      render();
    });
  }

  const clearBtn = document.getElementById('t4-btn-clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      points = [];
      render();
    });
  }

  const resetBtn = document.getElementById('t4-btn-reset');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      points = [
        { x: 120, y: 100, label: 0, val: 25 },
        { x: 150, y: 130, label: 0, val: 28 },
        { x: 170, y: 90,  label: 0, val: 22 },
        { x: 200, y: 160, label: 0, val: 30 },
        { x: 130, y: 180, label: 0, val: 26 },
        { x: 220, y: 120, label: 0, val: 29 },
        { x: 180, y: 220, label: 0, val: 35 },
        { x: 320, y: 250, label: 1, val: 75 },
        { x: 360, y: 280, label: 1, val: 82 },
        { x: 340, y: 210, label: 1, val: 70 },
        { x: 390, y: 230, label: 1, val: 88 },
        { x: 420, y: 270, label: 1, val: 95 },
        { x: 310, y: 310, label: 1, val: 68 },
        { x: 370, y: 330, label: 1, val: 80 }
      ];
      queryPoint = { x: 240, y: 180 };
      render();
    });
  }

  // True Hart's Condensed Nearest Neighbor (CNN) Algorithm
  const cnnBtn = document.getElementById('t4-btn-cnn');
  const cnnStatusEl = document.getElementById('t4-cnn-status');
  if (cnnBtn) {
    cnnBtn.addEventListener('click', () => {
      if (points.length < 3) return;
      const originalCount = points.length;

      // Hart's CNN:
      // Start prototype set U with 1 point of class 0 and 1 point of class 1
      const p0 = points.find(p => p.label === 0);
      const p1 = points.find(p => p.label === 1);
      if (!p0 || !p1) return;

      let U = [ { ...p0 }, { ...p1 } ];
      let remaining = points.filter(p => p !== p0 && p !== p1);

      let added = true;
      let iter = 0;
      while (added && iter < 10) {
        added = false;
        iter++;
        for (let i = 0; i < remaining.length; i++) {
          const pt = remaining[i];
          // Find nearest prototype in U using 1-NN
          let minD = Infinity;
          let nearestProto = null;
          U.forEach(u => {
            const d = getDistance(pt, u, distanceMetric);
            if (d < minD) {
              minD = d;
              nearestProto = u;
            }
          });

          // If misclassified, add to prototype set U
          if (nearestProto && nearestProto.label !== pt.label) {
            U.push(pt);
            remaining.splice(i, 1);
            added = true;
            break;
          }
        }
      }

      points = U;
      if (cnnStatusEl) {
        cnnStatusEl.innerHTML = `<span style="color:#10b981; font-weight:700;">✓ CNN สำเร็จ: ลดขนาดจาก ${originalCount} จุด เหลือต้นแบบ ${points.length} จุด (คงจุดขอบเขต ตัดจุดซ้ำซ้อน)</span>`;
      }
      render();
    });
  }

  render();
}

// Quick 3-Question Self-Quiz
function initTab4Quiz() {
  const quizData = [
    {
      q: '1. ทำไม k-NN จึงถูกจัดว่าเป็นขั้นตอนวิธีแบบ "Lazy Learner"?',
      options: [
        'เพราะโมเดลทำงานช้ามากในตอนทำนายข้อมูลใหม่',
        'เพราะไม่ต้องสร้างแบบจำลองล่วงหน้าในขั้นตอนการฝึกฝน (Training time O(1)) แต่เลื่อนงานคำนวณทั้งหมดไปทำตอนที่มีข้อมูลใหม่เข้ามาทำนาย (Inference time O(N))',
        'เพราะโมเดลมีความแม่นยำต่ำกว่าขั้นตอนวิธีอื่น',
        'เพราะไม่สามารถใช้กับข้อมูลตัวเลขต่อเนื่องได้'
      ],
      ans: 1,
      exp: 'ถูกต้อง! Lazy Learner (Instance-based) จะจำตัวอย่างฝึกฝนทั้งหมดไว้ในหน่วยความจำทันทีโดยไม่ต้องเทรน แต่ตอนทำนายจะต้องคำนวณระยะทางกับจุดข้อมูลทุกจุด'
    },
    {
      q: '2. รูปร่างของเส้นรอบวงระยะห่าง (Contour / Equidistant boundary) ของ Manhattan Distance (L₁) บนระนาบ 2D มีหน้าตาเป็นอย่างไร?',
      options: [
        'วงกลม (Circle)',
        'รูปสี่เหลี่ยมขนมเปียกปูน / สี่เหลี่ยมข้าวหลามตัด (Diamond / Rhombus)',
        'รูปสี่เหลี่ยมจัตุรัสขนานแกน',
        'เส้นตรงคู่ขนาน'
      ],
      ans: 1,
      exp: 'ถูกต้อง! สมการ |x - x₀| + |y - y₀| ≤ r จะสร้างขอบเขตเป็นรูปสี่เหลี่ยมขนมเปียกปูน (Diamond) แตกต่างจาก Euclidean (L₂) ที่เป็นวงกลม'
    },
    {
      q: '3. อัลกอริทึม Condensed Nearest Neighbor (CNN) มีวัตถุประสงค์หลักเพื่ออะไร?',
      options: [
        'เพื่อเพิ่มความแม่นยำในการจำแนกรูปภาพใบหน้า',
        'เพื่อลดขนาดชุดข้อมูลฝึกฝน (Data Reduction) โดยคัดเลือกเฉพาะตัวแทนต้นแบบบริเวณขอบเขต (Decision Boundary) และกำจัดจุดที่อยู่ลึกด้านในทิ้ง',
        'เพื่อแปลง k-NN Classification ให้กลายเป็น Regression',
        'เพื่อคำนวณระยะทาง Manhattan ให้เร็วขึ้น'
      ],
      ans: 1,
      exp: 'ถูกต้อง! CNN ออกแบบมาเพื่อลดภาระหน่วยความจำและเวลาค้นหาเพื่อนบ้าน โดยเก็บเฉพาะจุดต้นแบบที่อยู่ใกล้ชายแดนระหว่างคลาส'
    }
  ];

  const quizContainer = document.getElementById('t4-quiz-container');
  if (!quizContainer) return;

  quizContainer.innerHTML = quizData.map((item, qIdx) => `
    <div class="quiz-card">
      <div class="quiz-question">${item.q}</div>
      <div class="quiz-options">
        ${item.options.map((opt, oIdx) => `
          <button class="quiz-option" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="t4-quiz-fb-${qIdx}"></div>
    </div>
  `).join('');

  const optionBtns = quizContainer.querySelectorAll('.quiz-option');
  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = parseInt(btn.getAttribute('data-q'));
      const oIdx = parseInt(btn.getAttribute('data-o'));
      const fb = document.getElementById(`t4-quiz-fb-${qIdx}`);
      const parent = btn.parentElement;
      const allBtns = parent.querySelectorAll('.quiz-option');

      allBtns.forEach(b => b.classList.remove('correct', 'incorrect'));
      fb.style.display = 'block';

      if (oIdx === quizData[qIdx].ans) {
        btn.classList.add('correct');
        fb.className = 'quiz-feedback callout-success';
        fb.innerHTML = `✓ <strong>ถูกต้อง!</strong> ${quizData[qIdx].exp}`;
      } else {
        btn.classList.add('incorrect');
        fb.className = 'quiz-feedback callout-warning';
        fb.innerHTML = `✗ <strong>ยังไม่ถูกต้อง:</strong> ${quizData[qIdx].exp}`;
      }
    });
  });
}
