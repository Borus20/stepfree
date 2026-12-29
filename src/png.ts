/** Reads the PNG pictures the browser makes: 8 bits per channel, no interlacing. */
import { inflateSync } from 'node:zlib';

export interface Picture {
  width: number;
  height: number;
  /** Red, green, blue, alpha for every pixel, row by row. */
  data: Uint8Array;
}

const GRAY = 0;
const RGB = 2;
const RGBA = 6;

export function decodePng(file: Buffer): Picture {
  let width = 0;
  let height = 0;
  let kind = RGBA;
  const parts: Buffer[] = [];

  for (let at = 8; at < file.length;) {
    const length = file.readUInt32BE(at);
    const name = file.toString('latin1', at + 4, at + 8);
    const body = file.subarray(at + 8, at + 8 + length);
    if (name === 'IHDR') {
      width = body.readUInt32BE(0);
      height = body.readUInt32BE(4);
      kind = body[9];
      if (body[8] !== 8 || ![GRAY, RGB, RGBA].includes(kind)) throw new Error('Unexpected kind of PNG.');
    } else if (name === 'IDAT') parts.push(body);
    at += length + 12;
  }

  const channels = kind === RGBA ? 4 : kind === RGB ? 3 : 1;
  const raw = inflateSync(Buffer.concat(parts));
  const stride = width * channels;
  const rows = new Uint8Array(stride * height);

  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const from = y * (stride + 1) + 1;
    const to = y * stride;
    for (let x = 0; x < stride; x++) {
      const left = x >= channels ? rows[to + x - channels] : 0;
      const up = y ? rows[to + x - stride] : 0;
      const corner = y && x >= channels ? rows[to + x - stride - channels] : 0;
      rows[to + x] = raw[from + x] + predict(filter, left, up, corner);
    }
  }

  if (channels === 4) return { width, height, data: rows };
  const data = new Uint8Array(width * height * 4);
  for (let i = 0; i < width * height; i++) {
    for (let c = 0; c < 3; c++) data[i * 4 + c] = rows[i * channels + (channels === 3 ? c : 0)];
    data[i * 4 + 3] = 255;
  }
  return { width, height, data };
}

function predict(filter: number, left: number, up: number, corner: number): number {
  if (filter === 0) return 0;
  if (filter === 1) return left;
  if (filter === 2) return up;
  if (filter === 3) return (left + up) >> 1;
  const guess = left + up - corner;
  const toLeft = Math.abs(guess - left);
  const toUp = Math.abs(guess - up);
  const toCorner = Math.abs(guess - corner);
  if (toLeft <= toUp && toLeft <= toCorner) return left;
  return toUp <= toCorner ? up : corner;
}
