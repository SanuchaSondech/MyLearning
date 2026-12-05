/**
 * Tab 5: Artificial Neural Networks & Backpropagation Interactive Simulator
 */

window.initTab5 = function() {
  initPerceptron2DSimulator();
  initXORMultiLayerDemo();
  initActivationExplorer();
  initFullBackpropTrace();
  initTab5Quiz();
};

// 1. Single Perceptron 2D Trainer
function initPerceptron2DSimulator() {
  const canvas = document.getElementById('t5-perceptron-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const datasets = {
    'AND': [
      { x1: -1, x2: -1, target: -1 },
      { x1: -1, x2:  1, target: -1 },
      { x1:  1, x2: -1, target: -1 },
      { x1:  1, x2:  1, target:  1 }
    ],
    'OR': [
      { x1: -1, x2: -1, target: -1 },
      { x1: -1, x2:  1, target:  1 },
      { x1:  1, x2: -1, target:  1 },
      { x1:  1, x2:  1, target:  1 }
    ],
    'XOR': [
      { x1: -1, x2: -1, target: -1 },
      { x1: -1, x2:  1, target:  1 },
      { x1:  1, x2: -1, target:  1 },
      { x1:  1, x2:  1, target: -1 }
    ]
  };

  let currentProblem = 'AND';
  let w1 = 0.4;
  let w2 = 0.6;
  let bias = -0.2;
  const lr = 0.2;
  let epoch = 0;
  let isTraining = false;
  let animId = null;

  function toCanvasX(x1) {
    return canvas.width / 2 + x1 * 80;
  }
  function toCanvasY(x2) {
    return canvas.height / 2 - x2 * 80;
  }

  function predict(x1, x2) {
    const net = (w1 * x1) + (w2 * x2) + bias;
    return net > 0 ? 1 : -1;
  }

  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.moveTo(0, canvas.height / 2);
    ctx.lineTo(canvas.width, canvas.height / 2);
    ctx.stroke();

    if (Math.abs(w2) > 0.001) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      const xLeft = -2.5;
      const xRight = 2.5;
      const yLeft = (-w1 * xLeft - bias) / w2;
      const yRight = (-w1 * xRight - bias) / w2;
      ctx.moveTo(toCanvasX(xLeft), toCanvasY(yLeft));
      ctx.lineTo(toCanvasX(xRight), toCanvasY(yRight));
      ctx.stroke();
    }

    const data = datasets[currentProblem];
    let errors = 0;

    data.forEach(p => {
      const pred = predict(p.x1, p.x2);
      const isCorrect = pred === p.target;
      if (!isCorrect) errors++;

      const cx = toCanvasX(p.x1);
      const cy = toCanvasY(p.x2);

      ctx.beginPath();
      if (p.target === 1) {
        ctx.fillStyle = '#10b981';
        ctx.arc(cx, cy, 10, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isCorrect ? '#ffffff' : '#ef4444';
        ctx.lineWidth = isCorrect ? 2 : 4;
        ctx.stroke();
      } else {
        ctx.fillStyle = '#ef4444';
        ctx.rect(cx - 8, cy - 8, 16, 16);
        ctx.fill();
        ctx.strokeStyle = isCorrect ? '#ffffff' : '#f59e0b';
        ctx.lineWidth = isCorrect ? 2 : 4;
        ctx.stroke();
      }
    });

    document.getElementById('t5-w1-val').innerText = w1.toFixed(3);
    document.getElementById('t5-w2-val').innerText = w2.toFixed(3);
    document.getElementById('t5-bias-val').innerText = bias.toFixed(3);
    document.getElementById('t5-epoch-val').innerText = epoch;
    document.getElementById('t5-error-val').innerText = errors;

    const statusEl = document.getElementById('t5-train-status');
    const xorHelpBtn = document.getElementById('t5-xor-help-btn');

    if (errors === 0) {
      statusEl.innerHTML = `<span style="color:#10b981; font-weight:700;">✓ ลู่เข้าสมบูรณ์! แยกข้อมูลได้ถูกต้อง 100%</span>`;
      if (xorHelpBtn) xorHelpBtn.style.display = currentProblem === 'XOR' ? 'block' : 'none';
    } else {
      if (currentProblem === 'XOR') {
        statusEl.innerHTML = `<span style="color:#ef4444; font-weight:700;">⚠ XOR เป็น Non-linear Inseparable! เพอร์เซปตรอนเดี่ยวไม่สามารถแยกได้</span>`;
        if (xorHelpBtn) xorHelpBtn.style.display = 'block';
      } else {
        statusEl.innerHTML = `<span style="color:#f59e0b;">กำลังปรับค่าน้ำหนัก... ความผิดพลาด: ${errors} จุด</span>`;
        if (xorHelpBtn) xorHelpBtn.style.display = 'none';
      }
    }
  }

  function trainStep() {
    const data = datasets[currentProblem];
    let hasError = false;

    data.forEach(p => {
      const pred = predict(p.x1, p.x2);
      const err = p.target - pred;
      if (err !== 0) {
        hasError = true;
        w1 += lr * p.target * p.x1;
        w2 += lr * p.target * p.x2;
        bias += lr * p.target * 1;
      }
    });

    epoch++;
    render();
    return hasError;
  }

  document.getElementById('t5-btn-step').addEventListener('click', () => {
    trainStep();
  });

  const runBtn = document.getElementById('t5-btn-run');
  runBtn.addEventListener('click', () => {
    if (!isTraining) {
      isTraining = true;
      runBtn.innerText = 'หยุดการฝึกสอน';
      function loop() {
        const hasErr = trainStep();
        if (hasErr && isTraining && epoch < 80) {
          animId = setTimeout(loop, 120);
        } else {
          isTraining = false;
          runBtn.innerText = 'ฝึกสอนอัตโนมัติ (Auto Run)';
        }
      }
      loop();
    } else {
      isTraining = false;
      clearTimeout(animId);
      runBtn.innerText = 'ฝึกสอนอัตโนมัติ (Auto Run)';
    }
  });

  document.getElementById('t5-btn-reset').addEventListener('click', () => {
    isTraining = false;
    clearTimeout(animId);
    runBtn.innerText = 'ฝึกสอนอัตโนมัติ (Auto Run)';
    w1 = (Math.random() - 0.5);
    w2 = (Math.random() - 0.5);
    bias = (Math.random() - 0.5);
    epoch = 0;
    render();
  });

  document.getElementById('t5-problem-select').addEventListener('change', (e) => {
    currentProblem = e.target.value;
    epoch = 0;
    w1 = (Math.random() - 0.5);
    w2 = (Math.random() - 0.5);
    bias = (Math.random() - 0.5);
    render();
  });

  render();
}

