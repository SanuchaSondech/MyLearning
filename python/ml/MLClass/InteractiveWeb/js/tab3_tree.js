/**
 * Tab 3: Decision Trees (ID3 & C4.5) Interactive Explorer
 */

window.initTab3 = function() {
  initEntropyCalculator();
  initID3DatasetAnalyzer();
  initGainStepCalculator();
  initOverfittingSimulator();
  initThresholdExplorer();
  initTab3Quiz();
};

// 1. Interactive Entropy Calculator
function initEntropyCalculator() {
  const posInput = document.getElementById('t3-pos-count');
  const negInput = document.getElementById('t3-neg-count');
  const posValEl = document.getElementById('t3-pos-val');
  const negValEl = document.getElementById('t3-neg-val');
  const entropyValEl = document.getElementById('t3-entropy-val');
  const calcEquationEl = document.getElementById('t3-entropy-equation');
  const canvas = document.getElementById('t3-entropy-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function calculateEntropy(pos, neg) {
    const total = pos + neg;
    if (total === 0 || pos === 0 || neg === 0) return 0;
    const pPos = pos / total;
    const pNeg = neg / total;
    return -(pPos * Math.log2(pPos)) - (pNeg * Math.log2(pNeg));
  }

  function drawEntropyCurve(currentPPos) {
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    const pad = 30;
    const chartW = width - pad * 2;
    const chartH = height - pad * 2;

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, height - pad);
    ctx.lineTo(width - pad, height - pad);
    ctx.stroke();

    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px var(--font-family)';
    ctx.fillText('0', pad - 12, height - pad + 15);
    ctx.fillText('0.5', pad + chartW / 2 - 8, height - pad + 15);
    ctx.fillText('1.0 (p+)', width - pad - 15, height - pad + 15);
    ctx.fillText('1.0', pad - 24, pad + 10);

    ctx.strokeStyle = '#38bdf8';
    ctx.lineWidth = 3;
    ctx.beginPath();

    for (let x = 0; x <= chartW; x++) {
      const p = x / chartW;
      let ent = 0;
      if (p > 0 && p < 1) {
        ent = -(p * Math.log2(p)) - ((1 - p) * Math.log2(1 - p));
      }
      const canvasY = height - pad - (ent * chartH);
      if (x === 0) ctx.moveTo(pad + x, canvasY);
      else ctx.lineTo(pad + x, canvasY);
    }
    ctx.stroke();

    const currentX = pad + (currentPPos * chartW);
    let currentEnt = 0;
    if (currentPPos > 0 && currentPPos < 1) {
      currentEnt = -(currentPPos * Math.log2(currentPPos)) - ((1 - currentPPos) * Math.log2(1 - currentPPos));
    }
    const currentY = height - pad - (currentEnt * chartH);

    ctx.fillStyle = '#ef4444';
    ctx.beginPath();
    ctx.arc(currentX, currentY, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  function update() {
    const pos = parseInt(posInput.value) || 0;
    const neg = parseInt(negInput.value) || 0;
    posValEl.innerText = pos;
    negValEl.innerText = neg;

    const total = pos + neg;
    const pPos = total > 0 ? pos / total : 0;
    const pNeg = total > 0 ? neg / total : 0;
    const entropy = calculateEntropy(pos, neg);

    entropyValEl.innerText = entropy.toFixed(3);

    if (total === 0) {
      calcEquationEl.innerText = 'โปรดระบุจำนวนข้อมูลอย่างน้อย 1 ตัวอย่าง';
    } else if (pos === 0 || neg === 0) {
      calcEquationEl.innerText = `ข้อมูลมีความบริสุทธิ์สมบูรณ์ (คลาสเดี่ยว 100%) → Entropy = 0.000 bits`;
    } else {
      calcEquationEl.innerText = `Entropy = - (${pos}/${total}) log₂(${pPos.toFixed(2)}) - (${neg}/${total}) log₂(${pNeg.toFixed(2)}) = ${entropy.toFixed(3)} bits`;
    }

    drawEntropyCurve(pPos);
  }

  posInput.addEventListener('input', update);
  negInput.addEventListener('input', update);
  update();
}

// 2. Step-by-Step Information Gain Calculator
function initGainStepCalculator() {
  const attrSelect = document.getElementById('t3-gain-attr-select');
  const resultBox = document.getElementById('t3-gain-step-result');
  if (!attrSelect || !resultBox) return;

  const gainDetails = {
    'outlook': {
      title: 'Outlook (สภาพอากาศ): 3 ค่า',
      subsets: [
        'Sunny (5 วัน: 2+, 3-): Entropy = -(2/5)log₂(2/5) - (3/5)log₂(3/5) = 0.971',
        'Overcast (4 วัน: 4+, 0-): คลาสบริสุทธิ์ 100% ➔ Entropy = 0.000',
        'Rain (5 วัน: 3+, 2-): Entropy = -(3/5)log₂(3/5) - (2/5)log₂(2/5) = 0.971'
      ],
      calc: 'Gain(S, Outlook) = 0.940 - [ (5/14)(0.971) + (4/14)(0) + (5/14)(0.971) ]',
      eval: 'Gain(S, Outlook) = 0.940 - 0.694 = <strong>0.246</strong> (สูงสุด! ชนะเลิศ)'
    },
    'humidity': {
      title: 'Humidity (ความชื้น): 2 ค่า',
      subsets: [
        'High (7 วัน: 3+, 4-): Entropy = 0.985',
        'Normal (7 วัน: 6+, 1-): Entropy = 0.592'
      ],
      calc: 'Gain(S, Humidity) = 0.940 - [ (7/14)(0.985) + (7/14)(0.592) ]',
      eval: 'Gain(S, Humidity) = 0.940 - 0.789 = <strong>0.151</strong>'
    },
    'wind': {
      title: 'Wind (แรงลม): 2 ค่า',
      subsets: [
        'Weak (8 วัน: 6+, 2-): Entropy = 0.811',
        'Strong (6 วัน: 3+, 3-): ปนกันครึ่งต่อครึ่ง ➔ Entropy = 1.000'
      ],
      calc: 'Gain(S, Wind) = 0.940 - [ (8/14)(0.811) + (6/14)(1.000) ]',
      eval: 'Gain(S, Wind) = 0.940 - 0.892 = <strong>0.048</strong>'
    },
    'temp': {
      title: 'Temperature (อุณหภูมิ): 3 ค่า',
      subsets: [
        'Hot (4 วัน: 2+, 2-): Entropy = 1.000',
        'Mild (6 วัน: 4+, 2-): Entropy = 0.918',
        'Cool (4 วัน: 3+, 1-): Entropy = 0.811'
      ],
      calc: 'Gain(S, Temp) = 0.940 - [ (4/14)(1.0) + (6/14)(0.918) + (4/14)(0.811) ]',
      eval: 'Gain(S, Temp) = 0.940 - 0.911 = <strong>0.029</strong> (ต่ำสุด)'
    }
  };

  // Support both full names, abbreviations, and lowercase
  gainDetails['temperature'] = gainDetails['temp'];
  gainDetails['outlook'] = gainDetails['outlook'];
  gainDetails['humidity'] = gainDetails['humidity'];
  gainDetails['wind'] = gainDetails['wind'];

  function update() {
    const rawVal = (attrSelect.value || '').trim().toLowerCase();
    const data = gainDetails[rawVal] || gainDetails['outlook'];
    if (!data) return;

    resultBox.innerHTML = `
      <div style="font-weight:700; color:#38bdf8; margin-bottom:0.35rem;">${data.title}</div>
      <div style="font-size:0.8rem; color:#94a3b8; display:flex; flex-direction:column; gap:0.2rem;">
        ${data.subsets.map(s => `<div>• ${s}</div>`).join('')}
      </div>
      <div class="math-box" style="margin-top:0.5rem; font-size:0.85rem;">
        <div>${data.calc}</div>
        <div style="color:#10b981; margin-top:0.25rem;">${data.eval}</div>
      </div>
    `;
  }

  attrSelect.addEventListener('change', update);
  update();
}

// 3. ID3 PlayTennis Analyzer
function initID3DatasetAnalyzer() {
  const gains = [
    { attr: 'Outlook (สภาพอากาศ)', gain: 0.246, color: '#10b981', desc: 'สูงสุด! เลือกเป็น Root Node' },
    { attr: 'Humidity (ความชื้น)', gain: 0.151, color: '#38bdf8', desc: 'รองชนะเลิศ' },
    { attr: 'Wind (แรงลม)', gain: 0.048, color: '#f59e0b', desc: 'ลำดับที่ 3' },
    { attr: 'Temperature (อุณหภูมิ)', gain: 0.029, color: '#94a3b8', desc: 'ต่ำที่สุด' }
  ];

  const barContainer = document.getElementById('t3-gain-bars');
  if (barContainer) {
    barContainer.innerHTML = gains.map(g => `
      <div style="margin-bottom:0.75rem;">
        <div style="display:flex; justify-content:space-between; font-size:0.85rem; margin-bottom:0.25rem;">
          <strong style="color:${g.color};">${g.attr}</strong>
          <span>Gain = <strong>${g.gain}</strong> (${g.desc})</span>
        </div>
        <div style="background:#090d16; height:18px; border-radius:9999px; overflow:hidden; border:1px solid #334155;">
          <div style="background:${g.color}; width:${(g.gain / 0.26) * 100}%; height:100%; border-radius:9999px;"></div>
        </div>
      </div>
    `).join('');
  }

  const treeNodes = document.querySelectorAll('.tree-node-interactive');
  const treeDetailBox = document.getElementById('t3-tree-node-detail');

  const nodeDetails = {
    'root': 'โหนดราก Outlook แบ่งข้อมูล 14 ตัวอย่าง: Overcast (4 ตัวอย่างบริสุทธิ์ ➔ Yes 100%), Sunny (5 ตัวอย่าง), Rain (5 ตัวอย่าง)',
    'overcast': 'กิ่ง Overcast ได้ข้อมูล Yes 100% (4+, 0-) มี Entropy = 0 จบเป็นโหนดใบ Yes ทันที!',
    'sunny': 'กิ่ง Sunny มีข้อมูล 5 ตัวอย่าง (2+, 3-) คำนวณ Gain พบว่า Humidity ชนะเลิศ (Gain = 0.970 ➔ High: No, Normal: Yes)',
    'rain': 'กิ่ง Rain มีข้อมูล 5 ตัวอย่าง (3+, 2-) คำนวณ Gain พบว่า Wind ชนะเลิศ (Gain = 0.970 ➔ Strong: No, Weak: Yes)'
  };

  treeNodes.forEach(node => {
    node.addEventListener('click', () => {
      treeNodes.forEach(n => n.style.borderColor = '#334155');
      node.style.borderColor = '#38bdf8';
      const key = node.getAttribute('data-node');
      if (treeDetailBox && nodeDetails[key]) {
        treeDetailBox.innerText = nodeDetails[key];
      }
    });
  });
}

// 4. Overfitting & Reduced-Error Pruning Simulator
function initOverfittingSimulator() {
  const canvas = document.getElementById('t3-overfit-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const pruneBtn = document.getElementById('t3-btn-prune');
  const statusEl = document.getElementById('t3-prune-status');

  let isPruned = false;

  function drawCurves() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const pad = 35;
    const w = canvas.width - pad * 2;
    const h = canvas.height - pad * 2;

    // Axes
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(pad, pad);
    ctx.lineTo(pad, canvas.height - pad);
    ctx.lineTo(canvas.width - pad, canvas.height - pad);
    ctx.stroke();

    // Labels
    ctx.fillStyle = '#94a3b8';
    ctx.font = '10px var(--font-family)';
    ctx.fillText('0', pad - 12, canvas.height - pad + 12);
    ctx.fillText('ขนาดต้นไม้ (จำนวนโหนด / ความลึก)', canvas.width / 2 - 60, canvas.height - pad + 25);
    ctx.fillText('100% Accuracy', pad - 30, pad - 8);

    // 1. Train Accuracy (Green: always increases to 100%)
    ctx.strokeStyle = '#10b981';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pad, canvas.height - pad - 20);
    ctx.bezierCurveTo(pad + w * 0.3, canvas.height - pad - 80, pad + w * 0.6, pad + 20, pad + w, pad + 5);
    ctx.stroke();

    // 2. Test Accuracy (Orange: peaks and drops down if overfitted)
    ctx.strokeStyle = '#f59e0b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(pad, canvas.height - pad - 30);
    const peakX = pad + w * 0.45;
    const peakY = pad + 35;

    ctx.quadraticCurveTo(peakX, peakY - 15, isPruned ? peakX : pad + w, isPruned ? peakY : canvas.height - pad - 50);
    ctx.stroke();

    // Markers
    ctx.fillStyle = '#10b981';
    ctx.fillText('Train Acc (100%)', pad + w - 85, pad + 15);
    ctx.fillStyle = '#f59e0b';
    if (isPruned) {
      ctx.fillText('Optimal Size (Pruned)', peakX - 45, peakY - 10);
      ctx.beginPath();
      ctx.arc(peakX, peakY, 5, 0, Math.PI * 2);
      ctx.fillStyle = '#38bdf8';
      ctx.fill();
    } else {
      ctx.fillText('Test Acc (Overfitting!)', pad + w - 105, canvas.height - pad - 40);
    }
  }

  pruneBtn.addEventListener('click', () => {
    isPruned = !isPruned;
    pruneBtn.innerText = isPruned ? 'ยกเลิกการ Prune (ดูต้นไม้เต็ม)' : 'ตัดแต่งกิ่ง (Reduced-Error Pruning)';
    statusEl.innerHTML = isPruned ? 
      `<span style="color:#10b981; font-weight:700;">✓ Pruned สำเร็จ! ตัดกิ่งที่ไม่ช่วยเพิ่ม Test Accuracy ออก ทำให้ต้นไม้กะทัดรัดและทำนายข้อมูลใหม่ได้ดีที่สุด</span>` : 
      `<span style="color:#ef4444;">ต้นไม้มีขนาดใหญ่เกินไป จำลอง Noise จนเกิด Overfitting (Train สูง แต่ Test ตก)</span>`;
    drawCurves();
  });

  drawCurves();
}

