/**
 * Tab 2: Concept Learning & Candidate-Elimination Interactive Simulator
 */

window.initTab2 = function() {
  initHypothesisSpaceCalc();
  initCandidateEliminationTrace();
  initInstanceTester();
  initTab2Quiz();
};

// 1. Interactive Hypothesis Space Size Calculator (Slides 8-10)
function initHypothesisSpaceCalc() {
  const calcBox = document.getElementById('t2-space-calc-result');
  if (!calcBox) return;

  function update() {
    // 6 attributes from PlayTennis / EnjoySport:
    // Sky: 3, Temp: 2, Humid: 2, Wind: 2, Water: 2, Forecast: 2
    const instances = 3 * 2 * 2 * 2 * 2 * 2; // 96
    const syntax = (3 + 2) * (2 + 2) * (2 + 2) * (2 + 2) * (2 + 2) * (2 + 2); // 5 * 4^5 = 5120
    const semantic = 1 + (3 + 1) * Math.pow(2 + 1, 5); // 1 + 4 * 243 = 973

    calcBox.innerHTML = `
      <div class="grid-4col" style="gap:0.75rem;">
        <div style="background:#090d16; border:1px solid #334155; border-radius:6px; padding:0.6rem; text-align:center;">
          <div style="font-size:0.75rem; color:#94a3b8;">1. จำนวน Instances ทั้งหมด</div>
          <div style="font-size:1.3rem; font-weight:700; color:#38bdf8; margin-top:0.2rem;">${instances}</div>
          <div style="font-size:0.7rem; color:#64748b;">3 × 2 × 2 × 2 × 2 × 2</div>
        </div>
        <div style="background:#090d16; border:1px solid #334155; border-radius:6px; padding:0.6rem; text-align:center;">
          <div style="font-size:0.75rem; color:#94a3b8;">2. มโนทัศน์ที่เป็นไปได้ (Concepts)</div>
          <div style="font-size:1.3rem; font-weight:700; color:#ef4444; margin-top:0.2rem;">2⁹⁶</div>
          <div style="font-size:0.7rem; color:#64748b;">≈ 7.9 × 10²⁸ แบบ</div>
        </div>
        <div style="background:#090d16; border:1px solid #334155; border-radius:6px; padding:0.6rem; text-align:center;">
          <div style="font-size:0.75rem; color:#94a3b8;">3. ต่างกันเชิงไวยากรณ์ (Syntax)</div>
          <div style="font-size:1.3rem; font-weight:700; color:#f59e0b; margin-top:0.2rem;">${syntax.toLocaleString()}</div>
          <div style="font-size:0.7rem; color:#64748b;">(3+2) × (2+2)⁵ (รวม ? และ Ø)</div>
        </div>
        <div style="background:#090d16; border:1px solid #334155; border-radius:6px; padding:0.6rem; text-align:center;">
          <div style="font-size:0.75rem; color:#94a3b8;">4. ต่างกันเชิงความหมาย (Semantics)</div>
          <div style="font-size:1.3rem; font-weight:700; color:#10b981; margin-top:0.2rem;">${semantic}</div>
          <div style="font-size:0.7rem; color:#64748b;">1 + 4 × 3⁵ (ยุบ Ø เหลือ 1)</div>
        </div>
      </div>
    `;
  }

  update();
}

