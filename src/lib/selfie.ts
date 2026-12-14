/**
 * MediaPipe Selfie Segmentation (Apache-2.0) in the browser. The script, the WebAssembly files and the model are
 * copied from node_modules into /vendor/selfie by scripts/copy-vendor.mjs and loaded from this site, so no image and
 * no request goes to a third party. The model finds people in a picture; it does not recognise objects or animals.
 */
type Results = { segmentationMask: CanvasImageSource; image: CanvasImageSource };
type Segmenter = {
  setOptions(o: { modelSelection: 0 | 1; selfieMode?: boolean }): void;
  onResults(cb: (r: Results) => void): void;
  initialize(): Promise<void>;
  send(i: { image: CanvasImageSource }): Promise<void>;
  close(): Promise<void>;
};
type SegmenterCtor = new (o: { locateFile: (file: string) => string }) => Segmenter;

const BASE = "/vendor/selfie";
let scriptLoad: Promise<SegmenterCtor> | null = null;
let ready: Promise<Segmenter> | null = null;
let pending: ((r: Results) => void) | null = null;

function loadScript(): Promise<SegmenterCtor> {
  if (!scriptLoad) {
    scriptLoad = new Promise<SegmenterCtor>((resolve, reject) => {
      const w = window as unknown as { SelfieSegmentation?: SegmenterCtor };
      if (w.SelfieSegmentation) return resolve(w.SelfieSegmentation);
      const s = document.createElement("script");
      s.src = `${BASE}/selfie_segmentation.js`;
      s.async = true;
      s.onload = () => (w.SelfieSegmentation ? resolve(w.SelfieSegmentation) : reject(new Error("missing")));
      s.onerror = () => reject(new Error("load"));
      document.head.appendChild(s);
    }).catch((e) => {
      scriptLoad = null;
      throw new Error("The cut-out engine could not be loaded. Check your connection and reload the page.", { cause: e });
    });
  }
  return scriptLoad;
}

export function loadSegmenter(): Promise<Segmenter> {
  if (!ready) {
    ready = (async () => {
      const Ctor = await loadScript();
      const seg = new Ctor({ locateFile: (f) => `${BASE}/${f}` });
      seg.setOptions({ modelSelection: 0, selfieMode: false });
      seg.onResults((r) => pending?.(r));
      await seg.initialize();
      return seg;
    })().catch((e) => {
      ready = null;
      throw e instanceof Error && /^The cut-out engine/.test(e.message) ? e : new Error("The cut-out engine could not be loaded. Check your connection and reload the page.", { cause: e });
    });
  }
  return ready;
}

/** Runs the model on a canvas and returns the mask canvas (alpha or red channel = how sure it is that a pixel is a person). */
export async function segment(canvas: HTMLCanvasElement): Promise<HTMLCanvasElement> {
  const seg = await loadSegmenter();
  const mask = await new Promise<Results>((resolve, reject) => {
    pending = resolve;
    seg.send({ image: canvas }).catch(reject);
  });
  pending = null;
  const out = document.createElement("canvas");
  out.width = canvas.width;
  out.height = canvas.height;
  out.getContext("2d", { willReadFrequently: true })?.drawImage(mask.segmentationMask, 0, 0, out.width, out.height);
  return out;
}
