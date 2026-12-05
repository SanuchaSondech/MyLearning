# 🤖 MLClass — คลังเอกสารการเรียนรู้และคู่มือเตรียมสอบ Machine Learning

คลังเอกสารการเรียนรู้และสรุปเนื้อหารายวิชา **Machine Learning**  
**อาจารย์ผู้สอน:** รศ. ดร.ปริญญา สงวนสัตย์ (Assoc. Prof. Parinya Sanguansat, Ph.D.)  
จัดทำขึ้นเพื่อการศึกษา รวบรวมสไลด์ต้นฉบับ สไลด์แปลไทยฉบับสมบูรณ์ 1-ต่อ-1 และคู่มือสรุปเจาะลึกพร้อมตัวอย่างโจทย์แสดงวิธีทำจริงเพื่อเตรียมสอบ

---

## 📁 โครงสร้างของคลังเอกสาร (Repository Structure)

โปรเจกต์นี้แบ่งโครงสร้างออกเป็น 4 ส่วนหลักตามวัตถุประสงค์การใช้งาน:

```
MLClass/
│
├── 🌐 InteractiveWeb/              # [⭐ ใหม่] เว็บแอป Interactive Learning Hub (HTML/CSS/JS)
│   ├── index.html                  # เปิดเล่นบนเบราว์เซอร์ได้ทันที ไม่ต้องติดตั้งโปรแกรม
│   ├── 📂 css/                     # สไตล์ชีต Modern Dark Glassmorphism
│   └── 📂 js/                      # โมดูลจำลองและคำนวณสด 6 บทเรียน
│
├── 📂 ClassMaterials/               # [1] เอกสารต้นฉบับ (Original Materials)
│   ├── 📂 ppt/                     # ไฟล์สไลด์บรรยายต้นฉบับภาษาอังกฤษ (.pptx) ครบ 9 บท
│   └── 📂 Code/                    # โค้ดแล็บภาษา Python ต้นฉบับ (FFBP, Perceptron, K-Means ฯลฯ)
│
├── 📂 ClassMaterials_Thai/          # [2] สไลด์แปลไทยฉบับสมบูรณ์ (1-to-1 Markdown)
│   ├── 📂 images/                  # รูปภาพสไลด์ความละเอียดสูงครบทั้ง 231 หน้า (PNG)
│   ├── 01_Introduction_to_Machine_Learning.md
│   ├── 02_Concept_Learning.md
│   ├── 03_Decision_Tree.md
│   ├── 04_k_Nearest_Neighbor.md
│   ├── 05_Artificial_Neural_Networks.md
│   └── 06_Clustering.md
│
├── 📂 ClassSummary_Explained/       # [3] สรุปเจาะลึก + อธิบายเข้าใจง่าย + ตะลุยโจทย์สอบ
│   ├── 00_Midterm_CheatSheet_A4_Guide.md  # 🌟 โพย A4 หน้า-หลัง เตรียมสอบกลางภาค (ตรงตามเกณฑ์ห้องสอบ)
│   ├── 01_Summary_Introduction_to_Machine_Learning.md
│   ├── 02_Summary_Concept_Learning.md
│   ├── 03_Summary_Decision_Tree.md
│   ├── 04_Summary_k_Nearest_Neighbor.md
│   ├── 05_Summary_Artificial_Neural_Networks.md
│   ├── 06_Summary_Clustering.md
│   └── 07_Summary_Regression_Linear_and_Polynomial.md  # 🌟 สรุปเจาะลึก Regression & Polynomial แบบเต็มรูป
│
└── 📂 TeacherNote/                  # [4] สรุปโน้ตลายมืออาจารย์สดจาก OneNote Teams & ติวข้อสอบ
    ├── README.md                   # สรุปเจาะลึก 5 บทเรียน + ระเบียบการสอบ + แผนผัง Parent Array
    ├── 📂 images/                  # ภาพลายมือและกระดานสอนสดความละเอียดสูง 40 หน้า
    └── 01.pdf ~ 05.pdf             # ไฟล์สมุดโน้ตต้นฉบับจากห้องเรียน (PDF)
```

