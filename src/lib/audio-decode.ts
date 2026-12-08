/** Decodes an audio (or video) file with the browser's Web Audio engine. */
export type DecodedAudio = { channels: Float32Array[]; sampleRate: number; duration: number };

export const MAX_AUDIO_BYTES = 300 * 1024 * 1024;

export async function decodeAudioFile(file: File): Promise<DecodedAudio> {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) throw new Error("This browser does not support audio decoding. Try a current version of Chrome, Edge, Firefox or Safari.");
  const ctx = new Ctx();
  try {
    const buffer = await ctx.decodeAudioData(await file.arrayBuffer());
    const channels = Array.from({ length: buffer.numberOfChannels }, (_, i) => buffer.getChannelData(i));
    return { channels, sampleRate: buffer.sampleRate, duration: buffer.duration };
  } catch {
    throw new Error("This browser could not read the audio in this file. The format may not be supported here (MP3, WAV, OGG, M4A and WebM audio work in most browsers), the file may have no audio track, or it may be damaged.");
  } finally {
    void ctx.close();
  }
}

/** Plays a stretch of audio. Returns a function that stops it. */
export function playChannels(channels: Float32Array[], sampleRate: number, onEnd: () => void): () => void {
  const Ctx = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx || channels.length === 0 || channels[0].length === 0) {
    onEnd();
    return () => {};
  }
  const ctx = new Ctx();
  const buffer = ctx.createBuffer(channels.length, channels[0].length, sampleRate);
  channels.forEach((c, i) => buffer.copyToChannel(Float32Array.from(c), i));
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(ctx.destination);
  let ended = false;
  const finish = () => {
    if (ended) return;
    ended = true;
    void ctx.close();
    onEnd();
  };
  source.onended = finish;
  void ctx.resume().then(() => source.start());
  return () => {
    try {
      source.stop();
    } catch {
      /* already stopped */
    }
    finish();
  };
}
