/** Drives the Edge, Chrome or Chromium that is already on the computer through its DevTools protocol. */
import { spawn, type ChildProcess } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { decodePng, type Picture } from './png.ts';

const PLACES: Partial<Record<NodeJS.Platform, string[]>> = {
  win32: [
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  ],
  darwin: [
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
  ],
  linux: [
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/usr/bin/microsoft-edge',
    '/snap/bin/chromium',
  ],
};

export const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export function findBrowser(): string {
  const places = [process.env.BROWSER_PATH ?? '', ...(PLACES[process.platform] ?? [])];
  const found = places.find((place) => place && existsSync(place));
  if (!found) throw new Error('No Chrome, Edge or Chromium found. Set BROWSER_PATH to the program.');
  return found;
}

type Params = Record<string, unknown>;
type Listener = (params: any) => void;

interface Message {
  id?: number;
  method?: string;
  params?: unknown;
  result?: unknown;
  error?: { message: string };
  sessionId?: string;
}

export interface Rect {
  x: number;
  y: number;
  width: number;
  height: number;
}

export class Browser {
  private process: ChildProcess;
  private socket: WebSocket;
  private profile: string;
  private lastId = 0;
  private waiting = new Map<number, (message: Message) => void>();
  private listeners = new Map<string, Map<string, Listener[]>>();

  private constructor(process: ChildProcess, socket: WebSocket, profile: string) {
    this.process = process;
    this.socket = socket;
    this.profile = profile;
    socket.onmessage = ({ data }) => this.receive(JSON.parse(String(data)));
  }

  /** `language` is the one the browser asks websites for. */
  static async start(language = 'en'): Promise<Browser> {
    const profile = mkdtempSync(join(tmpdir(), 'stepfree-'));
    const program = spawn(
      findBrowser(),
      [
        '--headless=new',
        '--remote-debugging-port=0',
        `--user-data-dir=${profile}`,
        '--no-first-run',
        '--no-default-browser-check',
        '--disable-extensions',
        '--hide-scrollbars',
        '--mute-audio',
        '--force-color-profile=srgb',
        `--lang=${language}`,
        `--accept-lang=${language}`,
        'about:blank',
      ],
      { stdio: ['ignore', 'ignore', 'pipe'] },
    );
    const address = await new Promise<string>((resolve, reject) => {
      let output = '';
      const timer = setTimeout(() => reject(new Error('The browser did not start.')), 20_000);
      program.once('error', reject);
      program.stderr!.on('data', (chunk) => {
        output += chunk;
        const found = /ws:\/\/\S+/.exec(output);
        if (!found) return;
        clearTimeout(timer);
        resolve(found[0]);
      });
    });
    const socket = new WebSocket(address);
    await new Promise((resolve, reject) => {
      socket.onopen = resolve;
      socket.onerror = () => reject(new Error('No connection to the browser.'));
    });
    return new Browser(program, socket, profile);
  }

  private receive(message: Message): void {
    if (message.id !== undefined) {
      this.waiting.get(message.id)?.(message);
      this.waiting.delete(message.id);
    } else if (message.method) {
      const listeners = this.listeners.get(message.sessionId ?? '')?.get(message.method) ?? [];
      for (const listener of listeners) listener(message.params);
    }
  }

  send<T = any>(method: string, params: Params = {}, sessionId?: string): Promise<T> {
    return new Promise((resolve, reject) => {
      const id = ++this.lastId;
      this.waiting.set(id, ({ error, result }) =>
        error ? reject(new Error(`${method}: ${error.message}`)) : resolve(result as T),
      );
      this.socket.send(JSON.stringify({ id, method, params, sessionId }));
    });
  }

  on(sessionId: string, method: string, listener: Listener): void {
    const session = this.listeners.get(sessionId) ?? new Map<string, Listener[]>();
    session.set(method, [...(session.get(method) ?? []), listener]);
    this.listeners.set(sessionId, session);
  }

  async open(): Promise<Tab> {
    const { targetId } = await this.send('Target.createTarget', { url: 'about:blank', newWindow: true });
    const { sessionId } = await this.send('Target.attachToTarget', { targetId, flatten: true });
    const tab = new Tab(this, targetId, sessionId);
    await tab.prepare();
    return tab;
  }

  async close(): Promise<void> {
    const gone = new Promise<void>((resolve) => this.process.once('exit', () => resolve()));
    await this.send('Browser.close').catch(() => {});
    await Promise.race([gone, sleep(3000)]);
    this.process.kill();
    try {
      rmSync(this.profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
    } catch {
      // Windows sometimes holds a file a little longer; the system clears its temporary folder itself
    }
  }
}

const KEYS: Record<string, number> = { Tab: 9, Escape: 27 };

export class Tab {
  private browser: Browser;
  private targetId: string;
  private sessionId: string;
  private world = 0;
  private requests = new Set<string>();
  private lastRequest = 0;
  /** Status of the last page that was opened. */
  status = 0;

  constructor(browser: Browser, targetId: string, sessionId: string) {
    this.browser = browser;
    this.targetId = targetId;
    this.sessionId = sessionId;
  }

