/** MP3 export with the small lamejs encoder, loaded only when the user asks for MP3. */
import { floatToInt16 } from "./audio";

export async function encodeMp3(channels: Float32Array[], sampleRate: number, kbps: number, onProgress?: (fraction: number) => void): Promise<Blob> {
  const { Mp3Encoder } = await import("@breezystack/lamejs");
  const stereo = channels.length > 1;
  const encoder = new Mp3Encoder(stereo ? 2 : 1, sampleRate, kbps);
  const length = channels[0].length;
  const parts: Uint8Array[] = [];
  const BLOCK = 1152;
  for (let i = 0, n = 0; i < length; i += BLOCK, n++) {
    const left = floatToInt16(channels[0].subarray(i, i + BLOCK));
    const chunk = stereo ? encoder.encodeBuffer(left, floatToInt16(channels[1].subarray(i, i + BLOCK))) : encoder.encodeBuffer(left);
    if (chunk.length > 0) parts.push(new Uint8Array(chunk));
    if (n % 150 === 0) {
      onProgress?.(i / length);
      await new Promise((r) => setTimeout(r, 0));
    }
  }
  const tail = encoder.flush();
  if (tail.length > 0) parts.push(new Uint8Array(tail));
  return new Blob(parts as BlobPart[], { type: "audio/mpeg" });
}
