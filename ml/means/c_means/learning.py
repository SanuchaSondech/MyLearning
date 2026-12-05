import numpy as np
import matplotlib.pyplot as plt

def random_one(rows, cols):
    r = np.random.rand(rows, cols)
    return r / r.sum(axis=1, keepdims=True)

def plot(C):
    plt.clf()
    plt.plot(X[:15, 0], X[:15, 1], '.r')
    plt.plot(X[15:30, 0], X[15:30, 1], '.g')
    plt.plot(X[30:, 0], X[30:, 1], '.b')
    plt.plot(C[:, 0], C[:, 1], 'ok')
    plt.pause(0.1)

def mu_new(D, m):
    inv_D = (1 / D) ** (2 / (m - 1))
    return inv_D / inv_D.sum(axis=1, keepdims=True)

    
    

# ข้อมูล
X = np.vstack((np.random.randn(15, 2),
               np.random.randn(15, 2) + np.array([3.8, 3.8]),
               np.random.randn(15, 2) + np.array([-3.8, -3.8])))

K = 3                   # จำนวนกลุ่ม
m = 2                   # ความนุ่มนวล (ยิ่งน้อย จุดจะคมขึ้น)
N = len(X)              # จำนวนข้อมูล

mu = random_one(N, K)   # สุ่มค่า mu
D = np.zeros((N, K))    
C = np.zeros((K, X.shape[1])) 
Cold = C.copy()

# Loop
while True:
    # ก้อปปี้ data
    Cold = C.copy()

    # คำนวณ C และ D
    for k in range(K):
        C[k] = np.dot(mu[:, k] ** m, X) / mu[:, k].sum()
        D[:, k] = np.sqrt(np.mean((X - C[k]) ** 2, axis=1))

    # วาดจุด
    plot(C)

    # คำนวณ mu ใหม่
    mu = mu_new(D,m)

    # เงื่อนไขหยุด
    if np.sum(np.abs(C - Cold)) < 1e-2:
        print("Finished!")
        break

plt.show()
