/**
 * Tab 6: Clustering (K-Means, SOM & GMM) Interactive Simulator
 */

window.initTab6 = function() {
  initKMeansSimulator();
  initHandCalcTrainer();
  initSOMSimulator();
  initGMMDemo();
  initTab6Quiz();
};

// 1. Interactive K-Means 2D Simulator
function initKMeansSimulator() {
  const canvas = document.getElementById('t6-kmeans-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const clusterColors = ['#ef4444', '#38bdf8', '#10b981', '#f59e0b', '#a855f7'];

  let kVal = 3;
  let points = [];
  let centroids = [];
  let assignments = [];
  let iteration = 0;
  let sse = 0;

  function generateRandomPoints() {
    points = [];
    assignments = [];
    iteration = 0;
    const centers = [
      { x: 120, y: 120 },
      { x: 380, y: 140 },
      { x: 250, y: 300 }
    ];

    for (let i = 0; i < 45; i++) {
      const c = centers[i % centers.length];
      points.push({
        x: c.x + (Math.random() - 0.5) * 110,
        y: c.y + (Math.random() - 0.5) * 110
      });
      assignments.push(-1);
    }

    initCentroids();
    render();
  }

  function initCentroids() {
    centroids = [];
    iteration = 0;
    for (let i = 0; i < kVal; i++) {
      const randomPoint = points[Math.floor(Math.random() * points.length)];
      centroids.push({
        x: randomPoint.x + (Math.random() - 0.5) * 40,
        y: randomPoint.y + (Math.random() - 0.5) * 40,
        color: clusterColors[i % clusterColors.length]
      });
    }
  }

  function distance(p1, p2) {
    return Math.sqrt(Math.pow(p1.x - p2.x, 2) + Math.pow(p1.y - p2.y, 2));
  }

  function assignPoints() {
    let changed = false;
    sse = 0;

    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      let minDist = Infinity;
      let closestIdx = -1;

      for (let c = 0; c < centroids.length; c++) {
        const d = distance(p, centroids[c]);
        if (d < minDist) {
          minDist = d;
          closestIdx = c;
        }
      }

      if (assignments[i] !== closestIdx) {
        changed = true;
        assignments[i] = closestIdx;
      }
      sse += minDist * minDist;
    }
    return changed;
  }

  function updateCentroids() {
    for (let c = 0; c < centroids.length; c++) {
      const assignedPoints = points.filter((_, idx) => assignments[idx] === c);
      if (assignedPoints.length > 0) {
        const avgX = assignedPoints.reduce((sum, p) => sum + p.x, 0) / assignedPoints.length;
        const avgY = assignedPoints.reduce((sum, p) => sum + p.y, 0) / assignedPoints.length;
        centroids[c].x = avgX;
        centroids[c].y = avgY;
      }
    }
    iteration++;
  }

  function stepKMeans() {
    const changed = assignPoints();
    updateCentroids();
    render();
    return changed;
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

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

    points.forEach((p, idx) => {
      const clusterIdx = assignments[idx];
      ctx.beginPath();
      ctx.arc(p.x, p.y, 6, 0, Math.PI * 2);
      ctx.fillStyle = clusterIdx !== -1 ? clusterColors[clusterIdx % clusterColors.length] : '#94a3b8';
      ctx.fill();
      ctx.strokeStyle = '#0b0f19';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    });

    centroids.forEach((c, idx) => {
      ctx.fillStyle = `${c.color}33`;
      ctx.beginPath();
      ctx.arc(c.x, c.y, 16, 0, Math.PI * 2);
      ctx.fill();

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(c.x - 9, c.y);
      ctx.lineTo(c.x + 9, c.y);
      ctx.moveTo(c.x, c.y - 9);
      ctx.lineTo(c.x, c.y + 9);
      ctx.stroke();

      ctx.fillStyle = '#ffffff';
      ctx.font = 'bold 11px var(--font-family)';
      ctx.fillText(`C${idx + 1}`, c.x + 12, c.y - 10);
    });

    document.getElementById('t6-iter-val').innerText = iteration;
    document.getElementById('t6-sse-val').innerText = sse.toFixed(1);
  }

  document.getElementById('t6-btn-step').addEventListener('click', () => {
    stepKMeans();
  });

  let isAutoRunning = false;
  let runInterval = null;
  const runBtn = document.getElementById('t6-btn-run');

  runBtn.addEventListener('click', () => {
    if (!isAutoRunning) {
      isAutoRunning = true;
      runBtn.innerText = 'หยุด Auto';
      let steps = 0;
      runInterval = setInterval(() => {
        const changed = stepKMeans();
        steps++;
        if (!changed || steps > 25) {
          clearInterval(runInterval);
          isAutoRunning = false;
          runBtn.innerText = 'Auto Run';
        }
      }, 250);
    } else {
      clearInterval(runInterval);
      isAutoRunning = false;
      runBtn.innerText = 'Auto Run';
    }
  });

  document.getElementById('t6-btn-regen').addEventListener('click', () => {
    generateRandomPoints();
  });

  document.getElementById('t6-k-select').addEventListener('change', (e) => {
    kVal = parseInt(e.target.value);
    initCentroids();
    assignments = points.map(() => -1);
    iteration = 0;
    render();
  });

  generateRandomPoints();
}

