/**
 * Tab 1: Introduction to Machine Learning & LMS Checkers Learning
 */

window.initTab1 = function() {
  initTPEExplorer();
  initCheckersBoard();
  initLMSTrace();
  initTab1Quiz();
};

// 1. T-P-E Interactive Explorer (Task, Performance, Experience)
function initTPEExplorer() {
  const problems = {
    'checkers': {
      title: 'เกมหมากฮอส (Checkers Learning Problem)',
      T: 'งาน (Task T): การเล่นเกมหมากฮอสและเลือกตาเดินที่ดีที่สุด',
      P: 'ประสิทธิภาพ (Performance P): ร้อยละของการแข่งขันที่ชนะเมื่อแข่งกับคู่ต่อสู้',
      E: 'ประสบการณ์ (Experience E): การฝึกเล่นเกมหมากฮอสแข่งกับตัวเอง (Games played against self)'
    },
    'handwriting': {
      title: 'การรู้จำลายมือเขียน (Handwriting Recognition)',
      T: 'งาน (Task T): การระบุและจำแนกตัวอักษรหรือคำที่เขียนด้วยลายมือจากภาพ',
      P: 'ประสิทธิภาพ (Performance P): ร้อยละของตัวอักษรที่จำแนกได้ถูกต้องแม่นยำ',
      E: 'ประสบการณ์ (Experience E): ฐานข้อมูลภาพตัวอักษรที่มีมนุษย์กำกับเฉลยไว้แล้ว'
    },
    'driving': {
      title: 'ยานยนต์ขับเคลื่อนอัตโนมัติ (Autonomous Driving / ALVINN)',
      T: 'งาน (Task T): การบังคับเลี้ยวพวงมาลัยบนทางหลวงโดยใช้ภาพจากกล้องวิดีโอ',
      P: 'ประสิทธิภาพ (Performance P): ระยะทางเฉลี่ยที่เดินทางได้โดยไม่เกิดอุบัติเหตุหรือมนุษย์ต้องเข้าแทรกแซง',
      E: 'ประสบการณ์ (Experience E): ลำดับภาพวิดีโอและบันทึกมุมเลี้ยวที่คนขับจริงขับบนถนน'
    },
    'spam': {
      title: 'ตัวกรองอีเมลสแปม (Spam Email Filter)',
      T: 'งาน (Task T): การจัดหมวดหมู่อีเมลขาเข้าเป็น "สแปม" หรือ "ปกติ"',
      P: 'ประสิทธิภาพ (Performance P): สัดส่วนความถูกต้อง (Accuracy / F1-Score)',
      E: 'ประสบการณ์ (Experience E): อีเมลตัวอย่างในอดีตที่ผู้ใช้เคยทำเครื่องหมายสแปมไว้'
    }
  };

  const buttons = document.querySelectorAll('.t1-tpe-btn');
  const displayBox = document.getElementById('t1-tpe-display');

  function renderProblem(key) {
    const data = problems[key];
    if (displayBox && data) {
      displayBox.innerHTML = `
        <div style="background:#090d16; border:1px solid rgba(56, 189, 248, 0.4); border-radius:8px; padding:0.85rem; margin-top:0.5rem;">
          <h4 style="color:#38bdf8; font-weight:700; margin-bottom:0.4rem;">${data.title}</h4>
          <div style="display:flex; flex-direction:column; gap:0.35rem; font-size:0.85rem;">
            <div>• <strong style="color:#f8fafc;">${data.T}</strong></div>
            <div>• <strong style="color:#10b981;">${data.P}</strong></div>
            <div>• <strong style="color:#f59e0b;">${data.E}</strong></div>
          </div>
        </div>
      `;
    }
  }

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('btn-primary'));
      btn.classList.add('btn-primary');
      const key = btn.getAttribute('data-tpe') || btn.getAttribute('data-task');
      renderProblem(key);
    });
  });

  // Pre-render the active problem
  const initialBtn = document.querySelector('.t1-tpe-btn.btn-primary') || buttons[0];
  if (initialBtn) {
    const initialKey = initialBtn.getAttribute('data-tpe') || initialBtn.getAttribute('data-task');
    renderProblem(initialKey);
  }
}

