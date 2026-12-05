"""
Mini-Project: Machine Learning Classification & The Impact of Feature Normalization
Dataset: Cleveland Heart Disease (UCI Machine Learning Repository)
Author: Student Project Template
"""

import os
import pandas as pd
import numpy as np
import matplotlib.pyplot as plt

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import MinMaxScaler, StandardScaler
from sklearn.neighbors import KNeighborsClassifier
from sklearn.linear_model import LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score, f1_score, classification_report, confusion_matrix

# ตั้งค่า style กราฟ
plt.style.use('ggplot')
plt.rcParams['font.family'] = 'DejaVu Sans'

print("=" * 70)
print(" 🩺 1. โหลดข้อมูล Heart Disease (Cleveland - UCI)")
print("=" * 70)

# 1. โหลดข้อมูลดิบ
df = pd.read_csv("heart_disease_raw.csv")
print(f"ขนาดข้อมูล: {df.shape[0]} ตัวอย่าง, {df.shape[1]} ฟีเจอร์")
print(df.head(5))

print("\n" + "=" * 70)
print(" 📊 2. พิสูจน์ว่าข้อมูล 'ยังไม่ได้ Normalize' (Unnormalized Verification)")
print("=" * 70)

# แสดงช่วงค่า Min, Max, Mean, Std ของคอลัมน์ที่เป็นตัวเลขต่อเนื่อง
numeric_cols = ["age", "trestbps", "chol", "thalach", "oldpeak"]
desc = df[numeric_cols].describe().T[["min", "mean", "std", "max"]]
print(desc.round(2))
print("""
[ข้อสังเกต]: 
- chol (คอเลสเตอรอล) มีค่าสูงถึง 564.00 std = 51.78
- trestbps (ความดันโลหิต) มีค่าสูงถึง 200.00 std = 17.60
- oldpeak (ST depression) มีค่าสูงสุดเพียง 6.20 std = 1.16
สเกลและหน่วยวัดต่างกันมาก หากไม่ Normalize คอลัมน์ chol จะครอบงำระยะทาง Euclidean ทั้งหมด!
""")

print("=" * 70)
print(" 🧹 3. ทำความสะอาดข้อมูล (Data Cleaning & Imputation)")
print("=" * 70)

print("จำนวน Missing values ก่อนจัดการ:")
missing = df.isnull().sum()
print(missing[missing > 0])

# เติมค่า Missing values ด้วย Mode (ฐานนิยม) เพราะเป็นตัวแปรแบบกลุ่ม
df['ca'] = df['ca'].fillna(df['ca'].mode()[0])
df['thal'] = df['thal'].fillna(df['thal'].mode()[0])
print("\nจัดการ Missing values สำเร็จ! (คงเหลือ Missing values = 0)")

# แยก Features และ Target
X = df.drop(columns=['target'])
y = df['target']

# แบ่ง Train / Test Split (80% / 20%) แบบ Stratified
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42, stratify=y
)
print(f"จำนวนข้อมูล Train: {X_train.shape[0]} แถว, Test: {X_test.shape[0]} แถว")

print("\n" + "=" * 70)
print(" ⚙️ 4. เตรียมชุดข้อมูล 3 รูปแบบ (Raw vs Min-Max vs Standardization)")
print("=" * 70)

# รูปแบบที่ 1: ข้อมูลดิบ (Unnormalized)
X_train_raw = X_train.copy()
X_test_raw = X_test.copy()

# รูปแบบที่ 2: Min-Max Scaling [0, 1]
minmax = MinMaxScaler()
X_train_minmax = minmax.fit_transform(X_train)
X_test_minmax = minmax.transform(X_test)

# รูปแบบที่ 3: Standardization (Z-score: mean=0, std=1)
standard = StandardScaler()
X_train_std = standard.fit_transform(X_train)
X_test_std = standard.transform(X_test)

# วาดกราฟเปรียบเทียบ Boxplot ก่อนและหลัง Normalize
fig, axes = plt.subplots(1, 3, figsize=(16, 5))

axes[0].boxplot([X_train_raw[col] for col in numeric_cols], tick_labels=numeric_cols)
axes[0].set_title("1. Raw (Unnormalized)\n[Vastly Different Scales]")
axes[0].set_ylabel("Original Units")

axes[1].boxplot(X_train_minmax[:, [0, 3, 4, 7, 9]], tick_labels=numeric_cols)
axes[1].set_title("2. Min-Max Scaled\n[Bounded to [0, 1]]")
axes[1].set_ylabel("Normalized Value")