// 2. Candidate Elimination Step Tracer
function initCandidateEliminationTrace() {
  const traces = [
    {
      step: 0,
      title: 'ขั้นตอนที่ 0: กำหนดขอบเขตเริ่มต้น (Initialization)',
      incoming: 'ยังไม่มีข้อมูลนำเข้า',
      incomingType: 'neutral',
      sSet: ['⟨ Ø, Ø, Ø, Ø, Ø, Ø ⟩'],
      gSet: ['⟨ ?, ?, ?, ?, ?, ? ⟩'],
      middleSet: [],
      explanation: 'เริ่มต้นด้วยขอบเขตเฉพาะเจาะจงที่สุด S₀ (เซตว่าง ปฏิเสธทุกกรณี) และขอบเขตทั่วไปที่สุด G₀ (ยอมรับทุกกรณี)',
      action: 'เตรียมรับข้อมูลฝึกฝนชุดแรก'
    },
    {
      step: 1,
      title: 'ขั้นตอนที่ 1: รับตัวอย่างบวก x₁ (+)',
      incoming: 'x₁ = ⟨ Sunny, Warm, Normal, Strong, Warm, Same ⟩ (+)',
      incomingType: 'pos',
      sSet: ['⟨ Sunny, Warm, Normal, Strong, Warm, Same ⟩'],
      gSet: ['⟨ ?, ?, ?, ?, ?, ? ⟩'],
      middleSet: [],
      explanation: 'เมื่อเจอตัวอย่างบวก ขอบเขต S ต้องขยายตัวให้ครอบคลุม x₁ ส่วน G₀ ครอบคลุม x₁ อยู่แล้วจึงไม่ต้องปรับ',
      action: 'S₀ ขยายจาก Ø กลายเป็นค่าของ x₁'
    },
    {
      step: 2,
      title: 'ขั้นตอนที่ 2: รับตัวอย่างบวก x₂ (+)',
      incoming: 'x₂ = ⟨ Sunny, Warm, High, Strong, Warm, Same ⟩ (+)',
      incomingType: 'pos',
      sSet: ['⟨ Sunny, Warm, ?, Strong, Warm, Same ⟩'],
      gSet: ['⟨ ?, ?, ?, ?, ?, ? ⟩'],
      middleSet: [],
      explanation: 'เปรียบเทียบ S₁ กับ x₂ พบว่า Humidity ต่างกัน (Normal vs High) จึงเปลี่ยนช่อง Humidity เป็น ? ส่วน G₂ ยังคงเดิม',
      action: 'S₂ ปรับ Humidity กลายเป็น ?'
    },
    {
      step: 3,
      title: 'ขั้นตอนที่ 3: รับตัวอย่างลบ x₃ (-)',
      incoming: 'x₃ = ⟨ Rainy, Cold, High, Strong, Warm, Change ⟩ (-)',
      incomingType: 'neg',
      sSet: ['⟨ Sunny, Warm, ?, Strong, Warm, Same ⟩'],
      gSet: [
        '⟨ Sunny, ?, ?, ?, ?, ? ⟩',
        '⟨ ?, Warm, ?, ?, ?, ? ⟩',
        '⟨ ?, ?, ?, ?, ?, Same ⟩'
      ],
      middleSet: [],
      explanation: 'เมื่อเจอตัวอย่างลบ S₃ คงเดิม แต่ G₃ ต้องแตกตัวให้เจาะจงขึ้นเพื่อคัด x₃ ออก โดยคงความสอดคล้องกับ S₂',
      action: 'G₃ แยกออกเป็น 3 สมมติฐานที่ระบุ Sunny, Warm, และ Same'
    },
    {
      step: 4,
      title: 'ขั้นตอนที่ 4: รับตัวอย่างบวก x₄ (+)',
      incoming: 'x₄ = ⟨ Sunny, Warm, High, Strong, Cool, Change ⟩ (+)',
      incomingType: 'pos',
      sSet: ['⟨ Sunny, Warm, ?, Strong, ?, ? ⟩'],
      gSet: [
        '⟨ Sunny, ?, ?, ?, ?, ? ⟩',
        '⟨ ?, Warm, ?, ?, ?, ? ⟩'
      ],
      middleSet: [
        '⟨ Sunny, ?, ?, Strong, ?, ? ⟩',
        '⟨ Sunny, Warm, ?, ?, ?, ? ⟩',
        '⟨ ?, Warm, ?, Strong, ?, ? ⟩'
      ],
      explanation: '• S₄ ขยาย Water และ Forecast กลายเป็น ?\n• G₄ ตัด ⟨ ?, ?, ?, ?, ?, Same ⟩ ทิ้งเพราะไม่ครอบคลุม x₄\n• เกิดสมมติฐานกึ่งกลาง 3 ตัว ที่มี 2 เงื่อนไข (หยิบ 2 ใน 3 จาก Sunny, Warm, Strong)',
      action: 'Version Space ลู่เข้าสู่พื้นที่ขอบเขตที่สมบูรณ์!'
    }
  ];

  let currentStep = 0;
  const stepTitle = document.getElementById('t2-step-title');
  const incomingBox = document.getElementById('t2-incoming-box');
  const sBox = document.getElementById('t2-s-box');
  const gBox = document.getElementById('t2-g-box');
  const middleContainer = document.getElementById('t2-middle-container');
  const middleBox = document.getElementById('t2-middle-box');
  const explainBox = document.getElementById('t2-explain-box');

  if (!stepTitle) return;

  function render(idx) {
    const data = traces[idx];
    stepTitle.innerText = data.title;
    
    const badgeColor = data.incomingType === 'pos' ? '#10b981' : (data.incomingType === 'neg' ? '#ef4444' : '#94a3b8');
    incomingBox.innerHTML = `<span style="display:inline-block; padding:0.25rem 0.6rem; border-radius:4px; background:${badgeColor}22; color:${badgeColor}; font-weight:700;">${data.incoming}</span>`;

    sBox.innerHTML = data.sSet.map(s => `<div class="math-box" style="margin-bottom:0.35rem; color:#a855f7; border-color:#a855f7;">${s}</div>`).join('');
    gBox.innerHTML = data.gSet.map(g => `<div class="math-box" style="margin-bottom:0.35rem; color:#38bdf8;">${g}</div>`).join('');

    if (data.middleSet.length > 0) {
      middleContainer.style.display = 'block';
      middleBox.innerHTML = data.middleSet.map((m, i) => `
        <div class="math-box" style="margin-bottom:0.35rem; color:#10b981; border-color:#10b981;">
          <strong>คู่ที่ ${i+1}:</strong> ${m}
        </div>
      `).join('');
    } else {
      middleContainer.style.display = 'none';
      middleBox.innerHTML = '';
    }

    explainBox.innerText = data.explanation;
  }

  document.getElementById('t2-btn-next').addEventListener('click', () => {
    if (currentStep < traces.length - 1) {
      currentStep++;
      render(currentStep);
    }
  });

  document.getElementById('t2-btn-prev').addEventListener('click', () => {
    if (currentStep > 0) {
      currentStep--;
      render(currentStep);
    }
  });

  document.getElementById('t2-btn-reset').addEventListener('click', () => {
    currentStep = 0;
    render(currentStep);
  });

  render(0);
}

