import cv2
import os

cap = cv2.VideoCapture(0, cv2.CAP_DSHOW)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
# name = 'Nut'
name = input('Enter your name: ')
save_dir = os.path.join(BASE_DIR, name)
os.makedirs(save_dir, exist_ok=True)

def single_shot(save_dir, face, i):
    img_path = os.path.join(save_dir, f'{i}.jpg')
    cv2.imwrite(img_path, face)
    return i + 1

def multi_shot(i):
    print("กำลังถ่ายภาพอัตโนมัติ 100 รูป...")
    for count in range(100):
        ret, frame = cap.read()
        if not ret:
            break
        face = cv2.cvtColor(frame[100:380, 210:430, :], cv2.COLOR_BGR2GRAY)
        img_path = os.path.join(save_dir, f'{i}.jpg')
        cv2.imwrite(img_path, face)
        i += 1

        # แสดงสถานะบนหน้าจอขณะถ่ายอัตโนมัติ (กรอบสีเขียว + นับจำนวนรูป)
        cv2.rectangle(frame, (210, 100), (430, 380), (0, 255, 0), 2)
        cv2.putText(frame, f'Auto: {count + 1}/100', (30, 50),
                    cv2.FONT_HERSHEY_SIMPLEX, 1, (0, 255, 0), 2)
        cv2.imshow('frame', frame)
        cv2.imshow('face', face)

        # หน่วงเวลา 100 ms ต่อ 1 รูป (สามารถกด q หรือ Esc เพื่อยกเลิกได้)
        k = cv2.waitKey(100) & 0xFF
        if k == ord('q') or k == 27:
            print("ยกเลิกการถ่ายอัตโนมัติ")
            break
    print(f"เสร็จสิ้น! บันทึกภาพเรียบร้อย ทั้งหมด {i - 1} รูป")
    return i 


i = len(os.listdir(save_dir)) + 1   # ต่อเลขจากภาพที่มีอยู่ ไม่ทับของเดิม
while True:
    ret, frame = cap.read()
    cv2.rectangle(frame, (210,100), (430,380), (0,0,255), 2)
    face = cv2.cvtColor(frame[100:380, 210:430, :], cv2.COLOR_BGR2GRAY)
    cv2.imshow('frame', frame)
    cv2.imshow('face', face)
    key = cv2.waitKey(1) & 0xFF
    # กด s เพื่อถ่ายรูปทีละรูป
    if (key == ord('s')):
        i = single_shot(save_dir, face, i) 
    # กด a เพื่อถ่ายรูปอัตโนมัติด้วยความเร็ว 1 รูปต่อ 100 ms เป็นเวลา 10 วินาที (ได้ 100 รูป)
    elif key == ord('a'):
        i = multi_shot(i)
    # กด q หรือ Esc หรือ X ปิดหน้าต่าง = ออก
    elif key == ord('q') or (key == 27) or (cv2.getWindowProperty('frame', cv2.WND_PROP_VISIBLE) < 1):   
        break      
 
cap.release()
cv2.destroyAllWindows()

