import { test, expect } from "@playwright/test";
import { ageAt } from "../src/scenes/Age";
test("complete experience, letter, gallery and post credits", async ({
  page,
}, info) => {
  test.setTimeout(60000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("response", (r) => {
    if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`);
  });
  await page.goto("/");
  await expect(page.getByRole("button", { name: "COMEÇAR" })).toBeVisible();
  await expect(page.locator(".prologue-copy p").last()).toHaveCSS(
    "opacity",
    "1",
    { timeout: 9000 },
  );
  await page.screenshot({
    path: `.impeccable/review/${info.project.name}-prologue.png`,
  });
  await page.getByRole("button", { name: "COMEÇAR" }).click();
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "Hoje, o mundo",
  );
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator(".hero-title")).toHaveCSS("opacity", "1");
  await expect(page.locator(".experience")).toHaveCSS("opacity", "1");
  await page.screenshot({
    path: `.impeccable/review/${info.project.name}.png`,
  });
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= innerWidth,
    ),
  ).toBe(true);
  await page.locator(".our-way-heading").scrollIntoViewIfNeeded();
  await expect(page.locator(".our-way-heading")).toHaveCSS("opacity", "1");
  await page.getByRole("button", { name: "O abraço." }).click();
  await expect(page.getByRole("button", { name: "O abraço." })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(page.locator(".our-way")).toHaveClass(/atmosphere-1/);
  await expect(page.locator(".way-description")).toContainText("abraço dela");
  await page.locator(".our-way").screenshot({
    path: `.impeccable/review/${info.project.name}-our-way.png`,
  });
  await page
    .getByRole("button", { name: "Próxima fotografia do nosso jeito" })
    .click();
  await expect(
    page.getByRole("button", { name: "A companhia." }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Seu jeito/ }).click();
  await expect(page.locator("#love-note-0")).toContainText(
    "dia comum especial",
  );
  await page
    .locator(".love-scene")
    .screenshot({ path: `.impeccable/review/${info.project.name}-notes.png` });
  const memories = page.getByRole("button", { name: "VER NOSSAS FOTOS" });
  await memories.click();
  await expect(
    page.getByRole("dialog", { name: "Retrospectiva de nós" }),
  ).toBeVisible();
  await page.getByRole("button", { name: "Pausar retrospectiva" }).click();
  await page
    .getByRole("button", { name: "Próxima fotografia", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Ver fotografia 2", exact: true }),
  ).toHaveAttribute("aria-current", "step");
  await expect(page.locator(".story-canvas")).toHaveClass(/story-layout-1/);
  await expect(page.locator(".story-canvas")).toHaveCSS("opacity", "1");
  await page.locator(".stories-player").screenshot({
    path: `.impeccable/review/${info.project.name}-stories.png`,
  });
  await page
    .getByRole("button", { name: "Ver fotografia 5", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Próxima fotografia", exact: true })
    .click();
  await expect(page.getByRole("button", { name: "VER DE NOVO" })).toBeVisible();
  await page.getByRole("button", { name: "VER DE NOVO" }).click();
  await expect(
    page.getByRole("button", { name: "Ver fotografia 1", exact: true }),
  ).toHaveAttribute("aria-current", "step");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(memories).toBeFocused();
  await page.getByRole("button", { name: "ABRIR A CARTA" }).click();
  await expect(page.locator("#personal-letter")).toContainText("Meu amor,");
  await expect(page.locator(".letter-writing>p").nth(3)).toHaveCSS(
    "opacity",
    "1",
  );
  await expect(page.locator(".paper-lilies")).toHaveCount(2);
  await page
    .locator("#personal-letter")
    .screenshot({ path: `.impeccable/review/${info.project.name}-letter.png` });
  await page.getByRole("button", { name: "GUARDAR A CARTA" }).click();
  await expect(page.locator("#personal-letter")).toHaveCount(0);
  await expect(page.locator(".sound-control")).toHaveCount(0);
  await expect(
    page.getByRole("button", { name: /SOM LIGADO|SOM DESLIGADO/ }),
  ).toHaveCount(0);
  await page.locator(".credits").scrollIntoViewIfNeeded();
  await expect(page.locator(".post-credits")).toHaveClass(/visible/, {
    timeout: 7000,
  });
  await expect(page.locator(".time-values")).toHaveAttribute(
    "aria-label",
    /anos.*meses.*dias/,
  );
  await page.screenshot({
    path: `.impeccable/review/${info.project.name}-full.png`,
    fullPage: true,
  });
  expect(errors).toEqual([]);
});
test("reduced motion preserves navigation", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.getByRole("button", { name: "COMEÇAR" }).click();
  await page.getByRole("link", { name: "PARA VOCÊ" }).click();
  await expect(
    page.getByRole("button", { name: "ABRIR A CARTA" }),
  ).toBeInViewport();
});

test("start gesture unlocks audio and fades in without a sound toggle", async ({
  page,
}) => {
  const sampleRate = 8000,
    samples = sampleRate * 2;
  const wav = Buffer.alloc(44 + samples * 2);
  wav.write("RIFF", 0);
  wav.writeUInt32LE(36 + samples * 2, 4);
  wav.write("WAVEfmt ", 8);
  wav.writeUInt32LE(16, 16);
  wav.writeUInt16LE(1, 20);
  wav.writeUInt16LE(1, 22);
  wav.writeUInt32LE(sampleRate, 24);
  wav.writeUInt32LE(sampleRate * 2, 28);
  wav.writeUInt16LE(2, 32);
  wav.writeUInt16LE(16, 34);
  wav.write("data", 36);
  wav.writeUInt32LE(samples * 2, 40);
  for (let i = 0; i < samples; i++)
    wav.writeInt16LE(
      Math.sin((i * Math.PI * 2 * 220) / sampleRate) * 1000,
      44 + i * 2,
    );
  await page.route("**/test-tone.wav", (route) =>
    route.fulfill({ contentType: "audio/wav", body: wav }),
  );
  await page.route("**/src/config/story.ts", async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      body: (await response.text()).replace(
        /soundtrack: ["']{2}/,
        'soundtrack: "/test-tone.wav"',
      ),
    });
  });
  await page.addInitScript(() => {
    const Original = window.AudioContext;
    (window as any).__audioGraphs = [];
    window.AudioContext = class extends Original {
      createGain() {
        const node = super.createGain();
        (window as any).__audioGraphs.push(node);
        return node;
      }
    };
  });
  await page.goto("/");
  await page.getByRole("button", { name: "COMEÇAR" }).click();
  await expect
    .poll(() =>
      page
        .locator("audio[data-soundtrack]")
        .evaluate((el: HTMLAudioElement) => !el.paused),
    )
    .toBe(true);
  const readGain = () =>
    page.evaluate(() => (window as any).__audioGraphs[0]?.gain.value ?? -1);
  await expect.poll(readGain).toBeGreaterThan(0);
  const initial = await readGain();
  expect(initial).toBeLessThan(0.45);
  await expect.poll(readGain, { timeout: 10000 }).toBeGreaterThan(0.5);
  await expect(page.locator(".sound-control")).toHaveCount(0);
  await expect(page.locator(".audio-notice")).toHaveCount(0);
});

test("age uses the Sao Paulo calendar and birthday boundary", () => {
  expect(ageAt("2009-12-10", Date.parse("2026-12-03T12:34:56-03:00"))).toEqual([
    16, 11, 23, 12, 34, 56,
  ]);
  expect(ageAt("2009-12-10", Date.parse("2026-12-10T00:00:00-03:00"))).toEqual([
    17, 0, 0, 0, 0, 0,
  ]);
  expect(ageAt("2009-12-10", Date.parse("2026-12-09T23:59:59-03:00"))).toEqual([
    16, 11, 29, 23, 59, 59,
  ]);
});
test("holding a story resumes the same photo and incoming video plays", async ({
  page,
}) => {
  test.setTimeout(45000);
  await page.goto("/");
  const bytes = await page.evaluate(async () => {
    const canvas = document.createElement("canvas");
    canvas.width = 64;
    canvas.height = 64;
    const ctx = canvas.getContext("2d")!;
    const stream = canvas.captureStream(12);
    const recorder = new MediaRecorder(stream, {
      mimeType: "video/webm;codecs=vp8",
    });
    const chunks: BlobPart[] = [];
    const result = new Promise<number[]>((resolve) => {
      recorder.ondataavailable = (event) => chunks.push(event.data);
      recorder.onstop = async () => {
        resolve(
          Array.from(new Uint8Array(await new Blob(chunks).arrayBuffer())),
        );
        stream.getTracks().forEach((track) => track.stop());
      };
    });
    recorder.start();
    let frame = 0;
    const interval = setInterval(() => {
      ctx.fillStyle = frame++ % 2 ? "#173048" : "#294d50";
      ctx.fillRect(0, 0, 64, 64);
    }, 80);
    setTimeout(() => {
      clearInterval(interval);
      recorder.stop();
    }, 1700);
    return result;
  });
  await page.route("**/test-video.webm", (route) =>
    route.fulfill({ contentType: "video/webm", body: Buffer.from(bytes) }),
  );
  await page.route("**/src/config/story.ts", async (route) => {
    const response = await route.fetch();
    await route.fulfill({
      response,
      body: (await response.text()).replace(
        /src: "",\s*alt: "Memória quatro"/,
        'src: "/test-video.webm", alt: "Memória quatro"',
      ),
    });
  });
  await page.reload();
  await page.getByRole("button", { name: "COMEÇAR" }).click();
  await page.getByRole("button", { name: "VER NOSSAS FOTOS" }).click();
  await expect(page.locator(".story-canvas")).toHaveCSS("opacity", "1");
  const box = await page.locator(".story-canvas").boundingBox();
  if (!box) throw new Error("Story canvas not visible");
  await page.mouse.move(box.x + box.width * 0.6, box.y + box.height * 0.5);
  await page.mouse.down();
  await expect(page.locator(".stories-bottom")).toContainText("NO SEU TEMPO");
  // Wait past the long-press boundary; this wait is part of the tested gesture.
  await page.waitForTimeout(450);
  await page.mouse.up();
  await expect(
    page.getByRole("button", { name: "Ver fotografia 1", exact: true }),
  ).toHaveAttribute("aria-current", "step");
  await page
    .getByRole("button", { name: "Ver fotografia 4", exact: true })
    .click();
  await expect(page.locator(".story-canvas video")).toBeVisible();
  await expect
    .poll(() =>
      page
        .locator(".story-canvas video")
        .evaluate(
          (video: HTMLVideoElement) => !video.paused && video.currentTime > 0,
        ),
    )
    .toBe(true);
  await page.getByRole("button", { name: "Pausar retrospectiva" }).click();
  await expect
    .poll(() =>
      page
        .locator(".story-canvas video")
        .evaluate((video: HTMLVideoElement) => video.paused),
    )
    .toBe(true);
});
