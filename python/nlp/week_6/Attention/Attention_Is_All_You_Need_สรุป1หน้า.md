# สรุป 1 หน้ากระดาษ: Attention Is All You Need (Transformer)
> **อ้างอิง:** Vaswani et al. (Google Brain / Research, 2017) | **เอกสารสรุปเร็ว NLP Week 6**

---

### 1. จุดเปลี่ยนประวัติศาสตร์ (Core Paradigm Shift)
* **ปัญหาเดิมของ RNN/LSTM:** ต้องประมวลผลคำทีละสเต็ปตามเวลา ($t_1 \to t_2$) ทำให้ **ขนานการคำนวณ (Parallelize) ไม่ได้** และเกิดปัญหา **Vanishing Gradient / ความจำสั้น** เมื่อเจอประโยคยาว
* **แนวคิด Transformer:** **"ตัด Recurrence และ Convolution ทิ้งทั้งหมด"** แล้วใช้กลไก **Self-Attention** ล้วน ๆ ทำให้ GPU ประมวลผลทุกคำในประโยคได้พร้อมกันทันทีในเวลา $O(1)$ ขั้นตอน

---

### 2. หัวใจหลัก: Scaled Dot-Product Attention
$$\mathbf{\text{Attention}(Q, K, V) = \text{softmax}\left(\frac{QK^T}{\sqrt{d_k}}\right)V}$$

* **$Q$ (Query), $K$ (Key), $V$ (Value):** สร้างจากการคูณเวกเตอร์คำด้วยเมทริกซ์น้ำหนัก $W^Q, W^K, W^V$ ($Q$ คือคำที่กำลังมองหา, $K$ คือป้ายระบุตัวตนของทุกคำ, $V$ คือข้อมูลความหมายจริง)
* **ทำไมต้องหาร $\sqrt{d_k}$?:** ป้องกันไม่ให้ผลคูณ Dot-Product มีค่าสูงเกินไปจนดันฟังก์ชัน Softmax เข้าสู่จุดอิ่มตัว ซึ่งจะทำให้ Gradient กลายเป็นศูนย์ (**Vanishing Gradient**)

---

### 3. Multi-Head Attention: มองหลายมุมพร้อมกัน
$$\text{MultiHead}(Q, K, V) = \text{Concat}(\text{head}_1, \dots, \text{head}_h)W^O \quad \text{โดย} \quad \text{head}_i = \text{Attention}(QW_i^Q, KW_i^K, VW_i^V)$$
* แบ่งเวกเตอร์ขนาด $d_{\text{model}} = 512$ ออกเป็น $h = 8$ หัวย่อย (มิติหัวละ $d_k = 64$)
* **ประโยชน์:** แต่ละหัวแยกกันจับความสัมพันธ์คนละแง่มุม (เช่น ไวยากรณ์, สรรพนาม, กรรมของประโยค) โดยใช้ต้นทุนการคำนวณเท่ากับการใช้หัวเดียวขนาดใหญ่

---

### 4. สถาปัตยกรรมโมเดลย่อ (Architecture at a Glance)
* **สแต็ก $N = 6$ เลเยอร์:** ทั้งฝั่ง Encoder และ Decoder มี 6 เลเยอร์เท่ากัน (มิติ $d_{\text{model}} = 512, d_{ff} = 2048$)
* **Attention 3 จุดในระบบ:**
  1. **Encoder Self-Attention:** ทุกคำในประโยคต้นทางใส่ใจซึ่งกันและกันได้อย่างอิสระสองทิศทาง
  2. **Masked Decoder Self-Attention:** บังคับให้คำปลายทางใส่ใจได้เฉพาะคำในอดีต (ใส่ $-\infty$ บังคำในอนาคตเพื่อคงความเป็น Autoregressive)
  3. **Encoder-Decoder Cross-Attention:** $Q$ มาจาก Decoder ส่วน $K, V$ มาจาก Encoder เพื่อเชื่อมโยงการแปลภาษา
* **Positional Encoding:** ใช้ฟังก์ชันคลื่นไซน์และโคไซน์ ($\sin / \cos$) บวกเข้ากับ Embedding เพื่อระบุตำแหน่งคำโดยไม่ต้องพึ่งพา RNN
* **Residual Connection & LayerNorm:** โครงสร้าง $\text{LayerNorm}(x + \text{Sublayer}(x))$ ช่วยให้เทรนโมเดลลึกได้โดย Gradient ไม่ตกหล่น

---

### 5. ทำไม Self-Attention ถึงชนะ RNN ขาดลอย? (Table 1 Summary)
| สถาปัตยกรรม | ความซับซ้อน/เลเยอร์ | การคำนวณตามลำดับ (Sequential Ops) | ระยะทางเชื่อมโยงไกลสุด (Path Length) |
|---|---|---|---|
| **Self-Attention** | $\mathcal{O}(n^2 \cdot d)$ | $\mathbf{\mathcal{O}(1)}$ *(GPU ขนานได้ทันที)* | $\mathbf{\mathcal{O}(1)}$ *(ทุกคำคุยกันตรงได้ใน 1 ก้าว)* |
| **Recurrent (RNN)** | $\mathcal{O}(n \cdot d^2)$ | $\mathcal{O}(n)$ *(ต้องรอทีละคำ)* | $\mathcal{O}(n)$ *(ยิ่งไกล ยิ่งลืม)* |

---

### 6. เคล็ดลับการฝึกสอนและผลลัพธ์ (Training & SOTA Results)
* **Optimizer:** Adam พร้อมสูตร **Warmup 4,000 สเต็ปแรก** แล้วค่อยลด Learning Rate แบบผกผันกับ $\sqrt{step}$
* **Regularization:** ใส่ Residual Dropout ($0.1$) + Label Smoothing ($\epsilon_{ls} = 0.1$) ป้องกัน Overconfidence
* **ผลการทดสอบ (WMT 2014):** อังกฤษ $\to$ เยอรมัน ได้ **28.4 BLEU** และอังกฤษ $\to$ ฝรั่งเศส ได้ **41.8 BLEU** (ชนะ SOTA เดิมทั้งหมดโดยใช้เวลาเทรนเพียง 3.5 วัน บน 8 GPU)
* **ทายาทในปัจจุบัน:** แตกแขนงสู่ **BERT** (Encoder-only เน้นเข้าใจ), **GPT/LLaMA/Gemini** (Decoder-only เน้นสร้างข้อความ), และ **ViT** (Computer Vision)
