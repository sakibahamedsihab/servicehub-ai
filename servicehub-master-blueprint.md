# ServiceHub — Master Blueprint (Final)

> Multi-vendor appointment booking platform. Next.js (Better Auth) + Express (native MongoDB driver) monorepo, JWT-bridged auth, zod validation, Cloudinary image hosting.

---

## 1. Concept — এক লাইনে

Vendor সার্ভিস + সময় লিস্ট করে, Customer বুক করে, Admin সব মডারেট করে। মূল ইঞ্জিন দুইটা: **slot generation** (availability → bookable time) আর **booking state machine** (pending→confirmed→completed)।

---

## 2. Final Tech Stack (A–Z)

| প্রযুক্তি | ব্যবহার | 
|---|---|
| Next.js 16 (App Router, Turbopack) | Frontend |
| React 19 + TypeScript | UI + type safety |
| Tailwind CSS | Styling |
| Better Auth (`emailAndPassword`, `admin()`, `jwt()` plugins) | Auth (Next.js side) |
| jose | Express-এ JWT/JWKS verify |
| Express.js + TypeScript | Backend API |
| MongoDB (native `mongodb` driver, Mongoose নয়) | Database access |
| **zod** | Request payload validation (client + server উভয় জায়গায়) |
| **Cloudinary** | Image hosting (signed upload) |
| Recharts | Dashboard চার্ট |
| cors, dotenv | Express utilities |
| ESLint + Prettier | Code quality |
| Git — **monorepo, 2 ফোল্ডার** (`client/`, `server/`) | Version control |
| Vercel (client) + Render/Railway (server) + MongoDB Atlas | Deployment |

---

## 3. Monorepo Structure