// 5. Continuous Attribute Threshold Explorer
function initThresholdExplorer() {
  const slider = document.getElementById('t3-threshold-slider');
  const valDisplay = document.getElementById('t3-thresh-val');
  const evalDisplay = document.getElementById('t3-thresh-eval');

  if (!slider) return;

  function evaluateThreshold() {
    const thresh = parseFloat(slider.value);
    valDisplay.innerText = `${thresh}°C`;

    if (thresh === 54) {
      evalDisplay.innerHTML = `<span style="color:#10b981; font-weight:700;">จุดตัดเหมาะสมที่ 1 (54°C):</span> แบ่งระหว่าง 48°C (No) กับ 60°C (Yes) มีการเปลี่ยนคลาสจริง ลด Entropy ได้สูง`;
    } else if (thresh === 85) {
      evalDisplay.innerHTML = `<span style="color:#10b981; font-weight:700;">จุดตัดเหมาะสมที่ 2 (85°C):</span> แบ่งระหว่าง 80°C (Yes) กับ 90°C (No) มีการเปลี่ยนคลาสจริง`;
    } else {
      evalDisplay.innerHTML = `จุดตัดที่เลือก (${thresh}°C): จุดตัดที่ดีที่สุดตามทฤษฎีของ Fayyad ต้องอยู่กึ่งกลางระหว่างจุดที่มีการสลับคลาสพอดี (เช่น 54°C หรือ 85°C)`;
    }
  }

  slider.addEventListener('input', evaluateThreshold);
  evaluateThreshold();
}