// 2. Checkers Board State & Evaluator
function initCheckersBoard() {
  const boardEl = document.getElementById('checkers-board');
  const redCountEl = document.getElementById('t1-red-count');
  const blueCountEl = document.getElementById('t1-blue-count');
  const vHatEl = document.getElementById('t1-vhat-val');
  const calcEquationEl = document.getElementById('t1-calc-equation');

  if (!boardEl) return;

  let redPieces = 2;
  let bluePieces = 2;

  function renderBoard() {
    boardEl.innerHTML = '';
    const darkCells = [];
    for (let r = 0; r < 8; r++) {
      for (let c = 0; c < 8; c++) {
        const cell = document.createElement('div');
        const isDark = (r + c) % 2 === 1;
        cell.className = `checkers-cell ${isDark ? 'dark' : 'light'}`;
        boardEl.appendChild(cell);
        if (isDark) darkCells.push(cell);
      }
    }

    // Place red pieces on top dark cells
    for (let i = 0; i < redPieces && i < darkCells.length; i++) {
      const piece = document.createElement('div');
      piece.className = 'checker-piece red';
      darkCells[i].appendChild(piece);
    }

    // Place blue pieces on bottom dark cells
    for (let i = 0; i < bluePieces && i < darkCells.length; i++) {
      const piece = document.createElement('div');
      piece.className = 'checker-piece blue';
      darkCells[darkCells.length - 1 - i].appendChild(piece);
    }

    updateVHat();
  }

  function updateVHat() {
    const w0 = parseFloat(document.getElementById('t1-w0').value) || -10;
    const w1 = parseFloat(document.getElementById('t1-w1').value) || 75;
    const w2 = parseFloat(document.getElementById('t1-w2').value) || -60;

    redCountEl.innerText = redPieces;
    blueCountEl.innerText = bluePieces;

    const vHat = w0 + (w1 * redPieces) + (w2 * bluePieces);
    vHatEl.innerText = vHat.toFixed(2);

    calcEquationEl.innerText = `V'(b) = (${w0}) + (${w1} × ${redPieces}) + (${w2} × ${bluePieces}) = ${vHat.toFixed(2)}`;
  }

  document.getElementById('t1-add-red').addEventListener('click', () => {
    redPieces = Math.min(12, redPieces + 1);
    renderBoard();
  });
  document.getElementById('t1-sub-red').addEventListener('click', () => {
    redPieces = Math.max(0, redPieces - 1);
    renderBoard();
  });
  document.getElementById('t1-add-blue').addEventListener('click', () => {
    bluePieces = Math.min(12, bluePieces + 1);
    renderBoard();
  });
  document.getElementById('t1-sub-blue').addEventListener('click', () => {
    bluePieces = Math.max(0, bluePieces - 1);
    renderBoard();
  });

  ['t1-w0', 't1-w1', 't1-w2'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('input', updateVHat);
  });

  renderBoard();
}