// 2. K-Means Step-by-Step Hand Calculation Trainer (Exam Prep)
function initHandCalcTrainer() {
  const container = document.getElementById('t6-handcalc-box');
  if (!container) return;

  container.innerHTML = `
    <div style="background:#090d16; border:1px solid #334155; border-radius:8px; padding:0.85rem; font-size:0.85rem;">
      <h4 style="color:#38bdf8; font-weight:700; margin-bottom:0.4rem;">📝 ตัวอย่างโจทย์คำนวณมือ K-Means (จุดออกข้อสอบจริง)</h4>
      <p style="color:#94a3b8; margin-bottom:0.6rem;">
        กำหนดข้อมูล 4 จุด: A(1,1), B(2,1), C(4,3), D(5,4) และเลือก k=2 โดยมี Centroid เริ่มต้นคือ <strong>C₁(1,1)</strong> และ <strong>C₂(5,4)</strong>
      </p>
      
      <div class="table-container" style="margin-bottom:0.6rem;">
        <table>
          <thead>
            <tr>
              <th>จุดข้อมูล</th>
              <th>ระยะห่างไปยัง C₁(1,1)</th>
              <th>ระยะห่างไปยัง C₂(5,4)</th>
              <th>คลัสเตอร์ที่ได้</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>A (1,1)</strong></td>
              <td>0.00</td>
              <td>√(4² + 3²) = 5.00</td>
              <td style="color:#ef4444; font-weight:700;">กลุ่ม 1</td>
            </tr>
            <tr>
              <td><strong>B (2,1)</strong></td>
              <td>√(1² + 0²) = 1.00</td>
              <td>√(3² + 3²) ≈ 4.24</td>
              <td style="color:#ef4444; font-weight:700;">กลุ่ม 1</td>
            </tr>
            <tr>
              <td><strong>C (4,3)</strong></td>
              <td>√(3² + 2²) ≈ 3.61</td>
              <td>√(1² + 1²) ≈ 1.41</td>
              <td style="color:#38bdf8; font-weight:700;">กลุ่ม 2</td>
            </tr>
            <tr>
              <td><strong>D (5,4)</strong></td>
              <td>√(4² + 3²) = 5.00</td>
              <td>0.00</td>
              <td style="color:#38bdf8; font-weight:700;">กลุ่ม 2</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="math-box">
        <strong style="color:#10b981;">ผลการอัปเดต Centroid ใหม่รอบที่ 1 (หา Mean ของสมาชิกในกลุ่ม):</strong>
        <div style="margin-top:0.25rem;">• C₁_new = Mean(A, B) = ((1+2)/2, (1+1)/2) = <strong>(1.5, 1.0)</strong></div>
        <div>• C₂_new = Mean(C, D) = ((4+5)/2, (3+4)/2) = <strong>(4.5, 3.5)</strong></div>
      </div>
    </div>
  `;
}