```
servicehub/                          # single git repo
├── client/                          # Next.js 16 + Better Auth
│   ├── src/
│   │   ├── app/
│   │   │   ├── page.tsx
│   │   │   ├── services/{page.tsx, [id]/page.tsx}
│   │   │   ├── vendors/[id]/page.tsx
│   │   │   ├── about|contact|how-it-works|faq/page.tsx
│   │   │   ├── login/page.tsx
│   │   │   ├── register/page.tsx
│   │   │   ├── api/auth/[...all]/route.ts        # Better Auth handler
│   │   │   ├── dashboard/
│   │   │   │   ├── layout.tsx
│   │   │   │   ├── page.tsx
│   │   │   │   ├── bookings/page.tsx
│   │   │   │   ├── services/{page.tsx, create/page.tsx}
│   │   │   │   ├── booking-requests/page.tsx
│   │   │   │   ├── availability/page.tsx
│   │   │   │   └── profile/page.tsx
│   │   │   └── admin/{page.tsx, vendors/page.tsx, users/page.tsx}
│   │   ├── components/
│   │   │   ├── layout/{Navbar.tsx*, Footer.tsx, DashboardSidebar.tsx*}
│   │   │   ├── ui/{Button,Card,Input,Badge,SkeletonCard,Modal}.tsx
│   │   │   ├── services/{ServiceCard.tsx, ServiceGrid.tsx, ServiceFilters.tsx*, ServiceForm.tsx*, RelatedServices.tsx}
│   │   │   ├── booking/{SlotPicker.tsx*, AvailabilityForm.tsx*, BookingRequestCard.tsx*, MyBookingCard.tsx*, BookingStatusBadge.tsx}
│   │   │   ├── reviews/ReviewForm.tsx*
│   │   │   ├── admin/VendorVerifyToggle.tsx*
│   │   │   ├── charts/{BookingsLineChart.tsx*, StatusPieChart.tsx*, UserGrowthChart.tsx*}
│   │   │   ├── auth/{LoginForm.tsx*, RegisterForm.tsx*, DemoLoginButton.tsx*}
│   │   │   ├── uploads/ImageUploader.tsx*                # Cloudinary widget wrapper
│   │   │   └── home/{Hero.tsx, Categories.tsx, HowItWorks.tsx, Stats.tsx, Testimonials.tsx, FAQ.tsx*, Newsletter.tsx*}
│   │   ├── lib/
│   │   │   ├── auth.ts                # Better Auth server config
│   │   │   ├── auth-client.ts         # React client hooks
│   │   │   ├── mongo.ts               # native client, Better Auth adapter এর জন্য
│   │   │   ├── http.ts                # fetch wrapper + JWT attach
│   │   │   ├── services.ts | vendors.ts | bookings.ts | availability.ts | reviews.ts | admin.ts | uploads.ts
│   │   │   └── getSessionOrRedirect.ts
│   │   ├── schemas/                   # zod schemas (client-side form validation)
│   │   │   ├── service.schema.ts
│   │   │   ├── booking.schema.ts
│   │   │   └── vendorProfile.schema.ts
│   │   └── types/{user.ts, service.ts, booking.ts}
│   │   (* = "use client" কম্পোনেন্ট — page.tsx কখনো না)
│   └── package.json
│
└── server/                          # Express + TS
    ├── src/
    │   ├── index.ts
    │   ├── config/{mongo.ts, cloudinary.ts}
    │   ├── db/{collections.ts, indexes.ts}
    │   ├── models/                  # plain TS interfaces
    │   │   ├── VendorProfile.ts | Service.ts | Availability.ts | Booking.ts | Review.ts
    │   ├── schemas/                 # zod schemas (server-side validation — client এরটার সাথে shared/mirrored)
    │   │   ├── service.schema.ts | booking.schema.ts | vendorProfile.schema.ts | availability.schema.ts
    │   ├── controllers/
    │   │   ├── serviceController.ts | availabilityController.ts | bookingController.ts
    │   │   ├── vendorController.ts | adminController.ts | uploadController.ts
    │   ├── routes/
    │   │   ├── serviceRoutes.ts | bookingRoutes.ts | vendorRoutes.ts | adminRoutes.ts | uploadRoutes.ts
    │   ├── middleware/
    │   │   ├── verifyToken.ts       # JWT verify via JWKS
    │   │   ├── requireRole.ts
    │   │   ├── validate.ts          # generic zod-validation middleware
    │   │   └── errorHandler.ts
    │   ├── utils/generateSlots.ts
    │   └── types/express.d.ts
    ├── .env
    └── package.json
```

---

## 4. Database Collections (native driver, zod-guarded)

### Example: Service — TS interface + zod schema পাশাপাশি

```ts
// models/Service.ts
export interface Service {
  _id: ObjectId;
  vendorId: ObjectId;
  title: string;
  description: string;
  category: string;
  price: number;
  durationMinutes: number;
  imageUrl?: string;       // Cloudinary secure_url
  imagePublicId?: string;  // Cloudinary public_id (delete/replace-এর জন্য)
  isActive: boolean;
  createdAt: Date;
}
```

```ts
// schemas/service.schema.ts
import { z } from "zod";

export const createServiceSchema = z.object({
  title: z.string().min(3).max(100),
  description: z.string().min(10).max(1000),
  category: z.string().min(2),
  price: z.number().positive(),
  durationMinutes: z.number().int().min(15).max(480),
  imageUrl: z.string().url().optional(),
  imagePublicId: z.string().optional(),
});

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
```

```ts
// middleware/validate.ts — reusable zod middleware
import { ZodSchema } from "zod";

export function validate(schema: ZodSchema) {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(400).json({ error: result.error.flatten() });
    }
    req.body = result.data;
    next();
  };
}

// usage: router.post('/services', verifyToken, requireRole('vendor'), validate(createServiceSchema), createService)
```

অন্য collections (VendorProfile, Availability, Booking, Review) একই প্যাটার্নে — TS interface (shape) + zod schema (runtime validation), আগের ব্লুপ্রিন্ট থেকে ফিল্ড অপরিবর্তিত।