// 6. Quick 3-Question Self-Quiz
function initTab3Quiz() {
  const quizData = [
    {
      q: '1. หากข้อมูลกลุ่มหนึ่งมีตัวอย่างบวก 50% และตัวอย่างลบ 50% ค่า Entropy จะมีค่าเท่าใด?',
      options: ['0.000 bits', '0.500 bits', '1.000 bits (สูงสุด)', 'อนันต์ (Infinity)'],
      ans: 2,
      exp: 'ถูกต้อง! เมื่อข้อมูลปะปนกันอย่างละครึ่ง จะมีความไม่แน่นอนสูงสุด ส่งผลให้ Entropy = -0.5 log₂(0.5) - 0.5 log₂(0.5) = 1.000 bits'
    },
    {
      q: '2. ทำไม C4.5 จึงต้องพัฒนา Gain Ratio ขึ้นมาแทนที่ Information Gain ของ ID3?',
      options: [
        'เพื่อทำให้ต้นไม้มีความลึกมากขึ้น',
        'เพราะ Information Gain ลำเอียงเลือกคุณลักษณะที่มีค่าไม่ซ้ำจำนวนมาก (เช่น วันที่ หรือ รหัสนักศึกษา) ซึ่งแตกกิ่งย่อยแล้วบริสุทธิ์แต่ไม่มีประโยชน์ในการทำนาย',
        'เพราะ ID3 คำนวณช้าเกินไป',
        'เพื่อตัดแต่งกิ่งโดยไม่ต้องใช้ข้อมูล Validation Set'
      ],
      ans: 1,
      exp: 'ถูกต้อง! คุณลักษณะที่มีค่าไม่ซ้ำเยอะ เช่น Date หรือ Student ID จะทำให้ Information Gain สูงลิ่วเสมอ C4.5 จึงนำ SplitInformation มาเป็นตัวหารเพื่อลงโทษการแตกกิ่งกว้างเกินไป'
    },
    {
      q: '3. นิยามอย่างเป็นทางการของปัญหา Overfitting ใน Decision Tree คือข้อใด?',
      options: [
        'ต้นไม้จำแนกข้อมูลทดสอบ (Test) ถูกต้อง 100% เสมอ',
        'โมเดลมีความคลาดเคลื่อนบนข้อมูลฝึกฝน (Train Error) ต่ำกว่า แต่มีความคลาดเคลื่อนบนข้อมูลทดสอบจริง (Test Error) สูงกว่าโมเดลอื่นที่เรียบง่ายกว่า',
        'การที่ต้นไม้มีโหนดใบน้อยเกินไป',
        'การที่ต้นไม้ไม่สามารถเรียนรู้ฟังก์ชันบูลีนได้'
      ],
      ans: 1,
      exp: 'ถูกต้อง! Overfitting คือสภาวะที่ error_train(h) < error_train(h\') แต่ error_test(h) > error_test(h\') คือโมเดลท่องจำข้อมูลฝึกฝนมากเกินไปจนทายข้อมูลใหม่ได้แย่ลง'
    }
  ];

  const quizContainer = document.getElementById('t3-quiz-container');
  if (!quizContainer) return;

  quizContainer.innerHTML = quizData.map((item, qIdx) => `
    <div class="quiz-card">
      <div class="quiz-question">${item.q}</div>
      <div class="quiz-options">
        ${item.options.map((opt, oIdx) => `
          <button class="quiz-option" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="t3-quiz-fb-${qIdx}"></div>
    </div>
  `).join('');

  const optionBtns = quizContainer.querySelectorAll('.quiz-option');
  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = parseInt(btn.getAttribute('data-q'));
      const oIdx = parseInt(btn.getAttribute('data-o'));
      const fb = document.getElementById(`t3-quiz-fb-${qIdx}`);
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