---

## 🌐 `InteractiveWeb/` — เว็บแอปพลิเคชันเพื่อการเรียนรู้แบบมีปฏิสัมพันธ์ (Interactive Learning Hub v2.0)
สำหรับผู้ที่ต้องการ **เห็นภาพการทำงานจริง ลองเล่น ปรับค่าพารามิเตอร์ ทำแบบทดสอบวัดความเข้าใจ และดูการคำนวณสด**:
* เพียงเปิดไฟล์ `InteractiveWeb/index.html` บนเว็บเบราว์เซอร์ใดก็ได้ (Chrome, Edge, Firefox, Safari) ใช้งานได้ทันทีแบบ Offline 100%
* ได้รับการปรับปรุงเนื้อหาอย่างครอบคลุมตามผลการประเมินจากมุมมองนักศึกษาด้านวิศวกรรม (Engineering Review):
  1. **Tab 1 (Intro & LMS):**
     * ตัวเลือกกรณีศึกษา T-P-E 4 โจทย์ (หมากฮอส, ลายมือ, ขับรถ, กรองสแปม)
     * กระดานหมากฮอสจำลอง ปรับตัวหมากแดง/น้ำเงิน ดูคะแนนประเมิน $V'(b)$
     * Trace การปรับค่าน้ำหนัก LMS พร้อมสูตรการพิสูจน์ Gradient Descent และแบบทดสอบ 3 ข้อ
  2. **Tab 2 (Concept Learning):**
     * ตัวคำนวณขนาด Hypothesis Space (96 อินสแตนซ์, $2^{96}$ คอนเซปต์, 5,120 ไวยากรณ์, 973 ความหมาย)
     * จำลอง Candidate-Elimination ทีละสเต็ป เห็น $S$ ขยายและ $G$ หดแคบ พร้อมแสดงสมมติฐานกึ่งกลาง 3 ตัวใน Version Space
     * เครื่องมือ Instance Tester ทดสอบข้อมูลสภาพอากาศใหม่ และแบบทดสอบ 3 ข้อ
  3. **Tab 3 (Decision Tree):**
     * เครื่องคำนวณ Entropy แบบกราฟโค้งระฆังคว่ำสดๆ และแจกแจงสูตรแทนค่า Information Gain ทีละตัวแปร
     * แผนผังต้นไม้ตัดสินใจ PlayTennis แบบคลิกดูข้อมูลย่อย และ Slider หาจุดตัดค่าต่อเนื่อง (Continuous Threshold)
     * แบบจำลอง Overfitting Curve พร้อมปุ่มตัดแต่งกิ่ง (Reduced-Error Pruning) และแบบทดสอบ 3 ข้อ
  4. **Tab 4 (k-NN):**
     * ผืนผ้าใบ 2D Canvas วางจุดทดสอบหรือเพิ่มจุดข้อมูลได้อิสระ, ปรับค่า $k$
     * สลับเกณฑ์ระยะทาง Euclidean (วงกลม $L_2$) vs Manhattan (รูปข้าวหลามตัด Diamond $L_1$)
     * รองรับทั้งโหมด Classification และ Regression, โหมดถ่วงน้ำหนักตามระยะทาง ($w = 1/d^2$)
     * ระบบลดขนาดข้อมูลด้วยอัลกอริทึม Hart's Condensed Nearest Neighbor (CNN) ของจริง และแบบทดสอบ 3 ข้อ
  5. **Tab 5 (ANN & Backprop):**
     * ฝึกสอนเพอร์เซปตรอนจำแนกข้อมูล 2D แบบสดๆ (ดูเส้นไฮเปอร์เพลนหมุนเข้าหาจุดสมดุล)
     * วิเคราะห์ปัญหา XOR และการแก้ไขด้วย Multi-layer Perceptron (2-2-1)
     * เครื่องคิดเลข Backpropagation ครบทั้ง Output Layer ($\delta_k$) และ Hidden Layer ($\delta_h$) พร้อมแบบทดสอบ 3 ข้อ
  6. **Tab 6 (Clustering):**
     * K-Means 2D Canvas สุ่มจุดข้อมูล กด Step ดูการขยับของ Centroid และค่า SSE
     * เครื่องมือฝึกคำนวณมือเตรียมสอบ (K-Means Hand Calculation Exam Trainer)
     * แบบจำลอง Kohonen SOM กริดตาข่ายยืดหยุ่นที่ดึงดูดเข้าหากลุ่มข้อมูลจริงและหดรัศมี
     * แบบจำลอง GMM + Expectation-Maximization (Soft vs Hard Clustering) และแบบทดสอบ 3 ข้อ