---

## 5. Auth Bridge (Better Auth → Express JWT)

```
Login (Next.js) → Better Auth session + JWT issue
     → Next.js lib/http.ts প্রতি কলে JWT অ্যাটাচ করে (Authorization: Bearer)
     → Express verifyToken মিডলওয়্যার jose দিয়ে JWKS-এর বিরুদ্ধে verify করে
     → req.user = { id, role } বসায়
     → requireRole() রুট-লেভেল অ্যাক্সেস কন্ট্রোল করে
```
কোড ডিটেইল আগের মেসেজে দেওয়া আছে (`lib/auth.ts`, `middleware/verifyToken.ts`) — অপরিবর্তিত।

---

## 6. Image Upload Flow (Cloudinary — signed, secure pattern)

```
1. Client: "Add Service" ফর্মে ImageUploader.tsx (client component) ছবি সিলেক্ট করে
2. Client → Express: GET /api/uploads/signature   (JWT সহ, protected)
3. Express: cloudinary SDK দিয়ে signature+timestamp জেনারেট করে (API secret কখনো client-এ যায় না)
4. Client: সরাসরি Cloudinary API-তে আপলোড করে (signature সহ)
5. Cloudinary রিটার্ন করে secure_url + public_id
6. Client: ওই secure_url ফর্মের imageUrl ফিল্ডে বসিয়ে বাকি ফর্মের সাথে সাবমিট করে
```

```ts
// server/src/config/cloudinary.ts
import { v2 as cloudinary } from "cloudinary";
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
export default cloudinary;
```

```ts
// server/src/controllers/uploadController.ts
import cloudinary from "../config/cloudinary";

export function getUploadSignature(req, res) {
  const timestamp = Math.round(Date.now() / 1000);
  const signature = cloudinary.utils.api_sign_request(
    { timestamp, folder: "servicehub" },
    process.env.CLOUDINARY_API_SECRET!
  );
  res.json({ timestamp, signature, cloudName: process.env.CLOUDINARY_CLOUD_NAME, apiKey: process.env.CLOUDINARY_API_KEY });
}
```

```tsx
// client/src/components/uploads/ImageUploader.tsx  ("use client")
"use client";
import { getUploadSignature } from "@/lib/uploads";

export function ImageUploader({ onUploaded }: { onUploaded: (url: string, publicId: string) => void }) {
  async function handleFile(file: File) {
    const { timestamp, signature, cloudName, apiKey } = await getUploadSignature();
    const formData = new FormData();
    formData.append("file", file);
    formData.append("api_key", apiKey);
    formData.append("timestamp", String(timestamp));
    formData.append("signature", signature);
    formData.append("folder", "servicehub");

    const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
      method: "POST",
      body: formData,
    });
    const data = await res.json();
    onUploaded(data.secure_url, data.public_id);
  }

  return <input type="file" accept="image/*" onChange={(e) => e.target.files && handleFile(e.target.files[0])} />;
}
```

> **কেন signed upload, unsigned না?** Unsigned upload preset ব্যবহার করলে যে কেউ browser থেকে সরাসরি তোমার Cloudinary অ্যাকাউন্টে যেকোনো কিছু আপলোড করতে পারবে (abuse risk)। Signed upload-এ প্রতিটা আপলোডের অনুমতি Express (JWT-protected) থেকে আসে — শুধু logged-in vendor-ই আপলোড করতে পারবে।

---

## 7. API Routes (Express)