axes[2].boxplot(X_train_std[:, [0, 3, 4, 7, 9]], tick_labels=numeric_cols)
axes[2].set_title("3. Standardized (Z-Score)\n[Mean = 0, Std = 1]")
axes[2].set_ylabel("Z-Score Value")

plt.tight_layout()
plt.savefig("unnormalized_vs_normalized_distribution.png", dpi=300)
print("บันทึกกราฟเปรียบเทียบการกระจายตัวลงไฟล์ 'unnormalized_vs_normalized_distribution.png' แล้ว")

print("\n" + "=" * 70)
print(" 🚀 5. ทดลองเทรนโมเดลและประเมินผลลัพธ์ (Model Training & Evaluation)")
print("=" * 70)

data_variants = {
    "1. Raw Data": (X_train_raw, X_test_raw),
    "2. Min-Max Scaler": (X_train_minmax, X_test_minmax),
    "3. Standard Scaler": (X_train_std, X_test_std)
}

models = {
    "k-NN (k=5)": KNeighborsClassifier(n_neighbors=5),
    "Logistic Regression": LogisticRegression(max_iter=1000, random_state=42),
    "Decision Tree": DecisionTreeClassifier(random_state=42, max_depth=4),
    "Random Forest": RandomForestClassifier(random_state=42, n_estimators=100)
}

results = []

for scale_name, (xtr, xte) in data_variants.items():
    for model_name, model in models.items():
        model.fit(xtr, y_train)
        preds = model.predict(xte)
        acc = accuracy_score(y_test, preds)
        f1 = f1_score(y_test, preds)
        results.append({
            "Scaler": scale_name,
            "Model": model_name,
            "Accuracy": acc,
            "F1-Score": f1
        })

res_df = pd.DataFrame(results)

# สร้าง Pivot Table แสดงผลลัพธ์
acc_table = res_df.pivot(index="Model", columns="Scaler", values="Accuracy")
print("\n--- สรุปผล Accuracy (ความแม่นยำ) ---")
print(acc_table.round(4) * 100)

f1_table = res_df.pivot(index="Model", columns="Scaler", values="F1-Score")
print("\n--- สรุปผล F1-Score ---")
print(f1_table.round(4))

# วาดกราฟแท่งเปรียบเทียบ
plt.figure(figsize=(10, 6))
bar_width = 0.25
indices = np.arange(len(models))

for i, (scale_name, group) in enumerate(res_df.groupby("Scaler")):
    plt.bar(indices + i * bar_width, group["Accuracy"] * 100, width=bar_width, label=scale_name)

plt.xlabel("Machine Learning Models", fontsize=12)
plt.ylabel("Accuracy (%)", fontsize=12)
plt.title("Comparison of Model Accuracy: Raw vs Normalized Data", fontsize=14, fontweight='bold')
plt.xticks(indices + bar_width, list(models.keys()), fontsize=11)
plt.ylim(50, 100)
plt.legend(title="Data Preprocessing")
plt.tight_layout()
plt.savefig("model_comparison.png", dpi=300)
print("\nบันทึกกราฟเปรียบเทียบโมเดลลงไฟล์ 'model_comparison.png' แล้ว")

print("\n" + "=" * 70)
print(" 💡 6. สรุปประเด็นสำคัญสำหรับเขียนในรายงานมินิโปรเจกต์")
print("=" * 70)
knn_raw = acc_table.loc["k-NN (k=5)", "1. Raw Data"] * 100
knn_std = acc_table.loc["k-NN (k=5)", "3. Standard Scaler"] * 100
print(f"1. k-NN: ข้อมูลดิบได้ {knn_raw:.2f}% แต่พอทำ Standard Scaler พุ่งขึ้นเป็น {knn_std:.2f}% (เพิ่มขึ้น +{knn_std - knn_raw:.2f}%)")
print("   -> อธิบาย: เพราะ k-NN คำนวณ Euclidean Distance หากไม่สเกล ฟีเจอร์ chol ที่มีหลักร้อยจะกลืนฟีเจอร์สำคัญอื่นจนหมด")
print("2. Decision Tree / Random Forest: ผลแทบไม่เปลี่ยนแปลง")
print("   -> อธิบาย: เพราะ Tree-based model ใช้การตัดเงื่อนไขทีละฟีเจอร์ (Feature-wise split) จึงเป็น Scale-invariant ไม่ขึ้นกับขนาดข้อมูล")
print("3. Logistic Regression: บน Raw Data ลู่เข้าช้า (Convergence Warning) แต่บน Scaled Data ลู่เข้าได้เร็วและเสถียร")
print("=" * 70)
