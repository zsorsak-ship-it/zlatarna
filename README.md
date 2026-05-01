# 💎 Zlatarna Kristal — Premium E-Commerce Shop

Popolna spletna kristalna e-commerce aplikacija zgrajena z Next.js 14, TypeScript, Tailwind CSS, Prisma, Stripe in Framer Motion.

---

## 🚀 Tehnologije

| Tehnologija | Namen |
|---|---|
| **Next.js 14** | React framework z App Router |
| **TypeScript** | Tipska varnost |
| **Tailwind CSS** | Stilizacija |
| **Framer Motion** | Animacije |
| **Prisma + SQLite** | Baza podatkov (lokalno) |
| **Stripe** | Plačila |
| **iron-session** | Admin avtentikacija |
| **react-hot-toast** | Obvestila |

---

## 📋 KORAK 1: Namestitev

### Predpogoji
- Node.js 18+ ([nodejs.org](https://nodejs.org))
- npm ali yarn
- Stripe račun ([stripe.com](https://stripe.com))

### Klonirajte in namestite

```bash
# Pojdite v mapo projekta
cd zlatarna

# Namestite odvisnosti
npm install

# Ustvarite .env.local iz predloge
cp .env.example .env.local
```

---

## 📋 KORAK 2: Environment Variables

Uredite datoteko `.env.local`:

```env
# Baza (SQLite za lokalni razvoj)
DATABASE_URL="file:./dev.db"

# Session (generirajte z: openssl rand -base64 32)
SESSION_SECRET="vaš-naključni-ključ-min-32-znakov"

# Stripe (pridobite na dashboard.stripe.com)
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# URL aplikacije
NEXT_PUBLIC_BASE_URL="http://localhost:3000"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_..."
```

---

## 📋 KORAK 3: Nastavitev Stripe

### 3.1 Ustvarite Stripe račun
1. Pojdite na [dashboard.stripe.com](https://dashboard.stripe.com)
2. Registrirajte se ali se prijavite
3. Ostanite v **Test Mode** (toggle v levem zgornjem kotu)

### 3.2 Pridobite API ključe
1. V Stripe Dashboard → **Developers** → **API keys**
2. Kopirajte **Publishable key** (`pk_test_...`) → `STRIPE_PUBLISHABLE_KEY` in `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
3. Kopirajte **Secret key** (`sk_test_...`) → `STRIPE_SECRET_KEY`

### 3.3 Nastavite Webhook (za produkcijo)
1. Stripe Dashboard → **Developers** → **Webhooks**
2. Kliknite **Add endpoint**
3. URL: `https://vasa-domena.vercel.app/api/webhooks/stripe`
4. Events: izberite **`checkout.session.completed`**
5. Kopirajte **Signing secret** → `STRIPE_WEBHOOK_SECRET`

### 3.4 Lokalno testiranje webhookov
```bash
# Namestite Stripe CLI
# macOS: brew install stripe/stripe-cli/stripe
# Windows: https://github.com/stripe/stripe-cli/releases

# Prijavite se
stripe login

# Posredujte webhooks na lokalni strežnik
stripe listen --forward-to localhost:3000/api/webhooks/stripe

# Kopirajte izpisani "whsec_..." v STRIPE_WEBHOOK_SECRET
```

### 3.5 Testne kartice
| Kartica | Številka | Mesec/Leto | CVV |
|---|---|---|---|
| Uspešno | `4242 4242 4242 4242` | 12/34 | 123 |
| Zavrnjeno | `4000 0000 0000 0002` | 12/34 | 123 |
| 3D Secure | `4000 0025 0000 3155` | 12/34 | 123 |

---

## 📋 KORAK 4: Inicializacija baze

```bash
# Generirajte Prisma Client
npm run db:generate

# Ustvarite tabele v bazi
npm run db:push

# Naložite testne podatke (15 izdelkov + admin + vzorčno naročilo)
npm run db:seed
```

**Privzeti admin podatki:**
- Email: `admin@zlatarna.si`
- Geslo: `admin123`

---

## 📋 KORAK 5: Zagon lokalno

```bash
# Zaženite razvojni strežnik
npm run dev
```

Odprite browser na **http://localhost:3000**

### Dostopne strani:
| URL | Opis |
|---|---|
| `/` | Domača stran → preusmeri na `/home` |
| `/home` | Glavna stran s hero sekcijo |
| `/produkti` | Vsi izdelki z filtri |
| `/produkt/[slug]` | Posamezni izdelek |
| `/kategorija/[slug]` | Kategorija |
| `/kosarica` | Košarica in checkout |
| `/o-nas` | O nas stran |
| `/kontakt` | Kontaktna stran |
| `/narocilo/uspeh` | Uspešno plačilo |
| `/admin` | Admin dashboard |
| `/admin/prijava` | Admin prijava |
| `/admin/produkti` | Upravljanje izdelkov |
| `/admin/narocila` | Upravljanje naročil |

---

## 📋 KORAK 6: Objava na Vercel

### 6.1 Priprava
```bash
# Preverite, da build deluje lokalno
npm run build
```

### 6.2 Deploy na Vercel

**Možnost A: Vercel CLI**
```bash
# Namestite Vercel CLI
npm install -g vercel

# Deployjte
vercel

# Sledite navodilom
```

**Možnost B: GitHub + Vercel Dashboard**
1. Pushajte kodo na GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/vas-username/zlatarna.git
   git push -u origin main
   ```
2. Pojdite na [vercel.com](https://vercel.com)
3. **New Project** → Importirajte GitHub repo
4. Kliknite **Deploy**

### 6.3 Environment Variables na Vercel
V Vercel Dashboard → **Settings** → **Environment Variables** dodajte:

```
DATABASE_URL          = postgresql://...  (← spremenite na PostgreSQL za produkcijo!)
SESSION_SECRET        = vaš-secret
STRIPE_PUBLISHABLE_KEY = pk_live_...
STRIPE_SECRET_KEY     = sk_live_...
STRIPE_WEBHOOK_SECRET = whsec_...
NEXT_PUBLIC_BASE_URL  = https://vasa-domena.vercel.app
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY = pk_live_...
```

### 6.4 PostgreSQL za produkcijo
Priporočamo [Neon](https://neon.tech) (brezplačno):
1. Ustvarite račun na neon.tech
2. Ustvarite novo bazo
3. Kopirajte connection string
4. Spremenite `DATABASE_URL` na Vercel

Nato na Vercel po deployu:
```bash
# V Vercel terminal ali z vercel CLI
npx prisma db push
npx prisma db seed
```

---

## 📋 KORAK 7: Ko dobite prave podatke od stranke

### 7.1 Stripe Live Mode
1. V Stripe Dashboard izklopite **Test Mode**
2. Pridobite **Live keys** (`pk_live_...` in `sk_live_...`)
3. Posodobite environment variables na Vercel
4. Ustvarite nov webhook za produkcijsko domeno

### 7.2 Zamenjava testnih izdelkov
Uredite `prisma/seed.ts`:
- Spremenite imena, opise, cene
- Dodajte URL-je pravih fotografij

Ali pa uporabite **Admin Panel** na `/admin/produkti` za ročno dodajanje.

### 7.3 Dejanske fotografije
Nadomestite placeholder URL-je z dejanskimi:
- Gostujte slike na Cloudinary, Uploadthing ali S3
- V admin panelu vpišite URL slike
- Priporočena velikost: min. 800×800px, kvadratna

### 7.4 Kontaktni podatki
Uredite v `src/components/layout/Footer.tsx`:
```tsx
// Naslov, telefon, email, delovni čas
```

### 7.5 SEO
Uredite v `src/app/layout.tsx`:
```tsx
export const metadata = {
  title: "Vaše Ime Podjetja",
  description: "Vaš opis...",
  // ...
}
```

### 7.6 Domeno
1. Kupite domeno (npr. pri Domeniu, Arnes, GoDaddy)
2. V Vercel Dashboard → **Domains** → dodajte domeno
3. Nastavite DNS zapise pri registrarju

### 7.7 Admin geslo
Spremenite privzeto geslo z novim seedom ali direktno v bazo:
```bash
# Generirajte hash za novo geslo
node -e "const bcrypt = require('bcryptjs'); bcrypt.hash('VašeNovoGeslo123', 12).then(h => console.log(h))"

# Posodobite v bazi
npx prisma studio
# → Admin → spremenite password polje
```

---

## 🛠️ Koristni ukazi

```bash
npm run dev          # Razvojni strežnik
npm run build        # Build za produkcijo
npm run start        # Produkcijski strežnik
npm run db:push      # Sinhroniziraj shemo z bazo
npm run db:seed      # Naloži testne podatke
npm run db:studio    # Prisma Studio (GUI za bazo)
npm run db:generate  # Regeneriraj Prisma client
```

---

## 📁 Struktura projekta

```
zlatarna/
├── prisma/
│   ├── schema.prisma       # Shema baze
│   └── seed.ts             # Testni podatki
├── src/
│   ├── app/
│   │   ├── (layout pages)  # Domača, produkti, kontakt...
│   │   ├── admin/          # Admin panel
│   │   ├── api/            # API routes (Stripe, auth, CRUD)
│   │   └── globals.css     # Globalni stili
│   ├── components/
│   │   ├── admin/          # Admin komponente
│   │   ├── layout/         # Header, Footer
│   │   ├── shop/           # Produkti, košarica...
│   │   └── ui/             # Generične UI komponente
│   ├── hooks/
│   │   └── useCart.tsx     # Košarica (Context + localStorage)
│   ├── lib/
│   │   ├── auth.ts         # Avtentikacija (iron-session)
│   │   ├── prisma.ts       # Prisma singleton
│   │   ├── stripe.ts       # Stripe konfiguracija
│   │   └── utils.ts        # Pomožne funkcije
│   └── types/
│       └── index.ts        # TypeScript tipi
├── .env.example            # Primer environment variables
├── .gitignore
├── next.config.ts
├── package.json
├── postcss.config.js
├── tailwind.config.ts
└── tsconfig.json
```

---

## 🎨 Barvna paleta

| Ime | Hex | Uporaba |
|---|---|---|
| Ivory | `#faf8f3` | Glavno ozadje |
| Champagne | `#f5eed8` | Sekundarno ozadje |
| Gold | `#c9a96e` | Akcent barva |
| Gold Dark | `#a07840` | Hover stanja |
| Stone 800 | `#292524` | Tekst, gumbi |

---

## ❓ Pogoste težave

**Build error: "Cannot find module @prisma/client"**
```bash
npm run db:generate
```

**Stripe checkout ne deluje**
- Preverite, da so vsi Stripe env vars nastavljeni
- Preverite konzolo za napake

**Admin prijava ne deluje**
- Preverite `SESSION_SECRET` (min. 32 znakov)
- Zaženite `npm run db:seed` za kreacijo admin računa

**Slike se ne prikazujejo**
- Lokalno je normalno, ker placeholder slike niso shranjene
- V next.config.ts so dovoljeni vsi HTTPS domeni za slike

---

## 📞 Podpora

Za vprašanja o projektu ali prilagoditvah kontaktirajte razvijalca.

---

*Zlatarna Kristal © 2024 — Vsa pravica pridržana*