// 3. Self-Organizing Map (SOM) Real Cloud Simulation
function initSOMSimulator() {
  const canvas = document.getElementById('t6-som-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const gridSize = 5;
  let somNodes = [];
  let epoch = 0;
  let bmu = null;

  // Real data cloud points
  const dataCloud = [
    { x: 140, y: 120 }, { x: 160, y: 110 }, { x: 150, y: 140 }, { x: 130, y: 150 },
    { x: 340, y: 160 }, { x: 360, y: 180 }, { x: 330, y: 190 }, { x: 350, y: 150 }
  ];

  function initSOM() {
    somNodes = [];
    epoch = 0;
    bmu = null;
    const pad = 50;
    const w = canvas.width - pad * 2;
    const h = canvas.height - pad * 2;
    const stepX = w / (gridSize - 1);
    const stepY = h / (gridSize - 1);

    for (let r = 0; r < gridSize; r++) {
      const row = [];
      for (let c = 0; c < gridSize; c++) {
        row.push({
          x: pad + c * stepX,
          y: pad + r * stepY
        });
      }
      somNodes.push(row);
    }
    renderSOM();
  }

  function renderSOM() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw Data Cloud Points
    dataCloud.forEach(p => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#10b981';
      ctx.fill();
    });

    // Draw elastic lattice connections
    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 1.5;

    for (let r = 0; r < gridSize; r++) {
      ctx.beginPath();
      for (let c = 0; c < gridSize; c++) {
        const node = somNodes[r][c];
        if (c === 0) ctx.moveTo(node.x, node.y);
        else ctx.lineTo(node.x, node.y);
      }
      ctx.stroke();
    }

    for (let c = 0; c < gridSize; c++) {
      ctx.beginPath();
      for (let r = 0; r < gridSize; r++) {
        const node = somNodes[r][c];
        if (r === 0) ctx.moveTo(node.x, node.y);
        else ctx.lineTo(node.x, node.y);
      }
      ctx.stroke();
    }

    // Draw SOM Nodes
    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        const node = somNodes[r][c];
        const isBMU = bmu && bmu.r === r && bmu.c === c;

        ctx.beginPath();
        ctx.arc(node.x, node.y, isBMU ? 7 : 4, 0, Math.PI * 2);
        ctx.fillStyle = isBMU ? '#ef4444' : '#a855f7';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = isBMU ? 2.5 : 1;
        ctx.stroke();
      }
    }

    document.getElementById('t6-som-epoch').innerText = epoch;
  }

  function stepSOM() {
    epoch++;
    // Pick random target from data cloud
    const target = dataCloud[Math.floor(Math.random() * dataCloud.length)];

    // Find Best Matching Unit (BMU)
    let minDist = Infinity;
    let bestR = 0, bestC = 0;

    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        const node = somNodes[r][c];
        const d = Math.sqrt(Math.pow(node.x - target.x, 2) + Math.pow(node.y - target.y, 2));
        if (d < minDist) {
          minDist = d;
          bestR = r;
          bestC = c;
        }
      }
    }

    bmu = { r: bestR, c: bestC };

    // Shrinking radius: decreases over epochs
    const radius = Math.max(0.8, 2.5 * Math.exp(-epoch * 0.05));
    const learningRate = Math.max(0.05, 0.3 * Math.exp(-epoch * 0.05));

    // Update BMU and neighbors
    for (let r = 0; r < gridSize; r++) {
      for (let c = 0; c < gridSize; c++) {
        const gridDist = Math.sqrt(Math.pow(r - bestR, 2) + Math.pow(c - bestC, 2));
        if (gridDist <= radius * 2) {
          const influence = Math.exp(-Math.pow(gridDist, 2) / (2 * Math.pow(radius, 2)));
          somNodes[r][c].x += (target.x - somNodes[r][c].x) * learningRate * influence;
          somNodes[r][c].y += (target.y - somNodes[r][c].y) * learningRate * influence;
        }
      }
    }

    renderSOM();
  }

  document.getElementById('t6-btn-som-step').addEventListener('click', stepSOM);
  document.getElementById('t6-btn-som-reset').addEventListener('click', initSOM);

  initSOM();
}

// 4. Interactive GMM + Expectation-Maximization Demo
function initGMMDemo() {
  const container = document.getElementById('t6-gmm-box');
  if (!container) return;

  container.innerHTML = `
    <div style="background:#090d16; border:1px solid #10b981; border-radius:8px; padding:0.85rem; font-size:0.85rem;">
      <h4 style="color:#10b981; font-weight:700; margin-bottom:0.4rem;">🔬 Gaussian Mixture Models (GMM) & อัลกอริทึม EM (สไลด์ที่ 21–27)</h4>
      <p style="color:#94a3b8; margin-bottom:0.6rem;">
        GMM เป็นโมเดล <strong>Universal Approximator of Densities</strong> ใช้ฟังก์ชัน Normal Distribution หลายลูกผสมกันในการประมาณฟังก์ชันความหนาแน่นความน่าจะเป็น (PDF)
      </p>

      <div class="grid-2col-even">
        <div style="background:rgba(255,255,255,0.03); border:1px solid #334155; padding:0.6rem; border-radius:6px;">
          <strong style="color:#38bdf8;">1. ขั้นตอน E (E-step: Expectation)</strong>
          <div style="font-size:0.8rem; color:#94a3b8; margin-top:0.3rem;">
            คำนวณความรับผิดชอบ (Responsibility γ_ik): จุดข้อมูลแต่ละจุดมีโอกาสเป็นสมาชิกของเกาส์เซียนลูกใดด้วยความน่าจะเป็นเท่าใด (Soft Assignment)
          </div>
        </div>
        <div style="background:rgba(255,255,255,0.03); border:1px solid #334155; padding:0.6rem; border-radius:6px;">
          <strong style="color:#f59e0b;">2. ขั้นตอน M (M-step: Maximization)</strong>
          <div style="font-size:0.8rem; color:#94a3b8; margin-top:0.3rem;">
            อัปเดตพารามิเตอร์ใหม่ (ค่าเฉลี่ย μ_k, เมทริกซ์ความแปรปรวนร่วม Σ_k, สัดส่วนการผสม π_k) เพื่อให้ได้ค่า Likelihood สูงที่สุด
          </div>
        </div>
      </div>
    </div>
  `;
}

