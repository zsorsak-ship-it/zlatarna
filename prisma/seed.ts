// prisma/seed.ts
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const products = [
  // Crystal Bowls
  {
    name: "Kristalna posoda Empress",
    slug: "kristalna-posoda-empress",
    description:
      "Elegantna kristalna posoda ročne izdelave, ki s svojo briljantno površino in natančno rezbarijami ustvarja igro svetlobe. Idealna za serviranje sadja, slaščic ali kot dekorativni kos v vsakem domu. Vsak kos je unikaten in nosi pečat mojstrskega steklarske tradicije.",
    price: 189.0,
    comparePrice: 229.0,
    images: JSON.stringify([
      "/images/bowl-empress.jpg",
      "/images/bowl-empress-2.jpg",
    ]),
    category: "posode",
    stock: 12,
    featured: true,
    material: "24% Svinčev kristal",
    weight: 850,
    dimensions: JSON.stringify({ width: 28, height: 12, depth: 28 }),
  },
  {
    name: "Kristalna posoda Royal",
    slug: "kristalna-posoda-royal",
    description:
      "Kraljevska kristalna posoda z zlatimi detajli in klasičnim vzorcem rezbarij. Popolna za posebne priložnosti in slavnostne mize. Ročno barvana zlata robova dodajata edinstveno luksuzno noto.",
    price: 245.0,
    images: JSON.stringify(["/images/bowl-royal.jpg"]),
    category: "posode",
    stock: 8,
    featured: true,
    material: "24% Svinčev kristal, 24K zlato",
    weight: 1100,
    dimensions: JSON.stringify({ width: 32, height: 14, depth: 32 }),
  },
  {
    name: "Kristalna skleda Serenity",
    slug: "kristalna-skleda-serenity",
    description:
      "Minimalistična kristalna skleda z nežnim reliefnim vzorcem cvetov. Sodobna eleganca za moderni dom. Primerna za sladice, solate ali kot samostojna dekoracija.",
    price: 134.0,
    images: JSON.stringify(["/images/bowl-serenity.jpg"]),
    category: "posode",
    stock: 15,
    featured: false,
    material: "Brezsvinčev kristal",
    weight: 620,
    dimensions: JSON.stringify({ width: 24, height: 10, depth: 24 }),
  },

  // Crystal Glasses
  {
    name: "Komplet kozarcev za vino Aurora (6 kos)",
    slug: "kozarci-vino-aurora-6",
    description:
      "Eleganten komplet šestih kozarcev za rdeče vino iz ročno pihanega kristala. Tanka stena (1.2mm) zagotavlja izjemen občutek v roki in čistost okusa. Dolga noga z blagim zaključkom daje kozarcu aristokratski videz.",
    price: 298.0,
    comparePrice: 350.0,
    images: JSON.stringify([
      "/images/glasses-aurora.jpg",
      "/images/glasses-aurora-2.jpg",
    ]),
    category: "kozarci",
    stock: 20,
    featured: true,
    material: "Ročno pihano kristalno steklo",
    weight: 1200,
    dimensions: JSON.stringify({ width: 9, height: 24, depth: 9 }),
  },
  {
    name: "Kozarci za šampanjec Céleste (4 kos)",
    slug: "kozarci-sampanjec-celeste-4",
    description:
      "Razkošni kozarci za šampanjec v obliki tulipana, ki ohranjajo mehurčke dlje in izboljšajo aromo peneče pijače. Ozka odprtina usmerja arome neposredno k nosu. Set štirih kozarcev v elegantni darilni škatli.",
    price: 189.0,
    images: JSON.stringify(["/images/glasses-celeste.jpg"]),
    category: "kozarci",
    stock: 18,
    featured: true,
    material: "Kristalno steklo Riedel stil",
    weight: 800,
    dimensions: JSON.stringify({ width: 7, height: 26, depth: 7 }),
  },
  {
    name: "Whisky set Gentleman (2 kozarca + karaf)",
    slug: "whisky-set-gentleman",
    description:
      "Klasičen whisky set za pravega gentlemana. Vsebuje dva nizka kozarca Old Fashioned in kristalno karafco z zamaški. Diamantni rezbar vzorec lovi svetlobo in ustvarja neustavljiv blesk na vsakem omarniku ali baru.",
    price: 224.0,
    comparePrice: 269.0,
    images: JSON.stringify(["/images/whisky-gentleman.jpg"]),
    category: "kozarci",
    stock: 10,
    featured: false,
    material: "24% Svinčev kristal",
    weight: 1450,
    dimensions: JSON.stringify({ width: 22, height: 28, depth: 12 }),
  },
  {
    name: "Komplet kozarcev za vodo Crystal Clear (6 kos)",
    slug: "kozarci-voda-crystal-clear-6",
    description:
      "Preprosta a sofisticirana linija kozarcev za vodo vsakodnevne rabe. Lahka teža in ergonomska oblika sta idealni za vsak dan, medtem ko kristalna čistost stekla zagotavlja premium izgled na vsaki mizi.",
    price: 145.0,
    images: JSON.stringify(["/images/glasses-water.jpg"]),
    category: "kozarci",
    stock: 25,
    featured: false,
    material: "Brezsvinčev kristal",
    weight: 900,
    dimensions: JSON.stringify({ width: 8, height: 15, depth: 8 }),
  },

  // Decorative Glass Items
  {
    name: "Kristalni svečnik Lumière (par)",
    slug: "kristalni-svecnik-lumiere-par",
    description:
      "Sofisticiran par kristalnih svečnikov s facetiranimi površinami, ki razprši svetlobo v tisoč odtenkih. Primerni za visoke ali kratke sveče. Popolna dekoracija za jedilno mizo ali romantično vzdušje v spalnici.",
    price: 156.0,
    images: JSON.stringify(["/images/candle-lumiere.jpg"]),
    category: "dekoracija",
    stock: 14,
    featured: true,
    material: "24% Svinčev kristal",
    weight: 780,
    dimensions: JSON.stringify({ width: 8, height: 22, depth: 8 }),
  },
  {
    name: "Dekorativna vaza Opéra",
    slug: "dekorativna-vaza-opera",
    description:
      "Impozantna kristalna vaza s klasičnim rezbarskim vzorcem, ki je hkrati funkcionalna in umetniška. Idealna za sveže rože, suhe rastlinske aranžmaje ali samo kot skulptura na poli. Vaza, ki bo vselej pritegnila pogled.",
    price: 312.0,
    comparePrice: 389.0,
    images: JSON.stringify([
      "/images/vase-opera.jpg",
      "/images/vase-opera-2.jpg",
    ]),
    category: "dekoracija",
    stock: 6,
    featured: true,
    material: "24% Svinčev kristal",
    weight: 1800,
    dimensions: JSON.stringify({ width: 16, height: 38, depth: 16 }),
  },
  {
    name: "Kristalni photookvir Pearl",
    slug: "kristalni-photo-okvir-pearl",
    description:
      "Eleganten kristalni foto okvir za fotografije 13x18 cm. Biserni rob z nežno gravuro ustvarja romantičen videz. Idealno darilo za poroke, obletnice ali rojstne dneve.",
    price: 89.0,
    images: JSON.stringify(["/images/frame-pearl.jpg"]),
    category: "dekoracija",
    stock: 22,
    featured: false,
    material: "Kristalno steklo",
    weight: 420,
    dimensions: JSON.stringify({ width: 16, height: 22, depth: 3 }),
  },
  {
    name: "Kristalni kipec – Labod",
    slug: "kristalni-kipec-labod",
    description:
      "Nežno rezbana kristalna skulptura laboda, simbol ljubezni in elegance. Vsak kos je ročno ustvarjen in rahlo unikaten. Izjemno darilo ali dekorativni accent za polico ali pisalno mizo.",
    price: 119.0,
    images: JSON.stringify(["/images/figurine-swan.jpg"]),
    category: "dekoracija",
    stock: 9,
    featured: false,
    material: "Optično steklo",
    weight: 290,
    dimensions: JSON.stringify({ width: 12, height: 10, depth: 8 }),
  },

  // Gift Sets
  {
    name: "Darilni set – Poročna sreča",
    slug: "darilni-set-porocna-sreca",
    description:
      "Popoln poročni darilni set v elegantni leseni škatli: 2 kozarca za šampanjec, 2 kozarca za vino in kristalna posodica za prstane. Vsak element je ročno pakiran v svilnat papir. Priložena je prazen kartonček za osebno sporočilo.",
    price: 389.0,
    comparePrice: 459.0,
    images: JSON.stringify(["/images/gift-wedding.jpg"]),
    category: "darilni-seti",
    stock: 7,
    featured: true,
    material: "Mešanica kristalov",
    weight: 2200,
    dimensions: JSON.stringify({ width: 35, height: 15, depth: 25 }),
  },
  {
    name: "Darilni set – Whisky Connoisseur",
    slug: "darilni-set-whisky-connoisseur",
    description:
      "Prestižen darilni set za ljubitelje dobre kapljice: 4 whisky kozarci, kristalna karafca in lesena podloga za kozarce z zlatim tiskom. Pakiran v luksuzno črno škatlo z zlatim embalaž. Ideal za rojstni dan, božič ali poslovni darilo.",
    price: 345.0,
    images: JSON.stringify(["/images/gift-whisky.jpg"]),
    category: "darilni-seti",
    stock: 11,
    featured: true,
    material: "24% Svinčev kristal",
    weight: 2800,
    dimensions: JSON.stringify({ width: 40, height: 18, depth: 30 }),
  },
  {
    name: "Darilni set – Čajni ritual",
    slug: "darilni-set-cajni-ritual",
    description:
      "Zen darilni set za ljubitelje čaja: kristalni čajnik, 4 skodelice in leseni pladenj. Kristal ohranja aromo in temperaturo čaja, hkrati pa lepo prikaže barvo napitka. Paket vključuje tudi vzorčni čaj premium kakovosti.",
    price: 267.0,
    comparePrice: 319.0,
    images: JSON.stringify(["/images/gift-tea.jpg"]),
    category: "darilni-seti",
    stock: 8,
    featured: false,
    material: "Borosilikatno kristalno steklo",
    weight: 1900,
    dimensions: JSON.stringify({ width: 32, height: 20, depth: 22 }),
  },
  {
    name: "Mini darilni set – Kristalna srca (2 kos)",
    slug: "mini-darilni-set-kristalna-srca",
    description:
      "Dva nežna kristalna srca – za vas in vašo drago. Simboličen in romantičen dar za valentinovo, obletnico ali preprosto zato, ker nekoga imaš rad. Pakirana v belo svileno škatlico z rdečim trakom.",
    price: 79.0,
    images: JSON.stringify(["/images/gift-hearts.jpg"]),
    category: "darilni-seti",
    stock: 30,
    featured: false,
    material: "Optično steklo",
    weight: 280,
    dimensions: JSON.stringify({ width: 14, height: 8, depth: 10 }),
  },
];

