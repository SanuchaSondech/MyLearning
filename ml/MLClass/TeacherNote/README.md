# 🎓 สรุปเจาะลึกสมุดโน้ตบรรยายของอาจารย์ (Teacher's Class Notes Explained)

เอกสารชุดนี้จัดทำขึ้นจากการแกะลายมือ คำอธิบาย แผนภาพ และตัวอย่างโจทย์คำนวณที่ **รศ. ดร.ปริญญา สงวนสัตย์** ได้เขียนบรรยายสดบนกระดาน Microsoft Teams (OneNote Class Notebook) รหัสวิชา **ML69**  
รวบรวมและเรียบเรียงใหม่เป็นคู่มือการเรียนรู้และเตรียมตัวสอบฉบับสมบูรณ์ พร้อมภาพประกอบต้นฉบับ แผนผังความคิด (Mermaid Diagrams) และวิธีคิดคำนวณทีละขั้นตอน

---

## 📌 ข้อมูลและระเบียบการสอบ (Exam Scope & Instructions)

อ้างอิงจากโน้ตที่อาจารย์เขียนกำกับไว้ในหน้าสรุปเนื้อหา:

![Exam Note](images/01_page_02.png)

* ⏱️ **เวลาในการสอบ:** **2 ชั่วโมงเต็ม**
* 📄 **เอกสารที่อนุญาตให้นำเข้าห้องสอบ:** **กระดาษจดสรุปขนาด A4 จำนวน 1 แผ่น (สามารถเขียนได้ทั้งหน้าและหลัง)**
* 🧮 **อุปกรณ์คำนวณ:** **เครื่องคิดเลขวิทยาศาสตร์ทั่วไป (ห้ามใช้เครื่องคิดเลขที่ตั้งโปรแกรมได้ - Calculator No Program)**
* ✏️ **อุปกรณ์เครื่องเขียน:** ปากกา / ดินสอ ยางลบ
* 🎯 **ขอบเขตหัวข้อข้อสอบหลัก:**
  1. **Regression (การถดถอย):**
     * Linear Regression (เส้นตรง & Normal Equation)
     * Polynomial Regression (เส้นโค้งพหุนาม & การนับจุดกลับตัว)
     * k-NN Regression (การทำนายค่าต่อเนื่องด้วยเพื่อนบ้าน)
  2. **Classification (การจำแนกประเภท):**
     * k-NN Classification (วัดระยะทาง Euclidean, Manhattan, Cosine Similarity)
     * Perceptron Vector Form (การคูณจุด $\vec{w} \cdot \vec{x}$, การคูณลบกลับทิศทาง, การปรับน้ำหนัก)
     * Feedforward Backpropagation (FFBP) ในรูป Matrix Form (การคำนวณ $\delta$, อนุพันธ์ Sigmoid, การอัปเดตน้ำหนัก)
     * Decision Tree / ID3 & CART (โครงสร้างข้อมูล Parent Array และการคำนวณ Gini vs Information Gain)
  3. **Clustering (การจัดกลุ่มแบบไม่มีผู้สอน):**
     * k-Means (Hard Clustering, คำนวณตารางระยะทาง, การหา Centroid ใหม่)
     * Fuzzy C-Means (Soft Clustering, Fuzziness parameter $m \approx 2$, เมทริกซ์ความเป็นสมาชิก $\mu_{ki}$)

---

## 📑 สารบัญเนื้อหาตามชุดสมุดโน้ตอาจารย์