```
# Services
GET    /api/services                ?category=&minPrice=&maxPrice=&sort=&page=
GET    /api/services/:id
POST   /api/services                [verifyToken, requireRole('vendor'), validate(createServiceSchema)]
PUT    /api/services/:id            [verifyToken, requireRole('vendor'), ownerCheck, validate(updateServiceSchema)]
DELETE /api/services/:id            [verifyToken, requireRole('vendor'), ownerCheck]

# Availability
GET    /api/vendors/:vendorId/availability
POST   /api/vendors/:vendorId/availability   [verifyToken, requireRole('vendor'), ownerCheck, validate(availabilitySchema)]
GET    /api/services/:id/slots?date=

# Bookings
POST   /api/bookings                [verifyToken, requireRole('customer'), validate(createBookingSchema)]
GET    /api/bookings/my             [verifyToken, requireRole('customer')]
GET    /api/bookings/vendor         [verifyToken, requireRole('vendor')]
PATCH  /api/bookings/:id/status     [verifyToken, requireRole('vendor'), ownerCheck]
PATCH  /api/bookings/:id/cancel     [verifyToken]

# Reviews
POST   /api/reviews                 [verifyToken, requireRole('customer'), validate(reviewSchema)]
GET    /api/services/:id/reviews

# Uploads
GET    /api/uploads/signature       [verifyToken, requireRole('vendor')]

# Admin
GET    /api/admin/vendors           [verifyToken, requireRole('admin')]
PATCH  /api/admin/vendors/:id/verify [verifyToken, requireRole('admin')]
GET    /api/admin/stats             [verifyToken, requireRole('admin')]
```

---

## 8. Booking State Machine (অপরিবর্তিত)

```
pending → confirmed → completed
   ↓
cancelled (customer/vendor)
   ↓
rejected (vendor only, from pending)
```

---

## 9. Page List, Home Sections, Roles — সংক্ষিপ্ত রেফারেন্স

- **Roles:** Customer, Vendor, Admin (Better Auth admin plugin দিয়ে)
- **Public pages:** `/`, `/services`, `/services/[id]`, `/vendors/[id]`, `/about`, `/contact`, `/how-it-works`, `/faq`, `/login`, `/register`
- **Protected:** `/dashboard/*` (role অনুযায়ী), `/admin/*`
- **Home — 8 সেকশন:** Hero → Categories → How It Works → Featured Services → For Vendors CTA → Stats → Testimonials → FAQ/Newsletter

---

## 10. ⚠️ Non-negotiable Rules (পুরো প্রজেক্ট জুড়ে)

1. **`page.tsx` কখনো `"use client"` না** — ইন্টারেক্টিভ অংশ আলাদা কম্পোনেন্টে (উপরের ফোল্ডার স্ট্রাকচারে `*` চিহ্নিত ফাইলগুলো)
2. **সব ফর্ম ইনপুট zod দিয়ে validate** — client-side (UX-এর জন্য দ্রুত ফিডব্যাক) এবং server-side (নিরাপত্তার জন্য, client bypass করা সম্ভব বলে) — দুই জায়গাতেই
3. **Cloudinary secret কখনো client bundle-এ যাবে না** — শুধু signature endpoint দিয়ে
4. **Ownership check** — vendor শুধু নিজের service/booking-এ write access পাবে
5. **Native driver-এ zod ছাড়া কোনো raw `insertOne`/`updateOne` না** — validation ছাড়া garbage data ঢোকার ঝুঁকি

---

## 11. Task Breakdown — ফেজভিত্তিক (updated with zod + Cloudinary)

### Phase 0 — Setup
- [ ] Monorepo init: root এ `client/` ও `server/` ফোল্ডার, root এ shared `.gitignore`
- [ ] Next.js init (`client/`), Express+TS init (`server/`)
- [ ] MongoDB Atlas (`servicehub_auth`, `servicehub_app`)
- [ ] **Cloudinary অ্যাকাউন্ট বানানো**, cloud name/API key/secret সংগ্রহ
- [ ] `.env` (client + server) — Cloudinary keys server-এ, client-এ শুধু public config যদি লাগে

