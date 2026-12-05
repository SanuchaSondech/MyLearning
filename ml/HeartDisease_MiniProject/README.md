# 🩺 Heart Disease Classification & Feature Normalization Study
> **มินิโปรเจกต์รายวิชา Machine Learning**  
> ศึกษาผลกระทบของการทำ Feature Scaling / Normalization เปรียบเทียบกับข้อมูลดิบที่ยังไม่ได้ Normalize

---

## 📁 โครงสร้างโปรเจกต์ (Project Structure)
```
HeartDisease_MiniProject/
├── heart_disease_raw.csv                       # ชุดข้อมูลดิบ Unnormalized จาก UCI (303 แถว x 14 คอลัมน์)
├── heart_disease_project.ipynb                 # Jupyter Notebook ฉบับสมบูรณ์ พร้อมคำอธิบายภาษาไทย
├── main.py                                     # Python Script แบบรันครั้งเดียวจบ แสดงผลและเซฟกราฟอัตโนมัติ
├── unnormalized_vs_normalized_distribution.png # กราฟเปรียบเทียบ Boxplot ก่อนและหลัง Scaling
└── model_comparison.png                        # กราฟแท่งเปรียบเทียบ Accuracy ของ 4 โมเดล
```

---

## 📊 ผลการทดลองจริง (Experiment Results)

### ตารางเปรียบเทียบ Accuracy (%)

| Model | 1. Raw Data (Unnormalized) | 2. Min-Max Scaler [0, 1] | 3. Standard Scaler (Z-Score) | ผลต่าง (Change) |
| :--- | :---: | :---: | :---: | :---: |
| **k-NN ($k=5$)** | **70.49%** | **80.33%** | **88.52%** | **+18.03% 🚀** |
| **Logistic Regression** | 86.89% *(Warning)* | 85.25% | 86.89% | ลู่เข้าเสถียรขึ้น |
| **Decision Tree** | 78.69% | 78.69% | 78.69% | ไม่เปลี่ยนแปลง (Scale-Invariant) |
| **Random Forest** | 88.52% | 90.16% | 88.52% | เสถียรสูง |

---

## 💡 ประเด็นวิเคราะห์และสรุปสำหรับเขียนรายงาน (Key Takeaways)
1. **k-NN ได้รับผลบวกมากที่สุด (+18.03%):**
   * ข้อมูลดิบ `chol` (คอเลสเตอรอล) มีค่าสูงถึง 564 ในขณะที่ `oldpeak` มีค่าเพียง 0.0 - 6.2
   * ระยะทาง Euclidean Distance ถูกฟีเจอร์สเกลใหญ่กลืนหมด เมื่อทำ Standardization ทุกฟีเจอร์มีสิทธิส่งผลต่อน้ำหนักระยะทางเท่าเทียมกัน
2. **Decision Tree และ Random Forest ไม่สะทกสะท้าน:**
   * เพราะอัลกอริทึมของต้นไม้พิจารณา Threshold ทีละฟีเจอร์เดี่ยวๆ (Feature-wise split) จึงมีคุณสมบัติ Scale-Invariant
3. **Logistic Regression บน Raw Data เกิด `ConvergenceWarning`:**
   * สเกลที่ต่างกันมากทำให้พื้นผิว Loss function เป็นทรงรีแบนยาว Gradient Descent เดินสะบัดไปมาจนลู่เข้าช้า เมื่อทำ Scaling ผิวจะเป็นทรงกลมทำให้ลู่เข้าหาจุดต่ำสุดได้ง่าย
