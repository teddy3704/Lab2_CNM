# Lab 2 - Premium Full-Stack Next.js Portfolio

Day la bai Lab 2 duoc nang cap thanh mot portfolio full-stack co visual direction ro rang, identity ca nhan day du va flow demo giong mot san pham that.

Chu so huu hien tai:

- Phan Van Tien
- MSSV 2212472
- GitHub: https://github.com/teddy3704

## Tong quan

Project duoc xay dung bang Next.js App Router va to chuc nhu mot he thong hoan chinh, khong chi la mot bai nop mon hoc. Toan site gom:

- Homepage co premium editorial hero, product-style sections va selected work
- About / Resume / Projects / Blog / Contact duoc dong bo trong cung visual system
- Blog co nested layout, dynamic route, loading state, error boundary va local not-found
- Contact page co server action thuc su, validation bang Zod va local persistence de demo mutation
- Footer, 404, CTA, loading states va skeletons deu duoc polish de giu cam giac production-ready

## Kien truc chinh

- Root layout dung chung navbar, footer, ambient background va metadata
- App Router segment rieng cho blog qua `/blog` va `/blog/[slug]`
- Shared typed data cho profile, projects va posts
- Contact flow:
  - client form su dung `useActionState` va `useFormStatus`
  - validation phia server bang `zod`
  - mutation qua server action
  - luu brief vao `data/contact-submissions.json`
  - render lai feed recent requests ngay tren giao dien
- Public JSON APIs:
  - `/api/contact`
  - `/api/posts`
  - `/api/insights`

## Cong nghe

- Next.js 16 App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Zod

## Chay local

```bash
npm install
npm run dev
```

Mo `http://localhost:3000`

## Route nen test

- Trang chu: `http://localhost:3000`
- Gioi thieu: `http://localhost:3000/about`
- Ho so: `http://localhost:3000/resume`
- Du an: `http://localhost:3000/projects`
- Contact flow: `http://localhost:3000/contact`
- Blog list: `http://localhost:3000/blog`
- Blog detail 1: `http://localhost:3000/blog/app-router-cho-portfolio-sinh-vien`
- Blog detail 2: `http://localhost:3000/blog/server-action-khong-chi-la-submit-form`
- Error boundary demo: `http://localhost:3000/blog?demo=error`
- Blog not found: `http://localhost:3000/blog/slug-khong-ton-tai`
- Global 404: `http://localhost:3000/trang-khong-co`
- API insights: `http://localhost:3000/api/insights`

## Kiem tra chat luong

```bash
npm run build
npm run lint
```

Ca hai lenh tren da duoc xac nhan pass o local sau khi hoan thien giao dien va full-stack flow.

## Ghi chu ve persistence

Du lieu tu form contact hien duoc luu vao file `data/contact-submissions.json`. Cach nay phu hop cho bai lab va local demo. Neu deploy len moi truong serverless thuc te, nen doi sang database hoac external storage.