// 3. Instance Tester for Final Version Space
function initInstanceTester() {
  const skySelect = document.getElementById('t2-test-sky');
  const tempSelect = document.getElementById('t2-test-temp');
  const humidSelect = document.getElementById('t2-test-humid');
  const windSelect = document.getElementById('t2-test-wind');
  const waterSelect = document.getElementById('t2-test-water');
  const forecastSelect = document.getElementById('t2-test-forecast');
  const resultBox = document.getElementById('t2-test-result');
  const voteDetailBox = document.getElementById('t2-test-votes');

  if (!skySelect) return;

  const vsHypotheses = [
    { name: 'S₄ (เฉพาะเจาะจงสุด: 3 เงื่อนไข)', h: ['Sunny', 'Warm', '?', 'Strong', '?', '?'] },
    { name: 'กึ่งกลาง 1 (Sunny + Strong: 2 เงื่อนไข)', h: ['Sunny', '?', '?', 'Strong', '?', '?'] },
    { name: 'กึ่งกลาง 2 (Sunny + Warm: 2 เงื่อนไข)', h: ['Sunny', 'Warm', '?', '?', '?', '?'] },
    { name: 'กึ่งกลาง 3 (Warm + Strong: 2 เงื่อนไข)', h: ['?', 'Warm', '?', 'Strong', '?', '?'] },
    { name: 'G₄₁ (Sunny เท่านั้น: 1 เงื่อนไข)', h: ['Sunny', '?', '?', '?', '?', '?'] },
    { name: 'G₄₂ (Warm เท่านั้น: 1 เงื่อนไข)', h: ['?', 'Warm', '?', '?', '?', '?'] }
  ];

  function evaluate() {
    const instance = [
      skySelect.value,
      tempSelect.value,
      humidSelect.value,
      windSelect.value,
      waterSelect.value,
      forecastSelect.value
    ];

    let yesVotes = 0;
    let votesHtml = '';

    vsHypotheses.forEach(hyp => {
      let match = true;
      for (let i = 0; i < 6; i++) {
        if (hyp.h[i] !== '?' && hyp.h[i] !== instance[i]) {
          match = false;
          break;
        }
      }

      if (match) yesVotes++;
      votesHtml += `
        <div style="display:flex; justify-content:space-between; padding:0.25rem 0; font-size:0.8rem; border-bottom:1px solid rgba(255,255,255,0.05);">
          <span>${hyp.name}</span>
          <span style="color:${match ? '#10b981' : '#ef4444'}; font-weight:700;">${match ? '✓ Yes (+)' : '✗ No (-)'}</span>
        </div>
      `;
    });

    voteDetailBox.innerHTML = votesHtml;

    if (yesVotes === 6) {
      resultBox.innerHTML = `
        <div style="background:rgba(16,185,129,0.15); border:1px solid #10b981; border-radius:6px; padding:0.75rem; text-align:center;">
          <h3 style="color:#10b981; font-weight:700;">ทำนายผล: YES (เล่นกีฬาแน่นอน) 🎾</h3>
          <p style="font-size:0.85rem; color:#94a3b8; margin-top:0.2rem;">สมมติฐานทั้ง 6 ตัวใน Version Space โหวตเป็นบวกเป็นเอกฉันท์ (6/6 เสียง)</p>
        </div>
      `;
    } else if (yesVotes === 0) {
      resultBox.innerHTML = `
        <div style="background:rgba(239,68,68,0.15); border:1px solid #ef4444; border-radius:6px; padding:0.75rem; text-align:center;">
          <h3 style="color:#ef4444; font-weight:700;">ทำนายผล: NO (ไม่ไปเล่นแน่นอน) 🚫</h3>
          <p style="font-size:0.85rem; color:#94a3b8; margin-top:0.2rem;">สมมติฐานทุกตัวโหวตเป็นลบ 0/6 เสียง ไม่สอดคล้องกับขอบเขต</p>
        </div>
      `;
    } else {
      resultBox.innerHTML = `
        <div style="background:rgba(245,158,11,0.15); border:1px solid #f59e0b; border-radius:6px; padding:0.75rem; text-align:center;">
          <h3 style="color:#f59e0b; font-weight:700;">ทำนายผล: UNCERTAIN (ไม่สามารถสรุปได้) ❓</h3>
          <p style="font-size:0.85rem; color:#94a3b8; margin-top:0.2rem;">มีเสียงแตก (${yesVotes} เสียง Yes, ${6 - yesVotes} เสียง No) ต้องเก็บข้อมูลฝึกฝนเพิ่มเติมเพื่อบีบ Version Space ให้แคบลง</p>
        </div>
      `;
    }
  }

  [skySelect, tempSelect, humidSelect, windSelect, waterSelect, forecastSelect].forEach(el => {
    el.addEventListener('change', evaluate);
  });

  evaluate();
}

