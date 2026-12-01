# Interactive Birthday Surprise Website ❤️

A romantic, mobile-first, 5-stage interactive birthday surprise built with Next.js, React, TypeScript, Tailwind CSS, Motion, and `canvas-confetti`, ready to deploy directly to Vercel.

## Personalising Your Surprise

Everything you need to customise lives in **`src/data/birthdayConfig.ts`** and **`public/`**:

1. **Edit Names, Age & Letter**:
   Open `src/data/birthdayConfig.ts` and update:
   - `herName` — Her first name or nickname (appears on the cake, parcel note, headings, and finale).
   - `yourName` — Your name/signature at the end of the birthday letter.
   - `age` — Optional number displayed on top of the cake (set to `null` to hide).
   - `letterParagraphs` — Edit the love letter lines freely.

2. **Add Your Personal Photos**:
   Replace the sample images in `public/images/`:
   - `public/images/memory-1.jpg`
   - `public/images/memory-2.jpg`
   - `public/images/memory-3.jpg`
   - `public/images/memory-4.jpg`
   - `public/images/memory-5.jpg` *(optional — uncomment in `birthdayConfig.ts`)*
   - `public/images/memory-6.jpg` *(optional — uncomment in `birthdayConfig.ts`)*

   You can use `.jpg`, `.png`, or `.webp` images and update the matching paths, titles, and messages inside `src/data/birthdayConfig.ts`. The bouquet Polaroid layout adapts automatically if you configure anywhere from 1 to 6+ photos.

3. **Add Optional Background Music**:
   Place an MP3 file at:
   - `public/audio/birthday-song.mp3`

   If omitted, the app gracefully plays a soft built-in Web Audio music-box melody after her first tap.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

To run the production build check locally:

```bash
npm run build
```

## Deploying to Vercel

No environment variables, backend, or database are required. Requires Node.js 20.9 or newer.

1. Push this project to a **private** GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Keep the detected settings (Framework Preset: **Next.js**, Root Directory: `./`, default build and output settings).
4. Click **Deploy**.

To deploy without GitHub, run `npx vercel` in the project folder (preview), then `npx vercel --prod` (live).

Note: anyone who has the live link can view the photos and letter.