### Phase 1 — Auth (Better Auth)
- [ ] `lib/auth.ts` (mongodbAdapter + admin + jwt প্লাগিন)
- [ ] Login/Register — 🔹 client কম্পোনেন্ট আলাদা
- [ ] JWKS/token endpoint টেস্ট

### Phase 2 — Auth Bridge (Express)
- [ ] `verifyToken.ts` (jose + JWKS)
- [ ] `requireRole.ts`
- [ ] ডামি protected route দিয়ে এন্ড-টু-এন্ড টেস্ট

### Phase 3 — zod Validation Layer
- [ ] সব schema ফাইল লেখা (`schemas/*.schema.ts`) — Service, Availability, Booking, Review, VendorProfile
- [ ] `middleware/validate.ts` জেনেরিক মিডলওয়্যার
- [ ] প্রতিটা write route-এ `validate(schema)` বসানো
- [ ] client-side ফর্মেও একই schema import করে react-hook-form বা ম্যানুয়াল ভ্যালিডেশনে ব্যবহার (client+server একই schema শেয়ার করলে সবচেয়ে DRY — চাইলে `schemas/` ফোল্ডার একটা shared package/symlink করা যায়)

### Phase 4 — Core Backend (Business Logic)
- [ ] VendorProfile, Service, Availability, Booking, Review CRUD (আগের ব্লুপ্রিন্ট অনুযায়ী)
- [ ] `generateSlots.ts` + ইউনিট টেস্ট
- [ ] Booking status transition validation

### Phase 5 — Cloudinary Integration
- [ ] `config/cloudinary.ts`
- [ ] `GET /api/uploads/signature` এন্ডপয়েন্ট
- [ ] 🔹 `components/uploads/ImageUploader.tsx` client কম্পোনেন্ট
- [ ] `lib/uploads.ts` — `getUploadSignature()`
- [ ] Service create/edit ফর্মে ইন্টিগ্রেট করে টেস্ট (আপলোড → URL ফেরত → ফর্মে বসা → সাবমিট)

### Phase 6 — Frontend Shell & Static Pages
- [ ] Navbar(🔹)/Footer, UI kit, Home (৮ সেকশন), About/Contact/FAQ/How-it-works
- [ ] `grep -rln "use client" app --include="page.tsx"` → খালি রেজাল্ট কনফার্ম

### Phase 7 — Frontend Data Integration
- [ ] `lib/http.ts`, `lib/services.ts` ইত্যাদি
- [ ] Explore page + filters(🔹) + skeleton
- [ ] Details page + SlotPicker(🔹)
- [ ] Booking submit ফ্লো

### Phase 8 — Dashboards
- [ ] Vendor: Add/Manage Service(🔹 ফর্মে ImageUploader সহ), Availability(🔹), Booking Requests(🔹)
- [ ] Customer: My Bookings(🔹), Review(🔹)
- [ ] Profile(🔹)

### Phase 9 — Admin + Charts
- [ ] Admin dashboard, vendor verify(🔹)
- [ ] Recharts (🔹 সব chart কম্পোনেন্ট)

### Phase 10 — Seed, Polish, Deploy
- [ ] Seed script (1 admin, 2 vendor + service+availability+**Cloudinary-hosted sample images**, 1-2 customer)
- [ ] Demo login বাটন(🔹)
- [ ] Loading/error/empty states, responsiveness, broken-link চেক
- [ ] ফাইনাল `"use client"` অডিট
- [ ] Deploy: Vercel (client) + Render/Railway (server) + Atlas + Cloudinary env vars সব জায়গায় সেট
- [ ] README + demo credentials

---

## 12. Demo Credentials Plan

```
Admin:    admin@servicehub.com    / Admin@123
Vendor:   vendor@servicehub.com   / Vendor@123   (2-3 seeded services w/ Cloudinary images)
Customer: customer@servicehub.com / Customer@123
```

---

## এখন সত্যিই শুরু করার সময়

Phase 0 এর কমান্ড দিয়ে শুরু করি?
