import cv2
import numpy as np
import matplotlib.pyplot as plt

K = 4   # จำนวนกลุ่ม
folder = "Data_set_CAI_sec.เช้า/"
files = [
    "6752300046_Taer.jpg", "6752300135_Mek.jpg.jpg", "6752300186_Bank.jpg",
    "6752300194 Teerapat.jpg", "6752300216_Jack.jpg", "6752300313_Arm.jpg",
    "6752300364_nut.jpg", "6752300381_Kang.jpg", "6752300411_tine.jpg",
    "6752300488_Mew.jpg", "6752300496_Max.jpg", "6752300534_Kong.jpg",
    "6752300542_Soda.jpg", "6752300607_First.jpg", "6752300658_jimmy.png",
    "6752300666_tonkla.jpg", "6752300712_Ter.jpg", "6752300780_Gumpun.jpg",
    "6752300844_Ice.jpg", "6752300861_Phai.jpg", "6752300879_T.jpg",
    "6752300968_Pang.jpg", "6752301174_Praewa.jpg", "6752301255_Poom.png",
    "675230129_Panda.png", "6752301336_Film.jpg", "67523301271_Rem.jpg",
]
detector = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")


def prep(face):
    h, w = face.shape
    face = face[h // 8:-h // 8, w // 8:-w // 8]          # ตัดผม/พื้นหลังออก เหลือกลางหน้า
    face = cv2.equalizeHist(cv2.resize(face, (64, 64)))
    z = face.flatten().astype(float)
    return (z - z.mean()) / z.std()                     # ปรับแสงให้เท่ากันทุกรูป


def kmeans(X, k, n_iter=100):
    np.random.seed(0)
    c = X[np.random.choice(len(X), k, replace=False)]   # สุ่มรูปมาเป็น center เริ่มต้น
    for _ in range(n_iter):
        d = np.sum((X[:, None] - c) ** 2, axis=2)       # ระยะจากทุกรูปไปทุก center
        label = np.argmin(d, axis=1)                    # จัดรูปเข้ากลุ่มที่ใกล้ที่สุด
        c = np.array([X[label == j].mean(axis=0) for j in range(k)])   # ย้าย center ไปค่าเฉลี่ยของกลุ่ม
    return label, c


X, faces, names = [], [], []
for f in files:
    img = cv2.imdecode(np.fromfile(folder + f, np.uint8), 0)   # 0 = ขาวดำ (imdecode อ่านชื่อไทยได้)
    p = img.shape[0] // 4
    img = cv2.copyMakeBorder(img, p, p, p, p, cv2.BORDER_REPLICATE)   # เติมขอบ ให้ Haar หาหน้าเจอ
    x, y, w, h = max(detector.detectMultiScale(img, 1.1, 5), key=lambda r: r[2] * r[3])
    X.append(prep(img[y:y + h, x:x + w]))
    faces.append(cv2.resize(img[y:y + h, x:x + w], (64, 64)))
    names.append(f.split(".")[0].replace(" ", "_").split("_")[-1])   # เอาแค่ชื่อเล่น
X = np.array(X)
print(X.shape)

label, c = kmeans(X, K)
np.savez("model.npz", X=X, label=label, c=c, names=names)   # เก็บไว้ให้ Camera_simple.py ใช้

cols = max(np.bincount(label))
for j in range(K):
    member = np.where(label == j)[0]
    print("กลุ่ม", j, [names[i] for i in member])
    for n, i in enumerate(member):
        plt.subplot(K, cols, j * cols + n + 1)
        plt.imshow(faces[i], cmap="gray")
        plt.title(names[i], fontsize=7)
        plt.axis("off")
plt.show()
