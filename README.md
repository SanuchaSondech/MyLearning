# MyLearning

คลังรวบรวมโค้ดและแบบฝึกหัดจากการเรียนในคลาสและการศึกษาด้วยตัวเอง แบ่งตามภาษา เฟรมเวิร์ก และสายงาน

## เนื้อหาและความรู้ในแต่ละโฟลเดอร์

### `html-css/`
พื้นฐานการสร้างโครงสร้างเว็บและจัดหน้าจอด้วย HTML และ CSS ตั้งแต่การทำ Resume, Fansite, E-Book ไปจนถึงการใช้ Bootstrap 5, jQuery, การจัดการ DOM และ Functional JavaScript

### `javascript/`
- **พื้นฐาน (`basics/`)**: ตัวแปร, โครงสร้างข้อมูล, JSON, DOM Manipulation และมินิเกมบนเว็บ
- **Backend (`nodejs/`)**: พื้นฐานการเขียนเซิร์ฟเวอร์ด้วย Node.js
- **Frontend (`react/`)**: การสร้าง UI แบบ Component ด้วย React และ Vite

### `java/`
- **พื้นฐาน (`basics/`)**: โครงสร้างภาษา Java, OOP, การจัดการ Exception, โครงสร้างข้อมูลและอัลกอริทึม (`SimpleGraph.java`), และ GUI ด้วย Java Swing + MVC Pattern
- **Web Backend (`spring-boot/`)**: พัฒนา REST API, CRUD, ระบบจัดการข้อมูลและเชื่อมต่อฐานข้อมูลด้วย Spring Boot

### `python/`
พื้นฐานภาษา Python (ตัวแปร, ตัวดำเนินการ, เงื่อนไข, ลูป, ฟังก์ชัน, List/Tuple/Set/Dictionary), การจัดการ Error (`try/except`), การอ่าน-เขียนไฟล์ TXT และ CSV, การแยกโมดูลใช้งาน รวมถึงมินิโปรเจกต์ `ScoreAnalyzer`

### `ml/` (Machine Learning & Computer Vision)
- **`MLClass/`**: โน้ตสรุปและแบบฝึกหัดจากวิชาเรียน Machine Learning
- **`means/` & `find_k/`**: การจัดกลุ่มข้อมูลแบบ Unsupervised Learning ด้วย K-Means, Fuzzy C-Means และการหาจำนวนกลุ่ม $K$ ที่เหมาะสม
- **`ensemble/`**: การรวมโมเดลหลายตัว (Ensemble Learning) และเปรียบเทียบประสิทธิภาพบนชุดข้อมูล `Iris.csv`
- **`Bayesian/`**: การจำแนกข้อความรีวิวด้วยแนวคิด Bayesian (`w_review_train.csv`)
- **`FaceDetec/` & `FaceCluster/`**: งาน Computer Vision ด้านการตรวจจับใบหน้า, เทรนโมเดลจำแนกใบหน้า และจัดกลุ่มใบหน้าจากกล้อง
- **`kaggle/`, `myLab/`, `sportsDay/`**: การวิเคราะห์ข้อมูล, Feature Engineering และสร้างโมเดลทำนายข้อมูลตาราง
- **`page/`**: หน้าเว็บนำเสนอผลงานของกลุ่มในรายวิชา

### `nlp/` (Natural Language Processing & Applied AI)
- **`week_1/` – `week_9/`**: พื้นฐาน NLP, การเตรียมข้อมูลข้อความ, วิเคราะห์ความรู้สึกภาษาไทยจากชุดข้อมูล `wisesight` (Positive / Neutral / Negative), สรุปและทำความเข้าใจเปเปอร์ *Attention Is All You Need* รวมถึงการทดสอบและเปรียบเทียบผลลัพธ์โมเดลภาษา (`nlp09_arena.ipynb`)
- **`lab_exam/`**: แบบฝึกหัดและโจทย์สอบปฏิบัติ (`Karaoke_Starter.ipynb`)
- **`project/` (SMS Scam Detection)**: ระบบตรวจจับข้อความ SMS หลอกลวงแบบครบวงจร ตั้งแต่รวบรวมชุดข้อมูล, เทรนโมเดลด้วย Scikit-Learn (`sms_pipeline.py`), ทำ API (`api/` + Firebase), หน้าเว็บ React + Vite (`web/`) ไปจนถึง GitHub Actions สำหรับ Deploy

## การรันใช้งานหลัง Clone

```bash
git clone https://github.com/SanuchaSondech/MyLearning.git
cd MyLearning
```

- **HTML/CSS & JS พื้นฐาน**: เปิดไฟล์ `index.html` ผ่านเบราว์เซอร์หรือ Live Server
- **Node.js / React**: เข้าโฟลเดอร์โปรเจกต์แล้วรัน `npm install` ตามด้วย `node index.js` (Node.js) หรือ `npm run dev` (React)
- **Java / Spring Boot**: คอมไพล์ไฟล์ `.java` ด้วย `javac` หรือรันโปรเจกต์ Spring Boot ด้วย `./mvnw spring-boot:run`
- **Python / ML / NLP**: รันไฟล์ `.py` ด้วย `python <filename>.py` หรือเปิดไฟล์ `.ipynb` ผ่าน Jupyter Notebook / VS Code