"""Photo prep: 4K photo -> public/img/<n>.jpg; depth (red) + where screen content may show (green) -> <n>_d.png; baked-in monitors are painted dark first.
usage: photos.py <dir with NAME_up.png and NAME_d.png>  [names]"""
import sys, pathlib, cv2, numpy as np
R = pathlib.Path(__file__).resolve().parent.parent; D = sys.argv[1]; W, H = 1672, 941
SCR = dict(samscreen=[[536, 99], [1690, -8], [1690, 912], [498, 849]], teampoint=[[1249, 345], [1700, 212], [1700, 975], [1209, 834]], teamsmile=[[1373, 303], [1700, 200], [1700, 930], [1346, 893]], timsure=[[1251, 208], [1700, 147], [1700, 592], [1235, 572]])
NAMES = sys.argv[2:] or "kate phones atm thiefside nightteam both bigscreen wall miapin miaeyes samscreen samsmile teampoint teamsmile timsure rosa".split()
for n in NAMES:
    im = cv2.imread(f"{D}/{n}_up.png"); h, w = im.shape[:2]; s = w / W; d = cv2.imread(f"{D}/{n}_d.png", 0); d = cv2.resize(d, (W, H), interpolation=cv2.INTER_CUBIC); g = np.full((H, W), 255, np.uint8); sm = cv2.resize(im, (W, H), interpolation=cv2.INTER_AREA)
    if n in SCR:
        q = np.float32(SCR[n]); m = np.zeros((h, w), np.uint8); cv2.fillConvexPoly(m, np.int32(q * s * 16), 255, cv2.LINE_AA, 4); keep = np.zeros((H, W), np.uint8)
        if n == "teampoint":  # Mia's finger stays in front of the screen
            hsv = cv2.cvtColor(sm, cv2.COLOR_BGR2HSV); b = sm.astype(int); skin = ((b[..., 2] > b[..., 0] + 22) & (b[..., 2] > 60)).astype(np.uint8) * 255; box = np.zeros_like(keep); box[655:815, 1195:1292] = 255; keep = cv2.morphologyEx(skin & box, cv2.MORPH_CLOSE, np.ones((7, 7), np.uint8)); k, l, st, _ = cv2.connectedComponentsWithStats(keep); keep = np.where(l == 1 + np.argmax(st[1:, 4]), 255, 0).astype(np.uint8); keep = cv2.dilate(keep, np.ones((3, 3), np.uint8))
        if n == "timsure": cv2.fillPoly(keep, [np.int32([[1030, 508], [1046, 500], [1425, 482], [1437, 488], [1436, 505], [1395, 640], [1030, 640]])], 255, cv2.LINE_AA)
        if n == "samscreen": cv2.fillPoly(keep, [np.int32([[440, 480], [495, 520], [512, 590], [506, 700], [508, 760], [440, 860]])], 255, cv2.LINE_AA)
        kb = cv2.GaussianBlur(cv2.resize(keep, (w, h), interpolation=cv2.INTER_CUBIC), (0, 0), 1.6); a = (m / 255.) * (1 - kb / 255.); yy = np.linspace(0, 1, h)[:, None, None]; dark = np.array([15, 11, 4.]) * (1.15 - .5 * yy); im = (im * (1 - a[..., None]) + dark * a[..., None]).astype(np.uint8); g = cv2.resize((a * 255).astype(np.uint8), (W, H), interpolation=cv2.INTER_AREA)
        d = cv2.bilateralFilter(d, 9, 30, 9); poly = cv2.resize(m, (W, H)) > 128; ok = poly & (keep < 40); d[ok] = np.clip(cv2.GaussianBlur(d, (0, 0), 25)[ok], 0, 255)
    if n in ("bigscreen", "work"):  # hair and heads stay in front of the screen
        near = dict(bigscreen=.45, work=.31)[n]; x = d.astype(np.float32) / 255; g = (255 * (1 - np.clip((x - near) / .035, 0, 1))).astype(np.uint8)
    if n == "phones":
        b = sm.astype(int); lit = ((b[..., 0] > 140) & (b[..., 0] > b[..., 2] + 30)).astype(np.uint8) * 255; g = cv2.GaussianBlur(cv2.erode(cv2.morphologyEx(lit, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)), np.ones((3, 3), np.uint8)), (3, 3), 0)
    if n == "miapin":  # same brown cork colour as the evidence wall
        f = im.astype(np.float32) / 255; l = f.mean(2); sat = f.max(2) - f.min(2); x = np.arange(w)[None, :] / s; k = ((l < .36) & (sat < .12)).astype(np.float32) * np.clip((x - 700) / 60, 0, 1) ; hand = cv2.resize((d > 128).astype(np.float32), (w, h)); k = cv2.GaussianBlur(k * (1 - hand), (0, 0), 3)[..., None]; im = (np.clip(f * (1 - k) + f * np.array([.52, .95, 1.55]) * k, 0, 1) * 255).astype(np.uint8)
        hs = cv2.cvtColor(sm, cv2.COLOR_BGR2HSV); paper = ((sm.min(2) > 95) & (hs[..., 1] < 95)).astype(np.uint8) * 255; g = cv2.GaussianBlur(cv2.morphologyEx(cv2.morphologyEx(paper, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8)), cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8)), (3, 3), 0)
    cv2.imwrite(str(R / f"public/img/{n}.jpg"), im, [1, 91]); cv2.imwrite(str(R / f"public/img/{n}_d.png"), np.dstack([d * 0, g, d])); print(n, im.shape)