// 2. Multi-layer XOR Network 2-2-1 Demo
function initXORMultiLayerDemo() {
  const container = document.getElementById('t5-xor-multilayer-box');
  if (!container) return;

  container.innerHTML = `
    <div style="background:#090d16; border:1px solid #a855f7; border-radius:8px; padding:1rem;">
      <h4 style="color:#c084fc; font-weight:700; margin-bottom:0.4rem;">🧠 วิธีที่ Multi-Layer Network (MLP) แก้ปัญหา XOR (สไลด์ที่ 20–28)</h4>
      <p style="font-size:0.85rem; color:#94a3b8; margin-bottom:0.75rem;">
        เมื่อเพอร์เซปตรอนเดี่ยวสร้างได้แค่เส้นตรงเส้นเดียว จึงแก้ XOR ไม่ได้ โครงข่ายแบบหลายชั้นจึงเพิ่ม <strong>Hidden Layer (2 นิวรอน)</strong> เพื่อสร้างเส้นแบ่ง 2 เส้น:
      </p>
      <div class="grid-2col-even" style="font-size:0.85rem;">
        <div style="background:rgba(255,255,255,0.03); border:1px solid #334155; padding:0.6rem; border-radius:6px;">
          <strong style="color:#38bdf8;">1. ชั้นซ่อน (Hidden Layer h₁, h₂):</strong>
          <div style="margin-top:0.3rem;">• นิวรอน h₁: ตรวจจับเส้นตรงเส้นที่ 1 (เช่น OR)</div>
          <div>• นิวรอน h₂: ตรวจจับเส้นตรงเส้นที่ 2 (เช่น NAND)</div>
          <div style="color:#10b981; margin-top:0.3rem;">➔ แปลงจากปริภูมิเดิม (x₁, x₂) ไปสู่ปริภูมิใหม่ (h₁, h₂)</div>
        </div>
        <div style="background:rgba(255,255,255,0.03); border:1px solid #334155; padding:0.6rem; border-radius:6px;">
          <strong style="color:#f59e0b;">2. ชั้นส่งออก (Output Layer y):</strong>
          <div style="margin-top:0.3rem;">• นำค่า h₁ และ h₂ มาเชื่อมด้วยฟังก์ชัน AND</div>
          <div>• บนระนาบ (h₁, h₂) จุดข้อมูลกลายเป็น <strong>Linearly Separable</strong> เรียบร้อยแล้ว!</div>
          <div style="color:#38bdf8; margin-top:0.3rem;">➔ แก้ปัญหา XOR ได้ถูกต้อง 100% สมบูรณ์แบบ</div>
        </div>
      </div>
    </div>
  `;

  const xorHelpBtn = document.getElementById('t5-xor-help-btn');
  if (xorHelpBtn) {
    xorHelpBtn.addEventListener('click', () => {
      const isHidden = container.style.display === 'none' || !container.style.display;
      container.style.display = isHidden ? 'block' : 'none';
      xorHelpBtn.innerText = isHidden ? '🔼 ซ่อนคำอธิบายสถาปัตยกรรม MLP' : '💡 ดูวิธีแก้ปัญหา XOR ด้วย Multilayer Perceptron (2-2-1)';
    });
  }
}

