// Drives the built RingoStar page in the installed Chrome (W7.4): one screen at three sizes,
// one slide per key, button and wheel turn, the address, and reduced motion.
//   npm --prefix site run build && node scripts/site-deck-check.mjs
// Uses puppeteer-core and chrome-launcher, which Lighthouse brings. Screenshots go to
// evals/local/deck/. Run by hand, like scripts/site-lighthouse.mjs.
import { spawn } from 'node:child_process';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { createRequire } from 'node:module';

const root = new URL('..', import.meta.url).pathname;
const require = createRequire(join(root, 'site/package.json'));
const puppeteer = require('puppeteer-core');
const { Launcher } = require('chrome-launcher');
const out = join(root, 'evals/local/deck');
const PORT = 3210;
const url = `http://localhost:${PORT}/ringostar`;
const SIZES = [
    { name: 'laptop', width: 1440, height: 820 },
    { name: 'large', width: 1920, height: 1080 },
    { name: 'phone', width: 390, height: 844, isMobile: true, hasTouch: true },
];
const SLIDES = ['game', 'team', 'loop'];

let failed = false;
const check = (ok, what) => {
    if (!ok) failed = true;
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${what}`);
};
const settle = (ms = 1300) => new Promise((r) => setTimeout(r, ms));

// The slide the page says is current, and whether anything sticks out of the screen.
const state = (page) =>
    page.evaluate(() => {
        const current = [...document.querySelectorAll('.deck-chips button')].findIndex((b) => b.hasAttribute('aria-current'));
        const slide = document.querySelector('.deck-slide.on');
        const track = document.querySelector('.deck-track').getBoundingClientRect();
        const out = [...slide.querySelectorAll('.rs-words > :not(.rs-num), .rs-shot, .rs-tiles div, .relay li, .loop-node b')].filter((el) => {
            if (getComputedStyle(el).display === 'none') return false;
            const r = el.getBoundingClientRect();
            return !(r.top >= track.top - 1 && r.bottom <= track.bottom + 1 && r.left >= -1 && r.right <= innerWidth + 1);
        });
        const inside = out.length === 0;
        return {
            current,
            id: slide.id,
            hash: location.hash,
            inside,
            out: out.map((el) => el.className || el.tagName).join(', '),
            menuRows: new Set([...document.querySelectorAll('.menu li')].map((li) => Math.round(li.getBoundingClientRect().top))).size,
            scrolls: document.documentElement.scrollHeight > innerHeight || scrollY > 0,
            wordsShown: [...slide.querySelectorAll('.rs-words > :not(.rs-num)')].every((el) => getComputedStyle(el).opacity === '1'),
            inert: [...document.querySelectorAll('.deck-slide')].map((s) => s.inert),
        };
    });

mkdirSync(out, { recursive: true });
const server = spawn(join(root, 'site/node_modules/.bin/next'), ['start', '-p', String(PORT)], { cwd: join(root, 'site'), stdio: 'ignore' });
let browser;
try {
    for (let i = 0; i < 50; i++) {
        try {
            await fetch(url);
            break;
        } catch {
            await settle(200);
        }
    }
    browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true });

    for (const size of SIZES) {
        const page = await browser.newPage();
        await page.setViewport(size);
        for (const [i, id] of SLIDES.entries()) {
            await page.goto(i ? `${url}#${id}` : url);
            await settle(2400);
            const s = await state(page);
            check(s.id === id && s.current === i, `${size.name}: the address of slide ${i + 1} opens on it`);
            check(!s.scrolls && s.inside, `${size.name}: slide ${i + 1} fits the screen and nothing scrolls down${s.out ? ` (out: ${s.out})` : ''}`);
            check(s.wordsShown, `${size.name}: slide ${i + 1} shows its words`);
            if (id === 'loop') {
                const bubble = () =>
                    page.evaluate(() => {
                        const b = document.querySelector('.loop-bubble').getBoundingClientRect();
                        const stage = document.querySelector('.loop-stage').getBoundingClientRect();
                        const text = document.querySelector('.loop-bubble p').textContent;
                        return { text, inside: b.left >= stage.left - 1 && b.right <= stage.right + 1 && b.top >= stage.top - 1 && b.bottom <= stage.bottom + 1 };
                    });
                const first = await bubble();
                await settle(4000);
                const second = await bubble();
                check(first.text !== second.text, `${size.name}: the loop moves on to another message by itself`);
                check(first.inside && second.inside, `${size.name}: the bubble rests inside the stage`);
            }
            check(s.menuRows === 1, `${size.name}: the menu is one row`);
            await page.screenshot({ path: join(out, `${size.name}-${id}.png`) });
        }
        await page.close();
    }

    const page = await browser.newPage();
    await page.setViewport(SIZES[0]);
    await page.goto(url);
    await settle(2400);
    const step = async (what, act, want) => {
        await act();
        await settle();
        const s = await state(page);
        check(s.current === want && s.hash === (want ? `#${SLIDES[want]}` : ''), `${what} lands on slide ${want + 1} with its address (${s.hash || 'none'})`);
        check(s.inert.every((x, i) => x === (i !== want)), `${what}: only slide ${want + 1} can take focus`);
    };
    await step('ArrowRight', () => page.keyboard.press('ArrowRight'), 1);
    await step('ArrowRight again', () => page.keyboard.press('ArrowRight'), 2);
    await step('ArrowRight at the end', () => page.keyboard.press('ArrowRight'), 2);
    await step('ArrowLeft', () => page.keyboard.press('ArrowLeft'), 1);
    await step('Home', () => page.keyboard.press('Home'), 0);
    await step('the key 3', () => page.keyboard.press('3'), 2);
    await step('the first button', () => page.click('.deck-chips button:nth-child(1)'), 0);
    await page.mouse.move(700, 400);
    await step('one turn of the wheel', () => page.mouse.wheel({ deltaY: 120 }), 1);
    await step('a long turn of the wheel', async () => {
        for (let i = 0; i < 6; i++) await page.mouse.wheel({ deltaY: 120 });
    }, 2);
    await page.close();

    const calm = await browser.newPage();
    await calm.setViewport(SIZES[0]);
    await calm.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
    await calm.goto(`${url}#team`);
    await settle(600);
    const quiet = await calm.evaluate(() => ({
        countin: getComputedStyle(document.querySelector('.deck-countin')).display,
        lines: [...document.querySelectorAll('.relay-did')].every((el) => getComputedStyle(el).opacity === '1'),
        running: document.getAnimations().filter((a) => a.playState === 'running').length,
    }));
    check(quiet.countin === 'none' && quiet.running === 0, 'reduced motion: no count-in and nothing animating');
    check(quiet.lines, 'reduced motion: the relay shows every line');
    const before = await calm.evaluate(() => document.querySelector('.relay li.lit .relay-name').textContent);
    await settle(2200);
    const after = await calm.evaluate(() => document.querySelector('.relay li.lit .relay-name').textContent);
    check(before === after, 'reduced motion: the relay stays still');
    await calm.goto(`${url}#loop`);
    await settle(600);
    const text = () => calm.evaluate(() => document.querySelector('.loop-bubble p').textContent);
    const one = await text();
    await settle(4200);
    const two = await text();
    await calm.click('.loop-next');
    const three = await text();
    check(one === two && two !== three, 'reduced motion: the loop waits, and NEXT moves it');
    await calm.screenshot({ path: join(out, 'laptop-loop-reduced.png') });
    await calm.goto(`${url}#team`);
    await settle(600);
    const s = await state(calm);
    check(!s.scrolls && s.inside, 'reduced motion: the relay with every line still fits the screen');
    await calm.screenshot({ path: join(out, 'laptop-team-reduced.png') });
} finally {
    await browser?.close();
    server.kill();
}
process.exit(failed ? 1 : 0);