---

## 🔍 รายละเอียดของแต่ละโฟลเดอร์

### 1. `ClassMaterials/` — เอกสารต้นฉบับ (Original Source)
* **`ppt/`**: รวบรวมไฟล์สไลด์นำเสนอ PowerPoint (`.pptx`) ของรายวิชาจำนวน 9 ชุด:
  * `01 Introduction to Machine Learning.pptx`
  * `02 Concept Learning.pptx`
  * `03 Decision Tree.pptx`
  * `04 k-Nearest Neighbor.pptx`
  * `05 Artificial Neural Networks.pptx`
  * `06 Clustering.pptx`
  * `07 Genetic Algorithms.pptx`
  * `08 Bayesian Learning.pptx`
  * `09 Support Vector Machine.pptx`
* **`Code/`**: ไฟล์โค้ดปฏิบัติการ Python จากห้องเรียน เช่น `FFBP.py` (Backpropagation เมทริกซ์), `Perceptron.py`, `kmeans.py`, `FuzzyCmeans.py`, `FaceTrain.py` และ `FaceReg.py`

---

### 2. `ClassMaterials_Thai/` — สไลด์แปลไทยแบบ 1-ต่อ-1 ไม่ตัดทอนเนื้อหา
เหมาะสำหรับ **การอ่านสไลด์หน้าต่อหน้าแบบเข้าใจภาษาไทยทันที**:
* **ครบถ้วนทุกหน้า 100%:** แยกหัวข้อตามเลขสไลด์ `### สไลด์ที่ X` แบบ 1-ต่อ-1 ทุกสไลด์ (รวม 231 สไลด์) ไม่มีการรวบหน้า และไม่ตัดทอนเนื้อหาหรือตารางใดๆ ทิ้ง
* **มีรูปสไลด์ประกอบทุกหน้า:** แสดงภาพสไลด์ความละเอียดสูงใต้หัวข้อทันที
* **ระบุส่วนเสริมชัดเจน:** มีบล็อก `> 💡 [ส่วนเพิ่มเติมเพื่อความเข้าใจ]` กำกับแยกส่วนอย่างชัดเจนเมื่อมีการอธิบายศัพท์หรือขยายความเพิ่ม

---

### 3. `ClassSummary_Explained/` — คู่มือสรุปเจาะลึก + อธิบายเห็นภาพ + เตรียมสอบ
เหมาะสำหรับ **การอ่านทำความเข้าใจเชิงลึก ทบทวนก่อนสอบ และฝึกทำข้อสอบคำนวณ**:
* **จัดระบบความคิดใหม่:** ย่อยเนื้อหาออกเป็นเสาหลัก มีแผนผังความคิด (ASCII Mindmap / Flowchart) ช่วยให้เห็นภาพรวม
* **อธิบายที่มาของคณิตศาสตร์:** แกะสูตรสมการให้เห็นภาพจริงโดยไม่ต้องท่องจำ (เช่น ที่มาอนุพันธ์ Sigmoid, Information Gain, Distance Norms)
* **เชื่อมโยงโค้ดกับทฤษฎี:** นำโค้ดแล็บใน `ClassMaterials/Code` มาจับคู่บรรทัดต่อบรรทัดกับสมการคณิตศาสตร์ (เช่น การคูณเมทริกซ์ `@` ใน `FFBP.py`)
* **มีตัวอย่างโจทย์ข้อสอบพร้อมแสดงวิธีทำละเอียด:**
  * **บทที่ 1:** แสดงวิธีคำนวณปรับค่าน้ำหนัก LMS (เกมหมากฮอส) ละเอียด 5 รอบเต็ม
  * **บทที่ 2:** ตารางคำนวณจำนวนสมมติฐาน และการ Trace Candidate-Elimination ($S$ และ $G$)
  * **บทที่ 3:** การคำนวณ Entropy และ Information Gain ชุด PlayTennis เพื่อหา Root Node
  * **บทที่ 4:** โจทย์คำนวณระยะทาง Manhattan ($L_1$) vs Euclidean ($L_2$) เทียบ k-NN Classification vs k-NN Regression
  * **บทที่ 5:** ตัวอย่างคำนวณมือ Backpropagation (Forward Pass + Backward Pass $\delta_k, \delta_h$)
  * **บทที่ 6:** ตัวอย่างคำนวณมือ K-Means Clustering 2 รอบเต็ม พร้อมตารางหาระยะทางและอัปเดต Centroid
