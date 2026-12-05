import cv2
import numpy as np

data = np.load("model.npz")   # ได้จากการรัน FaceCluster_simple.py
X, label, c, names = data["X"], data["label"], data["c"], data["names"]
detector = cv2.CascadeClassifier(cv2.data.haarcascades + "haarcascade_frontalface_default.xml")


def prep(face):   # ต้องเตรียมหน้าแบบเดียวกับตอน train
    h, w = face.shape
    face = face[h // 8:-h // 8, w // 8:-w // 8]
    face = cv2.equalizeHist(cv2.resize(face, (64, 64)))
    z = face.flatten().astype(float)
    return (z - z.mean()) / z.std()


cap = cv2.VideoCapture(0)
while True:
    ret, frame = cap.read()
    if not ret:
        break
    gray = cv2.cvtColor(frame, cv2.COLOR_BGR2GRAY)
    for (x, y, w, h) in detector.detectMultiScale(gray, 1.1, 5, minSize=(80, 80)):
        z = prep(gray[y:y + h, x:x + w])
        group = np.argmin(np.sum((c - z) ** 2, axis=1))   # center ที่ใกล้สุด = กลุ่มของหน้านี้
        near = np.argmin(np.sum((X - z) ** 2, axis=1))    # รูปเพื่อนที่ใกล้สุด = หน้าคล้ายใคร
        cv2.rectangle(frame, (x, y), (x + w, y + h), (0, 255, 0), 2)
        cv2.putText(frame, f"Group {group}: {names[near]}", (x, y - 10),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
    cv2.imshow("frame", frame)
    if cv2.waitKey(1) & 0xFF == ord("q"):   # กด q เพื่อออก
        break
cap.release()
cv2.destroyAllWindows()