  send<T = any>(method: string, params: Params = {}): Promise<T> {
    return this.browser.send<T>(method, params, this.sessionId);
  }

  async prepare(): Promise<void> {
    const on = (method: string, listener: Listener) => this.browser.on(this.sessionId, method, listener);
    const ended = ({ requestId }: { requestId: string }) => {
      this.requests.delete(requestId);
      this.lastRequest = Date.now();
    };
    on('Network.requestWillBeSent', ({ requestId }) => {
      this.requests.add(requestId);
      this.lastRequest = Date.now();
    });
    on('Network.loadingFinished', ended);
    on('Network.loadingFailed', ended);
    on('Network.responseReceived', ({ type, response, frameId }) => {
      if (type === 'Document' && frameId === this.targetId) this.status = response.status;
    });
    on('Page.javascriptDialogOpening', () => {
      this.send('Page.handleJavaScriptDialog', { accept: false }).catch(() => {});
    });
    await Promise.all([
      this.send('Page.enable'),
      this.send('Runtime.enable'),
      this.send('Network.enable'),
      this.send('DOM.enable'),
      // several pages are checked at once, and each has to believe that it is the one in front
      this.send('Emulation.setFocusEmulationEnabled', { enabled: true }),
    ]);
  }

  /** Opens a page and waits until it has loaded and stopped asking for files. */
  async goto(url: string): Promise<void> {
    this.requests.clear();
    this.lastRequest = Date.now();
    this.status = 0;
    const { errorText } = await this.send('Page.navigate', { url });
    if (this.status >= 400) throw new Error(`${url}: the server answered ${this.status}`);
    if (errorText) throw new Error(`${url}: ${errorText}`);
    const start = Date.now();
    while (Date.now() - start < 15_000) {
      const { result } = await this.send('Runtime.evaluate', { expression: 'document.readyState' });
      const quiet = Date.now() - this.lastRequest;
      // some requests never end: a chat that listens, a film, a file read by a worker
      const patience = result.value === 'loading' ? 15_000 : result.value === 'interactive' ? 2500 : 1500;
      if (quiet > (result.value === 'complete' && !this.requests.size ? 400 : patience)) break;
      await sleep(50);
    }
    if (this.status >= 400) throw new Error(`${url}: the server answered ${this.status}`);
    const { frameTree } = await this.send('Page.getFrameTree');
    // the checks run in a world of their own, so the scripts of the page cannot get in their way
    const { executionContextId } = await this.send('Page.createIsolatedWorld', {
      frameId: frameTree.frame.id,
      worldName: 'stepfree',
    });
    this.world = executionContextId;
  }

  /** Runs a function inside the page. It must not use anything from outside except its arguments. */
  async run<A extends unknown[], R>(work: (...args: A) => R, ...args: A): Promise<Awaited<R>> {
    const { result, exceptionDetails } = await this.send('Runtime.evaluate', {
      expression: `(${work.toString()})(...${JSON.stringify(args)})`,
      contextId: this.world,
      awaitPromise: true,
      returnByValue: true,
      includeCommandLineAPI: true,
    });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  }

  /** Runs a function with one element, given by the number the DevTools use for it. */
  async runOn<R>(backendNodeId: number, work: (element: Element) => R): Promise<R> {
    const { object } = await this.send('DOM.resolveNode', { backendNodeId, executionContextId: this.world });
    const { result, exceptionDetails } = await this.send('Runtime.callFunctionOn', {
      objectId: object.objectId,
      functionDeclaration: `function () { return (${work.toString()})(this); }`,
      returnByValue: true,
    });
    if (exceptionDetails) throw new Error(exceptionDetails.exception?.description ?? exceptionDetails.text);
    return result.value;
  }

  async size(width: number, height: number): Promise<void> {
    const metrics = { width, height, deviceScaleFactor: 1, mobile: false };
    await this.send('Emulation.setDeviceMetricsOverride', metrics);
  }

  async press(key: 'Tab' | 'Escape', shift = false): Promise<void> {
    const event = { key, code: key, windowsVirtualKeyCode: KEYS[key], modifiers: shift ? 8 : 0 };
    await this.send('Input.dispatchKeyEvent', { type: 'rawKeyDown', ...event });
    await this.send('Input.dispatchKeyEvent', { type: 'keyUp', ...event });
  }

  /** A picture of the window, or of a part of it. */
  async look(part?: Rect): Promise<Picture> {
    return decodePng(Buffer.from(await this.photograph('png', part), 'base64'));
  }

  async photograph(format: 'png' | 'webp', part?: Rect, scale = 1): Promise<string> {
    const clip = part && { ...part, scale };
    const quality = format === 'webp' ? 78 : undefined;
    const { data } = await this.send('Page.captureScreenshot', {
      format,
      quality,
      clip,
      captureBeyondViewport: clip !== undefined && scale !== 1,
    });
    return data;
  }

  async close(): Promise<void> {
    await this.browser.send('Target.closeTarget', { targetId: this.targetId });
  }
}