async function main() {
  console.log("🌱 Seeding database...");

  // Clear existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.admin.deleteMany();

  // Create admin user
  const hashedPassword = await bcrypt.hash("admin123", 12);
  const admin = await prisma.admin.create({
    data: {
      email: "admin@zlatarna.si",
      password: hashedPassword,
      name: "Administrator",
    },
  });
  console.log(`✅ Admin created: ${admin.email} / password: admin123`);

  // Create products
  for (const product of products) {
    await prisma.product.create({ data: product });
  }
  console.log(`✅ ${products.length} products created`);

  // Create a sample order
  const sampleProduct = await prisma.product.findFirst();
  if (sampleProduct) {
    const order = await prisma.order.create({
      data: {
        status: "PAID",
        totalAmount: sampleProduct.price,
        customerName: "Ana Novak",
        customerEmail: "ana.novak@example.com",
        customerPhone: "+386 41 123 456",
        addressLine1: "Slovenska cesta 1",
        city: "Ljubljana",
        postalCode: "1000",
        country: "Slovenija",
        stripeSessionId: "cs_test_sample123",
        items: {
          create: {
            productId: sampleProduct.id,
            quantity: 1,
            price: sampleProduct.price,
          },
        },
      },
    });
    console.log(`✅ Sample order created: ${order.id}`);
  }

  console.log("🎉 Seeding complete!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