* **คลีนตัวอักษร 100%:** ใช้สัญลักษณ์สากล (Unicode) ไม่มีโค้ดสมการตกค้างหรือสัญลักษณ์แปลกๆ แสดงผลสวยงามในทุกโปรแกรมอ่าน Markdown

---

## 🗺️ แผนผังเนื้อหาบทเรียน (Course Outline)

| ลำดับ | หัวข้อบทเรียน | เนื้อหาสำคัญ | โค้ดที่เกี่ยวข้อง |
| :---: | :---|---|:---:|
| **01** | **Introduction to ML** | นิยาม $T, P, E$, ระบบเล่นหมากฮอส, Linear & Polynomial Regression, กฎ LMS | - |
| **02** | **Concept Learning** | ฟังก์ชันบูลีน, Find-S, Version Space, Candidate-Elimination, Inductive Bias | - |
| **03** | **Decision Tree** | Shannon Entropy, Information Gain, อัลกอริทึม ID3, Pruning, Gain Ratio | - |
| **04** | **k-Nearest Neighbor** | Lazy Learning, ระยะทาง $L_1, L_2, L_\infty$, k-NN Regression, K-d Tree, LSH | - |
| **05** | **Artificial Neural Networks** | Perceptron (Vector), ปัญหา XOR, Sigmoid, Backpropagation (FFBP Matrix Form) | `Perceptron.py`<br>`FFBP.py` |
| **06** | **Clustering** | Unsupervised Learning, K-Means (Hard), Fuzzy C-Means (Soft), Kohonen SOM, GMM/EM | `kmeans.py`<br>`FuzzyCmeans.py` |
| **07** | **Genetic Algorithms** | Evolutionary Search, Fitness Function, Selection, Crossover, Mutation | - |
| **08** | **Bayesian Learning** | Bayes' Theorem, Maximum A Posteriori (MAP), Naive Bayes Classifier | - |
| **09** | **Support Vector Machine** | Maximum Margin Hyperplane, Support Vectors, Kernel Trick | `FaceTrain.py`<br>`FaceReg.py` |

---

## 🚀 วิธีการใช้งานคลังเอกสารนี้

1. **เริ่มต้นศึกษาเนื้อหา:** เริ่มอ่านไฟล์สไลด์แปลไทยในโฟลเดอร์ `ClassMaterials_Thai/` ควบคู่ไปกับรูปภาพสไลด์ต้นฉบับ
2. **ทบทวนความเข้าใจเชิงลึก:** เปิดอ่านไฟล์คู่มือสรุปใน `ClassSummary_Explained/` เพื่อดูแผนผังภาพรวมและทำความเข้าใจที่มาของสูตร
3. **ฝึกทำโจทย์สอบ:** ฝึกคำนวณตามตัวอย่างโจทย์ท้ายไฟล์ใน `ClassSummary_Explained/` เพื่อความแม่นยำในการทำข้อสอบจริง