- [บทที่ 1 (01.pdf): Decision Tree Data Structure & CART vs ID3](#บทที่-1-01pdf-decision-tree-data-structure--cart-vs-id3)
- [บทที่ 2 (02.pdf): Neural Networks: Perceptron Vector Form & Matrix Backprop](#บทที่-2-02pdf-neural-networks-perceptron-vector-form--matrix-backprop)
- [บทที่ 3 (03.pdf): Clustering: K-Means & Fuzzy C-Means (FCM)](#บทที่-3-03pdf-clustering-k-means--fuzzy-c-means-fcm)
- [บทที่ 4 (04.pdf): Regression: Linear, Polynomial & Matrix Normal Equation](#บทที่-4-04pdf-regression-linear-polynomial--matrix-normal-equation)
- [บทที่ 5 (05.pdf): K-NN & Vector Mathematics & Distance Metrics](#บทที่-5-05pdf-k-nn--vector-mathematics--distance-metrics)

---

## บทที่ 1 (01.pdf): Decision Tree Data Structure & CART vs ID3

### 1.1 การแทนโครงสร้างต้นไม้ตัดสินใจด้วยตาราง Parent Array (Tree Data Structure)

อาจารย์ได้เน้นย้ำถึงวิธีการแปลงแผนภาพ Decision Tree ให้อยู่ในรูป **ตารางแถวลำดับพาเรนต์ (Parent Pointer Array)** ซึ่งเป็นโครงสร้างข้อมูลมาตรฐานที่ใช้เก็บต้นไม้ในหน่วยความจำและฐานข้อมูล:

![Decision Tree Data Structure](images/01_page_01.png)

#### 🌳 หลักการกำหนดลำดับ Node ID (Level-Order / Breadth-First Traversal):
การกำหนดหมายเลข ID ให้กับแต่ละโหนด จะเรียงลำดับตาม **ระดับความลึกทีละชั้นจากซ้ายไปขวา (กว้างก่อน / BFS)**:
* **ชั้นที่ 0 (โหนดราก):**
  * โหนด $A \rightarrow \mathbf{ID = 1}$ (โหนดรากไม่มีโหนดแม่ จึงกำหนด $\text{Parent} = 0$)
* **ชั้นที่ 1 (ลูกของ A):**
  * โหนด $B \rightarrow \mathbf{ID = 2}$ (ชี้แม่ไปที่ $A \rightarrow \text{Parent} = 1$)
  * โหนด $C \rightarrow \mathbf{ID = 3}$ (ชี้แม่ไปที่ $A \rightarrow \text{Parent} = 1$)
  * โหนด $D \rightarrow \mathbf{ID = 4}$ (ชี้แม่ไปที่ $A \rightarrow \text{Parent} = 1$)
* **ชั้นที่ 2 (ลูกของ B, D):**
  * โหนด $I \rightarrow \mathbf{ID = 5}$ (ชี้แม่ไปที่ $B \rightarrow \text{Parent} = 2$)
  * โหนด $J \rightarrow \mathbf{ID = 6}$ (ชี้แม่ไปที่ $B \rightarrow \text{Parent} = 2$)
  * โหนด $E \rightarrow \mathbf{ID = 7}$ (ชี้แม่ไปที่ $D \rightarrow \text{Parent} = 4$)
  * โหนด $F \rightarrow \mathbf{ID = 8}$ (ชี้แม่ไปที่ $D \rightarrow \text{Parent} = 4$)
* **ชั้นที่ 3 (ลูกของ F):**
  * โหนด $G \rightarrow \mathbf{ID = 9}$ (ชี้แม่ไปที่ $F \rightarrow \text{Parent} = 8$)
  * โหนด $H \rightarrow \mathbf{ID = 10}$ (ชี้แม่ไปที่ $F \rightarrow \text{Parent} = 8$)

```mermaid
graph TD
    A["1: Node A (Root)"] -->|Branch 1| B["2: Node B"]
    A -->|Branch 2| C["3: Node C"]
    A -->|Branch 3| D["4: Node D"]
    B -->|Branch 8| I["5: Node I"]
    B -->|Branch 9| J["6: Node J"]
    D -->|Branch 4| E["7: Node E"]
    D -->|Branch 5| F["8: Node F"]
    F -->|Branch 6| G["9: Node G"]
    F -->|Branch 7| H["10: Node H"]

    style A fill:#1e293b,stroke:#38bdf8,stroke-width:2px,color:#38bdf8
    style C fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#10b981
    style I fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#10b981
    style J fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#10b981
    style E fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#10b981
    style G fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#10b981
    style H fill:#1e293b,stroke:#10b981,stroke-width:2px,color:#10b981
```

#### 📋 ตาราง Parent Array ที่ได้:

| ID (ดัชนีโหนด) | Parent ID (โหนดแม่) | ชื่อโหนด (Node Name) | กิ่งที่เชื่อมโยง (Incoming Branch) |
| :---: | :---: | :---: | :---: |
| **1** | **0** | **A** | - (Root Node) |
| **2** | **1** | **B** | กิ่งที่ 1 |
| **3** | **1** | **C** | กิ่งที่ 2 |
| **4** | **1** | **D** | กิ่งที่ 3 |
| **5** | **2** | **I** | กิ่งที่ 8 |
| **6** | **2** | **J** | กิ่งที่ 9 |
| **7** | **4** | **E** | กิ่งที่ 4 |
| **8** | **4** | **F** | กิ่งที่ 5 |
| **9** | **8** | **G** | กิ่งที่ 6 |
| **10** | **8** | **H** | กิ่งที่ 7 |

> 💡 **เทคนิคจำข้อสอบ:** เมื่ออาจารย์ให้ตารางที่มีคอลัมน์ `Parent` มา ให้วาดโหนดที่มี `Parent = 0` เป็นยอดสุด จากนั้นมองหาแถวที่มีเลข Parent นั้นๆ เพื่อลากกิ่งลงมาเป็นลูกทีละชั้นเสมอ

---

### 1.2 การเปรียบเทียบเชิงลึก: CART vs ID3

![CART vs ID3 Comparison](images/01_page_02.png)
![CART Details](images/01_page_04.png)

อาจารย์ได้สรุปข้อแตกต่างสำคัญ 3 ข้อที่ต้องจำเข้าห้องสอบ:

| มิติการเปรียบเทียบ | CART (Classification & Regression Trees) | ID3 (Iterative Dichotomiser 3) |
| :--- | :--- | :--- |
| **1. โครงสร้างต้นไม้ (Tree Structure)** | **Binary Tree (ต้นไม้ทวิภาค):** แต่ละโหนดแตกได้เพียง **2 กิ่งเสมอ** (ใช่ / ไม่ใช่ หรือ $Y / N$) | **Multi-way Tree:** แตกกิ่งได้หลายกิ่งตามจำนวนค่าที่เป็นไปได้ของ Attribute นั้นๆ (เช่น Sunny, Overcast, Rain แตก 3 กิ่ง) |
| **2. เกณฑ์การแบ่งโหนด (Splitting Criteria)** | ใช้ **Gini Impurity:**<br>$$Gini(S) = 1 - \sum_{i=1}^c p_i^2$$ | ใช้ **Information Gain (Entropy):**<br>$$Gain(S, A) = Entropy(S) - \sum \frac{\|S_v\|}{\|S\|} Entropy(S_v)$$ |
| **3. การนำ Attribute เดิมมาใช้ซ้ำ (Reuse Attribute)** | **สามารถนำกลับมาใช้ซ้ำได้ (✓ Reuse A):** เช่น กิ่งแรกทดสอบ $x > 200$, ในกิ่งลูกถัดไปสามารถทดสอบคุณลักษณะเดิมอีกได้ เช่น $x > 500$ | **ห้ามนำกลับมาใช้ซ้ำ (✗ Reuse A):** เมื่อใช้คุณลักษณะใดแบ่งโหนดไปแล้ว ในกิ่งย่อยด้านล่างจะไม่นำคุณลักษณะเดิมมาทดสอบซ้ำอีก |
| **4. ชนิดของข้อมูลและงาน** | รองรับทั้งค่าต่อเนื่อง (Continuous) และค่าไม่ต่อเนื่อง ทำได้ทั้ง **Classification** และ **Regression** | ดั้งเดิมรองรับเฉพาะค่าไม่ต่อเนื่อง (Categorical/Discrete) และทำเฉพาะ **Classification** |

---

## บทที่ 2 (02.pdf): Neural Networks: Perceptron Vector Form & Matrix Backprop

### 2.1 เพอร์เซปตรอนในรูปเวกเตอร์ (Vector Form) และเทคนิค Duda-Hart Normalization

อาจารย์ได้สอนวิธีทำโจทย์คำนวณมือการฝึกเพอร์เซปตรอนด้วยเวกเตอร์:

![Perceptron Vector Note](images/02_page_01.png)

#### 📝 ตารางโจทย์ตัวอย่าง:
กำหนดข้อมูลฝึกฝน 5 ตัวอย่าง และเวกเตอร์คุณลักษณะ 3 มิติ $(A_1, A_2, A_3)$ โดยเพิ่มค่า Bias ($x_0 = 1$ หรือช่องสุดท้าย $= 1$):

$$\vec{x} = \begin{bmatrix} A_1 \\ A_2 \\ A_3 \\ 1 \end{bmatrix}, \quad \vec{w}_0 = \begin{bmatrix} -1 \\ 0 \\ 1 \\ 1 \end{bmatrix}$$

| # | $A_1$ | $A_2$ | $A_3$ | Target $y$ | เวกเตอร์คุณลักษณะเดิม | เวกเตอร์หลังทำ Normalization (คูณ $-1$ ตัวอย่างลบ) |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| 1 | 1 | 1 | 0 | **+** | $[1, 1, 0, 1]^T$ | $\vec{x}_1 = [1, 1, 0, 1]^T$ |
| 2 | 2 | 3 | 1 | **+** | $[2, 3, 1, 1]^T$ | $\vec{x}_2 = [2, 3, 1, 1]^T$ |
| 3 | 3 | 2 | 2 | **+** | $[3, 2, 2, 1]^T$ | $\vec{x}_3 = [3, 2, 2, 1]^T$ |
| 4 | -8 | -5 | 3 | **-** | $[-8, -5, 3, 1]^T$ | $\vec{x}_4 = [8, 5, -3, -1]^T$ |
| 5 | -7 | -6 | 1 | **-** | $[-7, -6, 1, 1]^T$ | $\vec{x}_5 = [7, 6, -1, -1]^T$ |

> 🔑 **เทคนิคสำคัญของอาจารย์ (Duda & Hart):**
> การนำเวกเตอร์ของตัวอย่างลบ ($y = -1$) มาคูณด้วย $-1$ ทุกช่อง จะช่วยแปลงเงื่อนไขการทำนายให้เป็นรูปแบบเดียวกันหมดคือ: **"ถ้าทำนายถูกต้อง ผลคูณ Dot Product ต้องมากกว่าศูนย์เสมอ ($\vec{w} \cdot \vec{x} > 0$)"**

#### 🔢 การคำนวณรอบที่ 0 (Initial Evaluation):
ทดสอบตัวอย่างแรก $\vec{x}_1$:
$$\vec{w}_0 \cdot \vec{x}_1 = (-1)(1) + (0)(1) + (1)(0) + (1)(1) = -1 + 0 + 0 + 1 = 0$$
* เนื่องจากผลคูณ $= 0 \le 0$ ถือว่า **ทายผิด (Misclassified)**
* ต้องปรับค่าน้ำหนักตามกฎ Perceptron Update ($\eta = 0.1$ หรือ $\eta = 1$):
$$\vec{w}_1 = \vec{w}_0 + \eta \vec{x}_1$$

---

### 2.2 การพิสูจน์อนุพันธ์ของฟังก์ชัน Sigmoid ทีละสเต็ป (คณิตศาสตร์ออกสอบบ่อย)

อาจารย์ได้แสดงวิธีหาอนุพันธ์ย่อยของ Sigmoid เพื่อใช้ใน Backpropagation:

$$\sigma(x) = \frac{1}{1 + e^{-x}} = (1 + e^{-x})^{-1}$$

เมื่อทำการหาอนุพันธ์โดยใช้กฎลูกโซ่ (Chain Rule):
$$\frac{d\sigma(x)}{dx} = \frac{d}{dx} (1 + e^{-x})^{-1} = -1(1 + e^{-x})^{-2} \cdot \frac{d}{dx}(1 + e^{-x})$$
$$= -1(1 + e^{-x})^{-2} \cdot (-e^{-x}) = \frac{e^{-x}}{(1 + e^{-x})^2}$$

จัดรูปโดยบวก 1 และลบ 1 ในเศษ:
$$= \frac{1 + e^{-x} - 1}{(1 + e^{-x})^2} = \frac{(1 + e^{-x}) - 1}{(1 + e^{-x})^2} = \frac{1}{1 + e^{-x}} - \frac{1}{(1 + e^{-x})^2}$$
$$= \frac{1}{1 + e^{-x}} \left( 1 - \frac{1}{1 + e^{-x}} \right)$$

$$\therefore \frac{d\sigma(x)}{dx} = \sigma(x) \cdot (1 - \sigma(x))$$

---

### 2.3 การคำนวณ Backpropagation ในรูปเมทริกซ์ (Matrix Form)

![Backpropagation Matrix Note](images/02_page_02.png)

อาจารย์ได้สาธิตการคำนวณโครงข่ายประสาทเทียมขนาด **2-2-1** (2 Inputs, 2 Hidden, 1 Output) ด้วย Mini-batch / Batch:

#### 1. Forward Pass:
* ป้อนอินพุต $X = [x_1, x_2] = [1, 1]$ โดยเป้าหมาย $y = 1$
* คำนวณ Hidden Layer:
  $$\text{Net}_h = X \cdot W_{in} + \text{bias} \rightarrow \text{Net}_h = [-0.7, -0.7]$$
  $$O_h = \sigma(\text{Net}_h) = [0.33, 0.33] \quad (\text{หรือ } 0.67)$$
* คำนวณ Output Layer:
  $$\text{Net}_o = O_h \cdot W_{hid} + \text{bias} = 0.134$$
  $$O = \sigma(0.134) = 0.55$$

#### 2. Backward Pass & Weight Update:
* คำนวณ Error Term ของ Output ($\delta_k$):
  $$\delta_k = (y - O) \cdot O(1 - O) = (1 - 0.55) \cdot 0.55(1 - 0.55) = 0.45 \cdot 0.2475 \approx 0.111$$
* กฎการปรับค่าน้ำหนักในรูปเมทริกซ์:
  $$W' = W + \eta \cdot \delta \cdot X$$
  $$W = \begin{bmatrix} 0.1 & 0.2 \end{bmatrix} + 0.1 \begin{bmatrix} 0.11 & -0.13 \end{bmatrix} \begin{bmatrix} 1 & 1 \\ -1 & -1 \end{bmatrix}$$
  $$= \begin{bmatrix} 0.1 & 0.2 \end{bmatrix} + \begin{bmatrix} 0.024 & 0.024 \end{bmatrix} = \mathbf{\begin{bmatrix} 0.124 & 0.224 \end{bmatrix}}$$

---

### 2.4 การออกแบบโครงข่ายสำหรับการจำแนกสัตว์ 3 ประเภท (One-Hot Target)

![Animal Classification Neural Network](images/02_page_07.png)

อาจารย์ยกตัวอย่างโจทย์ออกแบบโครงข่ายจำแนกสัตว์ 3 ชนิด:
* สุนัข (Dog): 4 ขา, 0 แขน, เสียงเห่า (bok)
* แมว (Cat): 4 ขา, 0 แขน, เสียงร้อง (meaw)
* ลิง (Monkey): 2 ขา, 2 แขน, เสียงร้อง (meaw)

#### 📐 การกำหนดขนาด Layer ของโครงข่าย:
* **Input Layer = 3 โหนด:** `#leg` (จำนวนขา), `#arm` (จำนวนแขน), `voice` (รหัสเสียง)
* **Hidden Layer = 2 โหนด:** สร้างฟีเจอร์ใหม่แยกกลุ่ม
* **Output Layer = 3 โหนด (One-hot encoding):**
  * สุนัข $\rightarrow [1, 0, 0]^T$
  * แมว $\rightarrow [0, 1, 0]^T$
  * ลิง $\rightarrow [0, 0, 1]^T$

---

## บทที่ 3 (03.pdf): Clustering: K-Means & Fuzzy C-Means (FCM)

### 3.1 การเปรียบเทียบ Supervised vs Unsupervised Learning

![Clustering Overview](images/03_page_01.png)

* **Supervised Learning (Classification / Regression):**
  * มีข้อมูลนำเข้า $X$ และมีเฉลยเป้าหมาย $Y$ (Label)
  * มีฟังก์ชัน Loss ชัดเจนจากการเปรียบเทียบผลทำนาย $\hat{Y}$ กับ $Y$ จริง
* **Unsupervised Learning (Clustering):**
  * มีเฉพาะข้อมูลนำเข้า $X$ **ไม่มีเฉลย $Y$**
  * คำนวณ Loss จากการกระจายตัวของข้อมูลภายในกลุ่ม (Compactness / SSE)

---

### 3.2 ตัวอย่างโจทย์คำนวณมือ K-Means (Iter 1 & Iter 2)

อาจารย์ยกตัวอย่างชุดข้อมูล 4 จุด มิติ 3 คุณลักษณะ $(A_1, A_2, A_3)$ และเลือก $k = 2$:

| จุดข้อมูล | $A_1$ | $A_2$ | $A_3$ |
| :---: | :---: | :---: | :---: |
| $x_1$ | 1 | 1 | 2 |
| $x_2$ | 0 | 0 | 1 |
| $x_3$ | 5 | 4 | 3 |
| $x_4$ | 6 | 3 | 2 |

กำหนด Centroid เริ่มต้น:
$$C_1 = [1, 1, 2], \quad C_2 = [0, 0, 1]$$

#### 🔄 Iteration 1: คำนวณระยะทาง Manhattan ($L_1$ Distance)
สูตร: $D(x, C) = |A_1 - C_{1}| + |A_2 - C_{2}| + |A_3 - C_{3}|$

| จุด | ระยะไปยัง $C_1[1, 1, 2]$ | ระยะไปยัง $C_2[0, 0, 1]$ | คลัสเตอร์ที่เลือก |
| :---: | :--- | :--- | :---: |
| $x_1$ | $\|1-1\| + \|1-1\| + \|2-2\| = \mathbf{0}$ | $\|1-0\| + \|1-0\| + \|2-1\| = 3$ | **กลุ่ม 1 ($C_1$)** |
| $x_2$ | $\|0-1\| + \|0-1\| + \|1-2\| = 3$ | $\|0-0\| + \|0-0\| + \|1-1\| = \mathbf{0}$ | **กลุ่ม 2 ($C_2$)** |
| $x_3$ | $\|5-1\| + \|4-1\| + \|3-2\| = 4 + 3 + 1 = 8$ | $\|5-0\| + \|4-0\| + \|3-1\| = 5 + 4 + 2 = 11$ | **กลุ่ม 1 ($C_1$)** |
| $x_4$ | $\|6-1\| + \|3-1\| + \|2-2\| = 5 + 2 + 0 = 7$ | $\|6-0\| + \|3-0\| + \|2-1\| = 6 + 3 + 1 = 10$ | **กลุ่ม 1 ($C_1$)** |

สรุปสมาชิกหลังรอบที่ 1:
* กลุ่ม 1 มีสมาชิก: $\{x_1, x_3, x_4\}$
* กลุ่ม 2 มีสมาชิก: $\{x_2\}$

#### 🔄 Iteration 2: ปรับ Centroid ใหม่
* $C_{1\_new} = \text{Mean}(x_1, x_3, x_4) = \left[ \frac{1+5+6}{3}, \frac{1+4+3}{3}, \frac{2+3+2}{3} \right] = \mathbf{[4.0, 2.67, 2.33]}$
* $C_{2\_new} = x_2 = \mathbf{[0, 0, 1]}$

---

### 3.3 Fuzzy C-Means (FCM) vs Hard K-Means

![Fuzzy C-Means Note](images/03_page_02.png)
![FCM Constraint Note](images/03_page_05.png)

อาจารย์เน้นย้ำความแตกต่างระหว่าง **Hard** กับ **Soft (Fuzzy)**:

1. **พารามิเตอร์ Fuzziness ($m$):** มักกำหนดค่า $m > 1$ โดยทั่วไปใช้ $m \approx 2$
2. **เมทริกซ์ระดับความเป็นสมาชิก ($\mu_{ki}$):**
   * **Hard Clustering (K-Means):** ข้อมูลจุดหนึ่งต้องสังกัดเพียง 1 กลุ่มเท่านั้น (ค่าเป็น 0 หรือ 1)
   * **Soft Clustering (FCM):** ข้อมูลสามารถสังกัดได้หลายกลุ่มพร้อมกันตามค่าน้ำหนักความน่าจะเป็น
3. **กฎเหล็กของเมทริกซ์สมาชิก FCM (ออกสอบ!):**
   > **ผลรวมของระดับความเป็นสมาชิกของจุดข้อมูลเดียวกัน ข้ามทุกคลัสเตอร์ (ผลรวมตามแนวนอน / แถว) จะต้องเท่ากับ 1 เสมอ:**
   $$\sum_{k=1}^K \mu_{ki} = 1$$

ตัวอย่างจากตารางของอาจารย์:
* จุด $x_1: \mu = [0.6, 0.3, 0.1] \rightarrow 0.6 + 0.3 + 0.1 = \mathbf{1.0}$
* จุด $x_2: \mu = [0.3, 0.4, 0.3] \rightarrow 0.3 + 0.4 + 0.3 = \mathbf{1.0}$
* จุด $x_3: \mu = [0.2, 0.3, 0.5] \rightarrow 0.2 + 0.3 + 0.5 = \mathbf{1.0}$

เงื่อนไขนี้แก้สมการความเหมาะสมด้วยวิธี **Lagrange Multiplier:**
$$\mathcal{L} = J_m + \sum_{i=1}^N \lambda_i \left( \sum_{k=1}^K \mu_{ki} - 1 \right) = 0$$

---

## บทที่ 4 (04.pdf): Regression: Linear, Polynomial & Matrix Normal Equation

### 4.1 เกณฑ์ชี้วัดความผิดพลาด MAE vs MSE

![Regression Metrics](images/04_page_01.png)

| เกณฑ์ชี้วัด | สูตรคณิตศาสตร์ | คุณสมบัติ & พฤติกรรม |
| :--- | :---: | :--- |
| **MAE (Mean Absolute Error)** | $$\frac{1}{N}\sum_{i=1}^N \|y_i - \hat{y}_i\|$$ | • มีหน่วยเดิมเดียวกับข้อมูลจริง<br>• มีความทนทานต่อข้อมูลผิดปกติ (Robust to Outliers)<br>• กราฟเป็นรูปตัว $V$ ไม่สามารถหาอนุพันธ์ที่จุด $x=0$ ได้ตรงๆ |
| **MSE (Mean Squared Error)** | $$\frac{1}{N}\sum_{i=1}^N (y_i - \hat{y}_i)^2$$ | • ขยายโทษของความผิดพลาดขนาดใหญ่ (ยกกำลังสอง)<br>• กราฟเป็นรูปพาราโบลาพาราโบลา $x^2$ สามารถหาอนุพันธ์ได้ง่าย ($f'(x) = 0$ ได้คำตอบ Closed-form ทันที) |

---

### 4.2 สมการ Least Squares Normal Equation & Regularization ($\varepsilon I$)

![Least Squares Matrix Form](images/04_page_02.png)
![Matrix Regularization](images/04_page_05.png)

อาจารย์แสดงการจัดข้อมูลลงเมทริกซ์เพื่อแก้สมการถดถอยเชิงเส้นด้วย Normal Equation:

$$X = \begin{bmatrix} x_1 & x_2 & x_3 & \dots & x_N \\ 1 & 1 & 1 & \dots & 1 \end{bmatrix}_{2 \times N}, \quad Y = \begin{bmatrix} y_1 & y_2 & y_3 & \dots & y_N \end{bmatrix}_{1 \times N}$$

สมการเส้นตรง: $Y = R \cdot X$ เมื่อหาค่าน้ำหนัก $R = [w_1, w_0]$:
$$R = Y X^T (X X^T)^{-1}$$

#### ⚠️ ปัญหา Matrix Inversion และการเติม Regularization ($\varepsilon I$):
ในทางปฏิบัติ เมทริกซ์ $(X X^T)$ อาจเกิดปัญหา **Singular Matrix (ดีเทอร์มิแนนต์เป็นศูนย์ หาอินเวอร์สไม่ได้)** หรือเกิดภาวะ **Ill-conditioned (ค่าน้อยมากจนผลคำนวณแกว่ง)**:
อาจารย์จึงสอนเทคนิค **Ridge Regression (Tikhonov Regularization):**
$$(X X^T) \rightarrow \mathbf{(X X^T + \varepsilon I)}$$
โดยเติมค่าคงที่เล็กๆ $\varepsilon$ ลงบนแนวทแยงมุมหลัก (Diagonal) ผ่าน Identity Matrix $I$:
$$\begin{bmatrix} a & 0 & 0 \\ 0 & b & 0 \\ 0 & 0 & c \end{bmatrix} + \begin{bmatrix} \varepsilon & 0 & 0 \\ 0 & \varepsilon & 0 \\ 0 & 0 & \varepsilon \end{bmatrix} = \begin{bmatrix} a+\varepsilon & 0 & 0 \\ 0 & b+\varepsilon & 0 \\ 0 & 0 & c+\varepsilon \end{bmatrix}$$
ช่วยให้หา Inverse ได้เสมอและลดปัญหา Overfitting!

---

### 4.3 การถดถอยพหุนาม (Polynomial Regression) และทริคการนับจุดกลับตัว

![Polynomial Regression Note](images/04_page_03.png)

อาจารย์สอนเทคนิคการจำลักษณะกราฟพหุนามตามดีกรี (Degree):

$$y = a_1 x^n + a_2 x^{n-1} + a_3 x^{n-2} + \dots + a_n$$

| ดีกรี (Degree $n$) | ชนิดของกราฟ | จำนวนจุดกลับตัว / จุดหัก (Bends / Extrema) |
| :---: | :--- | :---: |
| **Degree 1** | เส้นตรง (Linear: $y = ax + b$) | **0 ครั้ง (ไม่หัก)** |
| **Degree 2** | พาราโบลา (Parabola: $y = ax^2 + bx + c$) | **หัก 1 ครั้ง** |
| **Degree 3** | กราฟกำลังสาม (Cubic) | **หัก 2 ครั้ง** |
| **Degree $n$** | กราฟพหุนามดีกรี $n$ | **หักได้สูงสุด $n - 1$ ครั้ง** |

> 💡 **ข้อควรระวังเรื่อง Overfitting:** หากกำหนด Degree สูงเกินไป กราฟจะเกิดรอยหักเลี้ยวเพื่อวิ่งผ่านจุดข้อมูลครบทุกจุด ซึ่งทำให้ค่าความคลาดเคลื่อนบน Training Set ต่ำมาก แต่ทำนายข้อมูลใหม่แย่มาก (สูญเสีย Generalization)

---

## บทที่ 5 (05.pdf): K-NN & Vector Mathematics & Distance Metrics

### 5.1 การวัดระยะทางเชิงมุม (Cosine Similarity vs Euclidean Distance)

![Vector Distance Geometry](images/05_page_01.png)

ในปริภูมิเวกเตอร์ การวัดความใกล้เคียงระหว่างตัวอย่าง 2 จุดทำได้ 2 มุมมอง:
1. **ระยะทางเชิงกายภาพ (Euclidean Distance):** วัดความยาวของเส้นตรงที่เชื่อมระหว่างจุดปลายเวกเตอร์ (อ่อนไหวต่อขนาด Magnitude ของข้อมูล)
2. **ความคล้ายเชิงมุม (Cosine Similarity):** วัดเฉพาะมุม $\theta$ ระหว่างทิศทางของเวกเตอร์ โดยไม่สนใจความยาว:

$$\vec{a} \cdot \vec{b} = \|\vec{a}\| \|\vec{b}\| \cos\theta \implies \cos\theta = \frac{\vec{a} \cdot \vec{b}}{\|\vec{a}\| \|\vec{b}\|}$$

จำนวนคู่ที่ต้องคำนวณระยะทางในข้อมูล $N$ จุด:
$$\binom{N}{2} = \frac{N!}{2!(N-2)!}$$
(หากมี 3 เวกเตอร์ จะต้องเปรียบเทียบ $\frac{3!}{2! 1!} = 3$ คู่ คือ $|\theta_a - \theta_b|, |\theta_b - \theta_c|, |\theta_a - \theta_c|$)

---

### 5.2 ตัวอย่างโจทย์คำนวณมือ k-NN บน Tabular Data (ข้อสอบออกจริง!)

![k-NN Tabular Calculation](images/05_page_01.png)
![k-NN Tabular Exam Problem](images/05_page_04.png)

กำหนดตารางข้อมูลฝึกฝน 3 ตัวอย่าง และมีจุดทดสอบ (Query Point #4):

| # | $A_1$ | $A_2$ | $A_3$ | Target |
| :---: | :---: | :---: | :---: | :---: |
| **1** | 1 | 0 | 2 | **Y** |
| **2** | 2 | -1 | -3 | **N** |
| **3** | 3 | 1 | 0 | **N** |
| **4 (Query)** | **0** | **1** | **1** | **?** |

#### 🔢 คำนวณระยะทาง Squared Euclidean Distance ไปยังจุดทดสอบ #4:
$$D^2(x_4, x_i) = (A_{1,4} - A_{1,i})^2 + (A_{2,4} - A_{2,i})^2 + (A_{3,4} - A_{3,i})^2$$

1. **ระยะทางไปยังจุด #1:**
   $$D^2(4, 1) = (0 - 1)^2 + (1 - 0)^2 + (1 - 2)^2 = (-1)^2 + 1^2 + (-1)^2 = 1 + 1 + 1 = \mathbf{3}$$
2. **ระยะทางไปยังจุด #2:**
   $$D^2(4, 2) = (0 - 2)^2 + (1 - (-1))^2 + (1 - (-3))^2 = (-2)^2 + 2^2 + 4^2 = 4 + 4 + 16 = \mathbf{24}$$
3. **ระยะทางไปยังจุด #3:**
   $$D^2(4, 3) = (0 - 3)^2 + (1 - 1)^2 + (1 - 0)^2 = (-3)^2 + 0^2 + 1^2 = 9 + 0 + 1 = \mathbf{10}$$

#### 🏆 สรุปผลการทำนายตามค่า $k$:
* เรียงลำดับเพื่อนบ้านที่ใกล้จุด #4 ที่สุด: **จุด #1 (ระยะ 3) < จุด #3 (ระยะ 10) < จุด #2 (ระยะ 24)**
* **ถ้า $k = 1$:** เลือกเพื่อนบ้านที่ใกล้ที่สุดคือ จุด #1 (Target = Y) $\rightarrow$ **ทำนายผลเป็น Y 🎾**
* **ถ้า $k = 3$:** เลือกเพื่อนบ้าน 3 จุด ได้แก่ จุด #1 (Y), จุด #3 (N), จุด #2 (N)
  * โหวต: Y ได้ 1 เสียง, N ได้ 2 เสียง
  * $\rightarrow$ **ทำนายผลเป็น N 🚫**

---

### 5.3 ตระกูลระยะทางและรูปทรงเรขาคณิตของ $\ell_p$-norm

![Lp Norm Geometry](images/05_page_02.png)
![Mahalanobis Distance](images/05_page_03.png)

สูตรทั่วไปของ $\ell_p$-norm:
$$\ell_p = \left( \sum_{i=1}^d |x_i - y_i|^p \right)^{1/p}$$

อาจารย์ได้วาดรูปทรงของเส้นขอบเขตระยะทางเท่ากัน (Unit Contour) ที่มีเอกลักษณ์เฉพาะตัว:

| ค่าพารามิเตอร์ $p$ | ชนิดของระยะทาง | รูปร่างของระนาบระยะทางเท่ากัน (Unit Ball Contour) |
| :---: | :--- | :--- |
| **$p = 2$** | **Euclidean Distance ($\ell_2$)** | **วงกลมสมบูรณ์ (Circle)** ทุกจุดบนเส้นรอบวงมีระยะขจัดตามแนวเส้นตรงเท่ากัน |
| **$p = 1$** | **Manhattan Distance ($\ell_1$)** | **สี่เหลี่ยมข้าวหลามตัด (Diamond / Rhombus)** เดินตามบล็อกเมืองในแนวแกนตั้งฉาก |
| **$p = 0.5$** | **Fractional Norm ($\ell_{0.5}$)** | **รูปดาวสี่แฉกเว้า (Astroid / Concave Star)** ขอบเขตจะเว้าเข้าหาจุดศูนย์กลาง |
| **Mahalanobis** | **Mahalanobis Distance** | **วงรีตามแนวแกนกระจายตัว (Ellipse)** ปรับชดเชยตามความแปรปรวน (Variance $\sigma_x, \sigma_y$) และสหสัมพันธ์ (Covariance) |

---

### 5.4 การทำ Matrix Slicing ใน NumPy สำหรับแล็บปฏิบัติการ

![NumPy Slicing Note](images/05_page_07.png)

อาจารย์เน้นย้ำเทคนิคการดึงข้อมูลตารางในภาษา Python/NumPy เพื่อเตรียมข้อมูลเข้าโมเดล:

กำหนดเมทริกซ์ $A$ ขนาด $4 \times 4$:
$$A = \begin{bmatrix}
1 & 2 & 3 & 4 \\
5 & 6 & 7 & 8 \\
9 & 10 & 11 & 12 \\
13 & 14 & 15 & 16
\end{bmatrix}$$

* คำสั่ง **`A[1:, :2]`**:
  * แถว `1:` หมายถึง เอาตั้งแต่แถวดัชนี 1 จนถึงแถวสุดท้าย (แถวที่ 1, 2, 3)
  * คอลัมน์ `:2` หมายถึง เอาตั้งแต่ต้นจนถึงก่อนดัชนี 2 (คอลัมน์ที่ 0, 1)
  * ผลลัพธ์ที่ได้:
    $$\begin{bmatrix} 5 & 6 \\ 9 & 10 \\ 13 & 14 \end{bmatrix}$$

---

## 🎯 สรุปคำแนะนำสำหรับการเตรียมแผ่นจด A4 เข้าสอบ

จากการวิเคราะห์ลายมือของอาจารย์ทั้ง 5 ฉบับ แนะนำให้แบ่งพื้นที่บนกระดาษ A4 หน้า-หลังดังนี้:

### หน้าที่ 1 (ทฤษฎี & สูตรคำนวณหลัก):
1. **Decision Tree:** ตารางเปรียบเทียบ CART vs ID3 (Gini vs IG, Binary vs Multiway, Reuse) และตัวอย่างตาราง Parent Array
2. **Neural Networks:** ขั้นตอนการพิสูจน์อนุพันธ์ Sigmoid $\sigma(1-\sigma)$ และสูตรการอัปเดต Backprop Matrix Form $\delta = (y-o)o(1-o)$
3. **Perceptron:** กฎคูณลบกลับทิศทางของตัวอย่างลบ $\vec{x}_{neg} \leftarrow -\vec{x}$ และเงื่อนไข $\vec{w} \cdot \vec{x} \le 0$

### หน้าที่ 2 (ตัวอย่างโจทย์ตัวเลข & เทคนิคการคำนวณ):
1. **k-NN:** ตัวอย่างตารางคำนวณ Squared Euclidean และสูตร Cosine Similarity $\frac{\vec{a} \cdot \vec{b}}{\|\vec{a}\| \|\vec{b}\|}$
2. **Norms:** แผนภาพรูปทรง Contour ของ $\ell_2$ (วงกลม), $\ell_1$ (ข้าวหลามตัด), $\ell_{0.5}$ (ดาวเว้า), Mahalanobis (วงรี)
3. **Clustering:** ตารางคำนวณมือ K-Means รอบที่ 1-2 และกฎเหล็กของ Fuzzy C-Means แถวบวกกันได้ 1 ($\sum \mu_{ki} = 1$)
4. **Regression:** ทริคนับจุดกลับตัวของพหุนาม (Degree $n$ หักได้ $n-1$ ครั้ง), สูตร Normal Equation $R = Y X^T (X X^T + \varepsilon I)^{-1}$