// 3. LMS Weight Update Simulator (Slides 27-33)
function initLMSTrace() {
  const stepsData = [
    {
      step: 0,
      board: 'b₀ (กระดานเริ่ม: แดง=2, น้ำเงิน=2)',
      vCurrent: 20,
      vNext: 20,
      error: 0,
      w0: -10,
      w1: 75,
      w2: -60,
      desc: 'เริ่มเดินตาแรก ทั้งสองฝ่ายยังไม่กินตัวหมาก ค่าประเมินคงเดิม Error = 0 จึงไม่มีการปรับน้ำหนัก'
    },
    {
      step: 1,
      board: 'b₃ → b₄ (เกิดการกินตัวหมาก!)',
      vCurrent: 20,
      vNext: -55,
      error: -75,
      w0: -17.5,
      w1: 60,
      w2: -75,
      desc: 'ที่กระดาน b₄ ฝ่ายเราเสียเปรียบ ค่าประเมินตกลงเป็น -55 เกิด Error = -75 ทำให้น้ำหนักปรับลดลงตามสูตร LMS'
    },
    {
      step: 2,
      board: 'b₅ → b₆ (ตาเดินก่อนจบเกม)',
      vCurrent: -107.5,
      vNext: -167.5,
      error: -60,
      w0: -23.5,
      w1: 54,
      w2: -87,
      desc: 'ปรับค่าน้ำหนักต่อเนื่อง w₀=-23.5, w₁=54, w₂=-87 เมื่อระบบคำนวณ Error = -60'
    },
    {
      step: 3,
      board: 'b₆ → จบเกม (Final Board: สีน้ำเงินชนะ)',
      vCurrent: -197.5,
      vNext: -100, // True Target V(b)
      error: 97.5,
      w0: -13.75,
      w1: 54,
      w2: -67.5,
      desc: 'เมื่อเกมจบลง นำผลลัพธ์จริง V(b)=-100 มาปรับปรุงครั้งสุดท้าย ทำให้ค่าน้ำหนักลู่เข้าสู่ค่าที่เหมาะสม'
    }
  ];

  let currentStepIndex = 0;
  const stepBadge = document.getElementById('t1-trace-step');
  const boardDesc = document.getElementById('t1-trace-board');
  const formulaBox = document.getElementById('t1-trace-formula');
  const explainBox = document.getElementById('t1-trace-desc');
  const logTableBody = document.querySelector('#t1-trace-table tbody');

  if (!stepBadge) return;

  function renderStep(idx) {
    const data = stepsData[idx];
    stepBadge.innerText = `ขั้นตอนที่ ${data.step + 1} / ${stepsData.length}`;
    boardDesc.innerText = data.board;
    explainBox.innerText = data.desc;

    formulaBox.innerHTML = `
      <div><strong>คำนวณ Error:</strong> error(b) = V_next - V_current = ${data.vNext} - (${data.vCurrent}) = <strong>${data.error}</strong></div>
      <div style="margin-top:0.4rem;"><strong>ปรับค่าน้ำหนัก (กฎ LMS: η = 0.1):</strong></div>
      <div>• w₀ ← w₀ + 0.1 × (1) × (${data.error}) = <strong>${data.w0}</strong></div>
      <div>• w₁ ← w₁ + 0.1 × (x₁) × (${data.error}) = <strong>${data.w1}</strong></div>
      <div>• w₂ ← w₂ + 0.1 × (x₂) × (${data.error}) = <strong>${data.w2}</strong></div>
    `;

    if (logTableBody) {
      logTableBody.innerHTML = '';
      for (let i = 0; i <= idx; i++) {
        const row = document.createElement('tr');
        row.innerHTML = `
          <td>${stepsData[i].step + 1}</td>
          <td>${stepsData[i].board.split(' ')[0]}</td>
          <td>${stepsData[i].error}</td>
          <td style="color:#38bdf8;">${stepsData[i].w0}</td>
          <td style="color:#10b981;">${stepsData[i].w1}</td>
          <td style="color:#f59e0b;">${stepsData[i].w2}</td>
        `;
        logTableBody.appendChild(row);
      }
    }
  }

  document.getElementById('t1-btn-next').addEventListener('click', () => {
    if (currentStepIndex < stepsData.length - 1) {
      currentStepIndex++;
      renderStep(currentStepIndex);
    }
  });

  document.getElementById('t1-btn-prev').addEventListener('click', () => {
    if (currentStepIndex > 0) {
      currentStepIndex--;
      renderStep(currentStepIndex);
    }
  });

  document.getElementById('t1-btn-reset').addEventListener('click', () => {
    currentStepIndex = 0;
    renderStep(currentStepIndex);
  });

  renderStep(0);
}