// 3. Activation Function Explorer
function initActivationExplorer() {
  const canvas = document.getElementById('t5-act-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const typeSelect = document.getElementById('t5-act-type');

  function renderCurve(type) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const pad = 25;
    const w = canvas.width - pad * 2;
    const h = canvas.height - pad * 2;

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, canvas.height - pad);
    ctx.lineTo(canvas.width - pad, canvas.height - pad);
    ctx.stroke();

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 2.5;
    ctx.beginPath();

    for (let x = 0; x <= w; x++) {
      const net = (x / w) * 12 - 6;
      let val = 0;
      if (type === 'sigmoid') {
        val = 1 / (1 + Math.exp(-net));
      } else if (type === 'step') {
        val = net >= 0 ? 1 : 0;
      } else {
        val = (net + 6) / 12;
      }
      const cy = canvas.height - pad - (val * h);
      if (x === 0) ctx.moveTo(pad + x, cy);
      else ctx.lineTo(pad + x, cy);
    }
    ctx.stroke();
  }

  typeSelect.addEventListener('change', (e) => renderCurve(e.target.value));
  renderCurve('sigmoid');
}

// 4. Full 2-Layer Backpropagation Trace (Output + Hidden)
function initFullBackpropTrace() {
  const calcBtn = document.getElementById('t5-bp-calc-btn');
  const resultBox = document.getElementById('t5-bp-result');

  if (!calcBtn || !resultBox) return;

  calcBtn.addEventListener('click', () => {
    const ok = parseFloat(document.getElementById('t5-bp-ok').value) || 0.2;
    const tk = parseFloat(document.getElementById('t5-bp-tk').value) || 1.0;
    const lr = parseFloat(document.getElementById('t5-bp-lr').value) || 0.1;

    // 1. Output Error Term: delta_k = o_k * (1 - o_k) * (t_k - o_k)
    const delta_k = ok * (1 - ok) * (tk - ok);

    // 2. Hidden Unit calculation (assuming hidden output oh = 0.6, weight w_kh = 0.5)
    const oh = 0.6;
    const w_kh = 0.5;
    const delta_h = oh * (1 - oh) * (w_kh * delta_k);

    resultBox.innerHTML = `
      <div class="math-box" style="margin-top:0.5rem; font-size:0.85rem;">
        <div><strong style="color:#38bdf8;">ขั้นตอนที่ 1: คำนวณ Error Term ของ Output Unit (δ_k)</strong></div>
        <div>δ_k = o_k × (1 - o_k) × (t_k - o_k)</div>
        <div>δ_k = ${ok} × ${(1-ok).toFixed(2)} × ${(tk-ok).toFixed(2)} = <span style="color:#10b981; font-weight:700;">${delta_k.toFixed(4)}</span></div>
        
        <div style="margin-top:0.6rem;"><strong style="color:#a855f7;">ขั้นตอนที่ 2: แพร่กระจาย Error ย้อนกลับสู่ Hidden Unit (δ_h)</strong></div>
        <div>δ_h = o_h × (1 - o_h) × Σ(w_kh × δ_k)</div>
        <div>สมมุติ o_h = 0.6 และ w_kh = 0.5:</div>
        <div>δ_h = 0.6 × (1 - 0.6) × (0.5 × ${delta_k.toFixed(4)}) = <span style="color:#c084fc; font-weight:700;">${delta_h.toFixed(4)}</span></div>
        
        <div style="margin-top:0.6rem;"><strong style="color:#f59e0b;">ขั้นตอนที่ 3: ปรับปรุงค่าน้ำหนักทุกเส้น (Weight Update Rule)</strong></div>
        <div>• เส้นเชื่อม Hidden ➔ Output: Δw_kh = η × δ_k × o_h = ${lr} × ${delta_k.toFixed(4)} × 0.6 = <strong>+${(lr * delta_k * 0.6).toFixed(4)}</strong></div>
        <div>• เส้นเชื่อม Input ➔ Hidden: Δw_hi = η × δ_h × x_i = ${lr} × ${delta_h.toFixed(4)} × x_i</div>
      </div>
    `;
  });
}