// 5. Quick 3-Question Self-Quiz
function initTab6Quiz() {
  const quizData = [
    {
      q: '1. ขั้นตอนวิธี K-Means มีความอ่อนไหวต่อสิ่งใดมากที่สุด ซึ่งอาจทำให้ได้ผลลัพธ์ที่เป็น Local Minima?',
      options: [
        'จำนวนรอบการวนซ้ำ',
        'ตำแหน่งของ Centroid เริ่มต้น (Initial Centroids)',
        'ขนาดมิติของเวกเตอร์คุณลักษณะ',
        'การใช้ระยะทาง Manhattan'
      ],
      ans: 1,
      exp: 'ถูกต้อง! K-Means อ่อนไหวต่อตำแหน่งเริ่มต้นของ Centroid มาก หากสุ่มตำแหน่งเริ่มต้นไม่ดีอาจติดอยู่ใน Local Optimum จึงมักใช้ K-Means++ หรือรันหลายรอบแล้วเลือกค่า SSE ที่ต่ำที่สุด'
    },
    {
      q: '2. ในโครงข่าย Kohonen SOM ทำไมจึงต้องมีกลไก "Shrinking Radius" (รัศมีอาณาเขตหดเล็กลงตามเวลา)?',
      options: [
        'เพื่อลดการใช้หน่วยความจำของคอมพิวเตอร์',
        'ในช่วงแรก รัศมีกว้างช่วยดึงดูดโหนดทั้งแผนที่ให้เคลื่อนตัวตามภาพรวมของข้อมูล จากนั้นรัศมีที่แคบลงจะช่วยปรับจูนตำแหน่งอย่างละเอียดเฉพาะจุด (Fine-tuning)',
        'เพื่อเปลี่ยนโครงข่าย 2D ให้กลายเป็น 1D',
        'เพื่อป้องกันไม่ให้เกิด BMU'
      ],
      ans: 1,
      exp: 'ถูกต้อง! ในช่วงแรกระบบต้องการจัดผังทิศทางโดยรวม (Coarse global ordering) และค่อยๆ บีบรัศมีให้แคบลงเพื่อเก็บรายละเอียดปลีกย่อย (Fine local tuning)'
    },
    {
      q: '3. ข้อใดคือความแตกต่างสำคัญระหว่าง K-Means กับ Gaussian Mixture Models (GMM)?',
      options: [
        'K-Means เป็น Supervised แต่ GMM เป็น Unsupervised',
        'K-Means เป็น Hard Clustering (ข้อมูลต้องสังกัดเพียงกลุ่มเดียว 100%) ในขณะที่ GMM ร่วมกับ EM เป็น Soft Clustering (ข้อมูลมีค่าน้ำหนักความน่าจะเป็นที่จะสังกัดแต่ละกลุ่ม)',
        'GMM ไม่สามารถใช้กับข้อมูลตัวเลขต่อเนื่องได้',
        'K-Means คำนวณได้ช้ากว่า GMM เสมอ'
      ],
      ans: 1,
      exp: 'ถูกต้อง! K-Means แบ่งกลุ่มแบบขาว-ดำ (Hard) ส่วน GMM ให้ความน่าจะเป็นแบบนุ่มนวล (Soft Membership) และสามารถรองรับรูปทรงคลัสเตอร์ที่มีความรีตาม Covariance Matrix ได้'
    }
  ];

  const quizContainer = document.getElementById('t6-quiz-container');
  if (!quizContainer) return;

  quizContainer.innerHTML = quizData.map((item, qIdx) => `
    <div class="quiz-card">
      <div class="quiz-question">${item.q}</div>
      <div class="quiz-options">
        ${item.options.map((opt, oIdx) => `
          <button class="quiz-option" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="t6-quiz-fb-${qIdx}"></div>
    </div>
  `).join('');

  const optionBtns = quizContainer.querySelectorAll('.quiz-option');
  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = parseInt(btn.getAttribute('data-q'));
      const oIdx = parseInt(btn.getAttribute('data-o'));
      const fb = document.getElementById(`t6-quiz-fb-${qIdx}`);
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