// 4. Quick 3-Question Self-Quiz
function initTab1Quiz() {
  const quizData = [
    {
      q: '1. ข้อใดจัดเป็นตัวอย่างของ "Experience (E)" ในปัญหาการเรียนรู้เพื่อเล่นหมากฮอส?',
      options: [
        'ร้อยละของเกมที่เล่นชนะคู่ต่อสู้',
        'การฝึกเล่นเกมแข่งกับตัวเองแบบจำลองในคอมพิวเตอร์',
        'การเลือกตาเดินถัดไปที่ดีที่สุดบนกระดาน',
        'จำนวนเบี้ยที่เหลืออยู่บนกระดาน'
      ],
      ans: 1,
      exp: 'ถูกต้อง! การฝึกเล่นแข่งกับตนเองคือ ประสบการณ์ (E) ส่วนร้อยละที่ชนะคือ ประสิทธิภาพ (P) และการเลือกตาเดินคือ งาน (T)'
    },
    {
      q: '2. ทำไมในการออกแบบฟังก์ชันเป้าหมายจึงนิยมเลือก Evaluate แทน ChooseMove?',
      options: [
        'เพราะ ChooseMove คำนวณได้เร็วกว่า',
        'เพราะการให้คะแนนสถานะกระดาน (Evaluate) เรียนรู้ได้ง่ายกว่าเมื่อมีข้อมูลการฝึกแบบ Indirect ที่รู้ผลแค่ตอนจบเกม',
        'เพราะ Evaluate ไม่ต้องใช้ค่าน้ำหนัก',
        'เพราะ Evaluate ทำงานได้เฉพาะกับเกม Tic-Tac-Toe'
      ],
      ans: 1,
      exp: 'ถูกต้อง! ในเกมหมากฮอสเรามักไม่รู้ล่วงหน้าว่าแต่ละตามีการเดินที่ดีที่สุดคืออะไร (ไม่มีอาจารย์บอกตาเดินตรงๆ) แต่เราประเมินความได้เปรียบของกระดานแต่ละแบบได้ง่ายกว่า'
    },
    {
      q: '3. กฎการปรับค่าน้ำหนัก LMS (Least Mean Square) มีที่มาทางคณิตศาสตร์จากหลักการใด?',
      options: [
        'การสุ่มค่าน้ำหนักแบบมอนติคาร์โล (Monte Carlo)',
        'การเคลื่อนลงตามความชัน (Gradient Descent) เพื่อลดความคลาดเคลื่อนกำลังสอง',
        'การแบ่งแยกและเอาชนะ (Divide and Conquer)',
        'ทฤษฎีบทของเบย์ (Bayes Theorem)'
      ],
      ans: 1,
      exp: 'ถูกต้อง! กฎ LMS ได้จากการหาอนุพันธ์ย่อย (Gradient) ของฟังก์ชันความผิดพลาดกำลังสอง E = 1/2(V_train - V\')^2 เทียบกับค่าน้ำหนัก w_i'
    }
  ];

  const quizContainer = document.getElementById('t1-quiz-container');
  if (!quizContainer) return;

  quizContainer.innerHTML = quizData.map((item, qIdx) => `
    <div class="quiz-card">
      <div class="quiz-question">${item.q}</div>
      <div class="quiz-options">
        ${item.options.map((opt, oIdx) => `
          <button class="quiz-option" data-q="${qIdx}" data-o="${oIdx}">${opt}</button>
        `).join('')}
      </div>
      <div class="quiz-feedback" id="t1-quiz-fb-${qIdx}"></div>
    </div>
  `).join('');

  const optionBtns = quizContainer.querySelectorAll('.quiz-option');
  optionBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const qIdx = parseInt(btn.getAttribute('data-q'));
      const oIdx = parseInt(btn.getAttribute('data-o'));
      const fb = document.getElementById(`t1-quiz-fb-${qIdx}`);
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