// 5. Quick 3-Question Self-Quiz
function initTab5Quiz() {
  const quizData = [
    {
      q: '1. ทำไมแบบจำลอง Perceptron ชั้นเดียวจึงไม่สามารถแก้ปัญหาฟังก์ชัน XOR ได้?',
      options: [
        'เพราะ Perceptron คำนวณได้เฉพาะเลขบวก',
        'เพราะฟังก์ชัน XOR เป็นปัญหาแบบ Linearly Inseparable ที่ไม่สามารถลากเส้นตรงเส้นเดียวแบ่งจุดบวกกับลบออกจากกันได้',
        'เพราะ Perceptron มี Learning rate คงที่',
        'เพราะ XOR ต้องใช้ข้อมูลมากกว่า 100 จุด'
      ],
      ans: 1,
      exp: 'ถูกต้อง! ในระนาบ 2D จุดของ XOR อยู่ทแยงมุมกัน เส้นตรงเส้นเดียวไม่สามารถแยกได้ จำเป็นต้องใช้ Multi-layer network เพื่อสร้างเส้นแบ่ง 2 เส้นขึ้นไป'
    },
    {
      q: '2. จุดเด่นที่สุดทางคณิตศาสตร์ของฟังก์ชัน Sigmoid σ(y) ที่ทำให้ได้รับความนิยมใน Backpropagation คืออะไร?',
      options: [
        'มีค่าสูงสุดอยู่ที่ 100',
        'เป็นฟังก์ชันไม่เชิงเส้นที่หาอนุพันธ์ได้ทุกจุด และสูตรอนุพันธ์คำนวณง่ายมากคือ dσ/dy = σ(y)(1 - σ(y))',
        'สามารถคำนวณได้โดยไม่ต้องใช้เครื่องคิดเลข',
        'ทำให้ค่าน้ำหนักไม่เกิดการ Overfitting'
      ],
      ans: 1,
      exp: 'ถูกต้อง! ความงดงามของ Sigmoid คืออนุพันธ์ของมันสามารถคำนวณย้อนกลับจากค่าผลลัพธ์ของฟังก์ชันได้ทันที dσ/dy = σ(1 - σ) ช่วยลดเวลาประมวลผลได้อย่างมหาศาล'
    },
    {
      q: '3. การเพิ่มพจน์โมเมนตัม (Momentum α) ในขั้นตอนวิธี Backpropagation มีประโยชน์หลักเพื่ออะไร?',
      options: [
        'เพื่อทำให้จำนวน Hidden units ลดลง',
        'เพื่อช่วยให้การปรับค่าน้ำหนักข้ามหลุมจุดต่ำสุดเฉพาะที่ (Local Minima) ตื้นๆ และลู่เข้าสู่จุดต่ำสุดเร็วขึ้นในบริเวณที่ราบเรียบ',
        'เพื่อเปลี่ยนฟังก์ชัน Sigmoid ให้เป็น Step function',
        'เพื่อคำนวณ Error term โดยไม่ต้องใช้ Target'
      ],
      ans: 1,
      exp: 'ถูกต้อง! สูตร Δw(t) = ηδx + αΔw(t-1) จะนำแรงส่งจากการปรับน้ำหนักในรอบก่อนหน้ามาเสริม ช่วยให้กระโดดข้ามหลุม Local Minima ตื้นๆ และลดการแกว่งซิกแซก'
    }
  ];

  const quizContainer = document.getElementById('t5-quiz-container');
  if (!quizContainer) return;

  quizContainer.innerHTML = quizData.map((item, qIdx) => `
    <div class="quiz-card">
      <div class="quiz-question">${item.q}</div>
      <div class="quiz-options">
        ${item.options.map((opt, oIdx) => `
          <button class="quiz-option" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="t5-quiz-fb-${qIdx}"></div>
    </div>
  `).join('');

  const optionBtns = quizContainer.querySelectorAll('.quiz-option');
  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = parseInt(btn.getAttribute('data-q'));
      const oIdx = parseInt(btn.getAttribute('data-o'));
      const fb = document.getElementById(`t5-quiz-fb-${qIdx}`);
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
