"""Cut a person out of a photo (BiRefNet lite, MIT). usage: cutout.py model.onnx out_dir name=x0,y0,x1,y1 ... (crop in 2560x1440 px)"""
import sys, numpy as np, cv2, onnxruntime as ort
o = ort.SessionOptions(); o.enable_cpu_mem_arena = False
s = ort.InferenceSession(sys.argv[1], o); n = s.get_inputs()[0].name
for a in sys.argv[3:]:
    nm, b = a.split("="); x0, y0, x1, y1 = map(int, b.split(",")); im = cv2.imread(f"public/img/{nm}.jpg")[y0:y1, x0:x1]
    x = (cv2.cvtColor(cv2.resize(im, (1024, 1024), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2RGB) / 255. - [.485, .456, .406]) / [.229, .224, .225]
    y = s.run(None, {n: x.transpose(2, 0, 1)[None].astype(np.float32)})[0].squeeze()
    if y.min() < 0 or y.max() > 1: y = 1 / (1 + np.exp(-y))
    m = cv2.resize(y, (im.shape[1], im.shape[0]), interpolation=cv2.INTER_CUBIC).clip(0, 1); g = im / 255.
    # clean background colour out of the hair edge
    fg = cv2.blur(g * (m[..., None] > .95), (41, 41)) / (cv2.blur((m > .95).astype(float), (41, 41))[..., None] + 1e-4); e = ((m > .02) & (m < .95))[..., None]; g = np.where(e, g * m[..., None] + fg.clip(0, 1) * (1 - m[..., None]), g)
    cv2.imwrite(f"{sys.argv[2]}/{nm}.png", np.dstack([g * 255, m * 255]).clip(0, 255).astype(np.uint8)); print(nm, m.mean())