// 4. Quick 3-Question Self-Quiz
function initTab2Quiz() {
  const quizData = [
    {
      q: '1. ทำไมตอนนับสมมติฐานที่ต่างกันเชิงความหมาย (Semantically Distinct) จึงยุบเหลือ 973 แบบ?',
      options: [
        'เพราะตัดสมมติฐานที่มีเครื่องหมาย ? ทิ้งทั้งหมด',
        'เพราะสมมติฐานที่มีเครื่องหมาย Ø แม้แต่ช่องเดียว ล้วนทำนายเป็น False (Negative) ทุกกรณีเหมือนกันทั้งหมด',
        'เพราะระบบตัดข้อมูลตัวอย่างลบออกไปจากการคำนวณ',
        'เพราะเป็นข้อจำกัดทางฮาร์ดแวร์ของคอมพิวเตอร์'
      ],
      ans: 1,
      exp: 'ถูกต้อง! ไม่ว่าจะเขียน Ø ไว้ที่ช่องไหน ผลลัพธ์ทางตรรกะคือการปฏิเสธทุกสิ่งเสมอ (Always False) จึงนับเป็นเพียง 1 ความหมายทางคณิตศาสตร์'
    },
    {
      q: '2. จุดอ่อนสำคัญที่สุดของขั้นตอนวิธี Find-S ที่ทำให้ต้องพัฒนาเป็น Candidate-Elimination คืออะไร?',
      options: [
        'คำนวณช้าเกินไป',
        'ไม่สามารถตรวจจับความไม่สอดคล้องหรือสัญญาณรบกวน (Noise) ได้ เพราะเพิกเฉยต่อตัวอย่างลบอย่างสิ้นเชิง',
        'ใช้หน่วยความจำเกินขนาด',
        'สร้างสมมติฐานที่กว้างเกินไปเสมอ'
      ],
      ans: 1,
      exp: 'ถูกต้อง! Find-S สนใจเฉพาะตัวอย่างบวก จึงไม่รู้ว่าข้อมูลที่ได้มี Noise หรือไม่ และไม่รู้ว่าสมมติฐานที่ได้ลู่เข้าหาคำตอบที่แท้จริงแล้วหรือยัง'
    },
    {
      q: '3. ข้อความใดอธิบายหลักการของ "Unbiased Learner" ได้ถูกต้องที่สุด?',
      options: [
        'ผู้เรียนที่ไม่มีอคติจะสามารถทำนายข้อมูลใหม่ได้อย่างแม่นยำที่สุด',
        'ผู้เรียนที่ปราศจากอคติเชิงอุปนัย (No Inductive Bias) จะไม่สามารถสรุปความรู้เพื่อทำนายสิ่งใหม่ได้ (Cannot Generalize)',
        'ผู้เรียนที่ไม่มีอคติคือผู้เรียนที่ใช้เฉพาะสมมติฐาน S เท่านั้น',
        'อคติเป็นสิ่งเลวร้ายใน Machine Learning ที่ต้องกำจัดให้หมดไป'
      ],
      ans: 1,
      exp: 'ถูกต้อง! "A learner that has no bias cannot generalize!" หากผู้เรียนแทนได้ทุกฟังก์ชัน (Power Set) เมื่อเจอข้อมูลใหม่ มันจะโหวตเป็นบวกครึ่งหนึ่งและลบครึ่งหนึ่งเสมอจนทำนายอะไรไม่ได้เลย อคติเชิงอุปนัยจึงเป็นสิ่งจำเป็นในการเรียนรู้'
    }
  ];

  const quizContainer = document.getElementById('t2-quiz-container');
  if (!quizContainer) return;

  quizContainer.innerHTML = quizData.map((item, qIdx) => `
    <div class="quiz-card">
      <div class="quiz-question">${item.q}</div>
      <div class="quiz-options">
        ${item.options.map((opt, oIdx) => `
          <button class="quiz-option" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="t2-quiz-fb-${qIdx}"></div>
    </div>
  `).join('');

  const optionBtns = quizContainer.querySelectorAll('.quiz-option');
  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = parseInt(btn.getAttribute('data-q'));
      const oIdx = parseInt(btn.getAttribute('data-o'));
      const fb = document.getElementById(`t2-quiz-fb-${qIdx}`);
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
