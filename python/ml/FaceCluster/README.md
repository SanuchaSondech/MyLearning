# FaceCluster

จัดกลุ่มใบหน้าเพื่อนในห้องด้วย **K-Means** (เขียนเองด้วย NumPy) แล้วใช้ผลไปทายหน้าจากกล้องแบบ real-time

## ไฟล์

| ไฟล์ | หน้าที่ |
|---|---|
| `FaceCluster.py` | หาใบหน้าด้วย Haar Cascade → เตรียมภาพ → จัดกลุ่มด้วย K-Means → บันทึก `model.npz` และแสดงผลแต่ละกลุ่ม |
| `Camera.py` | เปิดกล้อง หาใบหน้า แล้วบอกว่าอยู่กลุ่มไหน และคล้ายเพื่อนคนไหนที่สุด (ต้องรัน `FaceCluster.py` ก่อน) |

## วิธีการ

1. **หาใบหน้า:** Haar Cascade (`scaleFactor=1.1`, `minNeighbors=5`) เติมขอบภาพก่อนเพื่อให้หาหน้าที่ชิดขอบได้
2. **เตรียมภาพ:** แปลงเป็นขาวดำ ตัดขอบ 1/8 (เอาผม/พื้นหลังออก) → resize 64×64 → `equalizeHist` → z-score
   ได้เวกเตอร์ 4096 มิติต่อรูป
3. **K-Means:** `K = 4`, ระยะ `d` = Squared Euclidean, วน 100 รอบ
   (หลังทำ z-score ทุกเวกเตอร์ยาวเท่ากัน จึงให้ผลเหมือน Cosine distance)

## วิธีรัน

```bash
pip install opencv-python numpy matplotlib
python FaceCluster.py   # สร้าง model.npz
python Camera.py        # กด q เพื่อออก
```

> ชุดข้อมูลรูปเพื่อนไม่ได้อัปโหลดขึ้น repo นี้เพื่อความเป็นส่วนตัว
> ให้ใส่รูปของตัวเองไว้ในโฟลเดอร์ `Data_set_CAI_sec.เช้า/` และแก้รายชื่อไฟล์ใน `FaceCluster.py`
