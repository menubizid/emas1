import { useEffect, useRef, useState, type ReactNode } from 'react'
import consultationPhoto from './assets/47624ebfbc73a1ff.png?inline'

const asset = (name: string) => `/assets/${name}`
const container = 'mx-auto w-full px-5 sm:px-8 xl:px-12'
const wraps = `${container} max-w-[1200px]`
const pale = 'border-y border-line bg-paper'
const section = 'py-10 md:py-14'
const card = 'rounded-xl border border-line bg-white'
const small = 'text-xs leading-[18px] text-muted'
const body = 'text-sm leading-[22px] text-muted'
const label = 'font-ui text-xs leading-4 font-semibold tracking-[1.2px] text-gold'
const title = 'font-display text-[30px] leading-[38px] font-bold tracking-[-.3px]'
const sub = 'font-display text-2xl leading-8 font-bold tracking-[-.2px]'
const miniTitle = 'font-display text-base leading-6 font-bold'
const pill = 'inline-flex min-h-11 max-w-full items-center justify-center rounded-full px-6 text-center font-ui text-sm leading-5 font-semibold tracking-[.1px] transition-colors'
const dark = `${pill} bg-ink text-white hover:bg-gold`
const white = `${pill} border border-line bg-white text-ink hover:border-metal hover:bg-cream`
const textLink = 'inline-flex min-h-11 items-center text-left font-ui font-semibold text-gold hover:underline'
const compactLink = `${textLink} text-xs leading-4 tracking-[.4px]`

const sellSteps = [
  ['Konsultasi', 'Kirim jenis, berat, dan foto emas via WhatsApp.'],
  ['Cek emas', 'XRF di toko, uji gosok saat COD.'],
  ['Sepakati harga', 'Mengikuti tabel harga hari itu.'],
  ['Uang cair', 'Transfer atau tunai hingga Rp100 juta.'],
]
const buySteps = [
  ['Pilih emas', 'Gramasi, merek, dan tipe sertifikat.'],
  ['Cek fisik', 'Periksa emas sebelum membayar.'],
  ['Bayar', 'Tunai atau transfer; saat COD, transfer ke rekening resmi toko.'],
  ['Terima nota', 'Simpan untuk dijual kembali nanti.'],
]
const services = [
  { title: 'Beli emas', icon: 'monetization_on', desc: 'Sembilan merek, mulai 0,1 gram.', link: 'Lihat harga hari ini →' },
  { title: 'Buyback Emas Antam', icon: 'verified', desc: 'Antam Certicard dan Antam Retro.', link: 'Lihat layanan →' },
  { title: 'Jual Emas Tanpa Surat', icon: 'description', desc: 'Nota hilang tetap dibeli, tanpa potongan.', link: 'Lihat layanan →' },
  { title: 'Buyback Berbagai Merek', icon: 'grid_view', desc: 'UBS, King Halim, Lotus Archi, dan lainnya.', link: 'Lihat layanan →' },
  { title: 'COD ke rumah atau kantor', icon: 'local_shipping', desc: 'Di 14 wilayah Jabodetabek.', link: 'Lihat wilayah →' },
]
const serviceDetails = [
  '',
  'Kirim foto, jenis, dan berat emas Antam Anda ke admin untuk mengecek harga buyback sebelum datang ke toko.',
  'Nota pembelian yang hilang tidak mengurangi harga. Tetap bawa KTP asli untuk verifikasi. Ketentuan untuk sertifikat dan kemasan berbeda dengan nota pembelian.',
  'Kami menerima emas dari berbagai merek, termasuk Antam, UBS, King Halim, dan Lotus Archi. Kirim foto dan gramasi untuk mengonfirmasi merek serta seri emas Anda.',
  'Layanan COD tersedia di 14 wilayah Jabodetabek. Kirim nama kecamatan atau kode pos ke admin untuk mengecek cakupan. Siapkan KTP asli; transaksi COD tidak dapat diwakilkan.',
]
const shops = [
  { title: 'ITC Depok', desc: 'Margonda, Kota Depok.', phone: '0895-2047-9484', wa: '6289520479484' },
  { title: 'Blok M Square', desc: 'Melawai, Jakarta Selatan.', phone: '0851-2329-9404', wa: '6285123299404' },
]
const docs = [
  ['badge', 'KTP Asli', 'Identitas pemilik emas'],
  ['account_balance', 'Rekening Bank', 'Atas nama sesuai KTP'],
  ['contract', 'Surat Bermaterai', 'Disiapkan oleh toko'],
]
const requirements = [
  'KTP asli atas nama pemilik emas',
  'Rekening atas nama yang sama dengan KTP',
  'Foto selfie dengan KTP (khusus COD)',
  'Surat pernyataan bermaterai, disiapkan toko',
  'COD tidak dapat diwakilkan',
]
const assessments = [
  { image: 'd62257b558728daf.png', title: 'Merek, seri, dan tahun', desc: 'Harga dibedakan per jenis dan tahun produksi.', link: 'Daftar merek →', service: 3 },
  { image: '260365f9113195b6.png', title: 'Kemasan dan sertifikat', desc: 'Kemasan rusak dipotong Rp5.000–Rp50.000/gram; sertifikat hilang dihargai harga emas lantakan.' },
  { image: '6152e0f66b5112d7.png', title: 'Nota pembelian', desc: 'Nota hilang tidak dipotong harganya.', link: 'Jual Emas Tanpa Surat →', service: 2 },
]
const faq = [
  ['Berapa minimal transaksi?', '0,1 gram, untuk beli maupun buyback.'],
  ['Berapa lama proses buyback di toko?', 'Dana cair maksimal 15 menit setelah pengecekan emas dan kesepakatan harga.'],
  ['Bagaimana prosedur COD?', 'Hubungi admin untuk mengecek wilayah dan menyepakati jadwal. Siapkan KTP asli dan lakukan transaksi sendiri. Emas diperiksa di lokasi; untuk pembelian, transfer ke rekening resmi toko.'],
  ['Apakah harga jual dan buyback sama?', 'Tidak. Harga beli adalah yang Anda bayar saat membeli, sedangkan harga buyback adalah yang Anda terima saat menjual kembali. Selisihnya menutup biaya dan risiko perubahan harga.'],
]
const media = {
  sell: {
    image: '99226914f64b6cf1.png',
    title: 'Alur jual beli di toko Berkah Gold',
    caption: 'Video 45–60 detik: alur jual beli di toko Berkah Gold (cek XRF, timbang, bayar).',
  },
  buy: {
    image: '882959fe47719aba.png',
    title: 'Memilih dan membeli emas di toko',
    caption: 'Video 30 detik: memilih dan membeli emas di toko.',
  },
}

type ModalView =
  | { type: 'contact'; heading: string; message: string }
  | { type: 'price' }
  | { type: 'service'; index: number }
  | { type: 'shop'; index: number }
  | { type: 'guide'; mode: 'sell' | 'buy' }

function SvgAsset({ name }: { name: string }) {
  return <img alt="" src={asset(`${name}.svg`)} className="block shrink-0 max-w-none" />
}

function Symbol({ name, className = '' }: { name: string; className?: string }) {
  return <span aria-hidden="true" className={`inline-block overflow-hidden whitespace-nowrap font-symbol leading-none ${className}`}>{name}</span>
}

function Photo({ name, source, alt = '', className = '' }: ({ name: string; source?: never } | { name?: never; source: string }) & { alt?: string; className?: string }) {
  const [attempt, setAttempt] = useState(0)
  return attempt >= 2
    ? <div role="img" aria-label={`${alt ? `${alt}: ` : ''}Gambar tidak tersedia`} className="absolute inset-0 grid place-items-center bg-cream p-4 text-center text-sm text-gold">Gambar tidak tersedia</div>
    : <img src={source ?? `${asset(name!)}${attempt === 1 ? '?retry=1' : ''}`} alt={alt} onError={() => setAttempt(source ? 2 : attempt + 1)} className={`absolute inset-0 h-full w-full object-cover ${className}`} />
}

function Heading({ eyebrow, children, copy, center = false }: { eyebrow: string; children: ReactNode; copy?: string; center?: boolean }) {
  return <div className={`grid gap-1 ${center ? 'text-center' : ''}`}>
    <p className={label}>{eyebrow}</p>
    <h2 className={title}>{children}</h2>
    {copy && <p className={body}>{copy}</p>}
  </div>
}

function Poster({ mode, onOpen }: { mode: 'sell' | 'buy'; onOpen: () => void }) {
  const hero = mode === 'sell'
  const item = media[mode]
  return <figure className={`relative isolate overflow-hidden rounded-2xl border border-line bg-ink ${hero ? 'aspect-[536/322]' : 'aspect-[536/290]'} min-h-[205px]`}>
    <Photo name={item.image} className="opacity-80" />
    <div className="absolute inset-0 bg-gradient-to-t from-[#1c1b18e6] via-[#1c1b184d] to-transparent" />
    <span className="absolute left-4 top-4 rounded-md bg-[#b91c1c] px-2 py-1 font-ui text-xs leading-4 font-semibold tracking-[.4px] text-white sm:left-6 sm:top-6">VIDEO</span>
    <button type="button" onClick={onOpen} aria-label={`Buka panduan: ${item.title}`} aria-haspopup="dialog" className={`absolute left-1/2 top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-metal text-ink shadow-sm transition-colors hover:bg-cream ${hero ? 'size-16' : 'size-14'}`}>
      <Symbol name="play_arrow" className={hero ? 'size-[30px] text-[30px] tracking-[-.3px]' : 'size-6 text-2xl tracking-[-.2px]'} />
    </button>
    <figcaption className="absolute inset-x-3 bottom-4 text-center text-xs leading-[18px] text-white sm:bottom-6">{item.caption}</figcaption>
  </figure>
}

function NumberedList({ steps }: { steps: string[][] }) {
  return <ol className="grid gap-5 lg:gap-6">
    {steps.map(([name, desc], i) => <li key={name} className="flex items-start gap-4">
      <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink font-display-semi text-xs font-semibold tracking-[.4px] text-white">{i + 1}</span>
      <div className="grid gap-1"><h3 className={miniTitle}>{name}</h3><p className={body}>{desc}</p></div>
    </li>)}
  </ol>
}

function Header({ onPrice, onContact }: { onPrice: () => void; onContact: () => void }) {
  const dropdown = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const close = (event: PointerEvent) => {
      if (dropdown.current && !dropdown.current.contains(event.target as Node)) dropdown.current.open = false
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [])
  const closeMenu = () => { if (dropdown.current) dropdown.current.open = false }
  const navLink = 'inline-flex min-h-11 items-center hover:text-gold'
  return <header id="beranda" className="border-b border-line bg-white">
    <div className={`${wraps} flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 md:flex-nowrap md:py-3`}>
      <a href="#beranda" className="inline-flex min-h-11 items-center"><span className="rounded-md border border-metal px-4 py-[5px] font-display-semi text-sm leading-5 font-semibold tracking-[.7px] text-gold">BERKAH GOLD</span></a>
      <nav aria-label="Navigasi Utama" className="order-last flex w-full flex-wrap items-center justify-between gap-x-3 font-ui text-sm leading-5 font-semibold tracking-[.1px] md:order-0 md:w-auto md:justify-center lg:gap-8">
        <button type="button" onClick={onPrice} className={navLink}>Harga Emas Hari Ini</button>
        <details ref={dropdown} className="relative z-10" onKeyDown={e => { if (e.key === 'Escape' && dropdown.current?.open) { closeMenu(); dropdown.current.querySelector('summary')?.focus() } }} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) closeMenu() }}>
          <summary className={`${navLink} cursor-pointer list-none gap-1 [&::-webkit-details-marker]:hidden`}>Layanan <SvgAsset name="5c592e5ce6a315ec" /></summary>
          <div className={`${card} absolute left-1/2 top-full w-48 -translate-x-1/2 p-2 shadow-md md:left-0 md:translate-x-0`}>
            {([['#layanan', 'Semua layanan'], ['#jual', 'Jual emas'], ['#beli', 'Beli emas'], ['#lokasi', 'Lokasi & COD']]).map(([href, name]) => <a key={href} href={href} onClick={closeMenu} className="flex min-h-11 items-center rounded-md px-3 hover:bg-cream">{name}</a>)}
          </div>
        </details>
        <a href="#lokasi" className={navLink}>Lokasi Toko</a>
        <a href="#penilaian" className={navLink}>Artikel</a>
      </nav>
      <button type="button" className={`${dark} px-4 sm:px-6`} onClick={onContact}>Konsultasi Gratis</button>
    </div>
  </header>
}

function ContactLinks({ message }: { message: string }) {
  return <div className="mt-4 grid gap-2">
    {shops.map(shop => <a key={shop.wa} href={`https://wa.me/${shop.wa}?text=${encodeURIComponent(message)}`} className={`${white} justify-between gap-3 text-left`} target="_blank" rel="noreferrer"><span>{shop.title}</span><span className="text-gold">WhatsApp ↗</span></a>)}
  </div>
}

function Guide({ mode }: { mode: 'sell' | 'buy' }) {
  const [step, setStep] = useState(0)
  const steps = mode === 'sell' ? sellSteps : buySteps
  const [heading, copy] = steps[step]
  return <div className="grid gap-4">
    <p className={body}>Video belum tersedia. Ikuti panduan langkah demi langkah di bawah ini.</p>
    <div className="relative aspect-video overflow-hidden rounded-xl bg-cream"><Photo name={media[mode].image} alt={media[mode].title} /></div>
    <div className="grid gap-1" aria-live="polite"><p className={label}>LANGKAH {step + 1} / {steps.length}</p><h3 className={miniTitle}>{heading}</h3><p className={body}>{copy}</p></div>
    <div className="flex flex-wrap justify-between gap-2">
      <button className={`${white} disabled:cursor-not-allowed disabled:bg-paper disabled:text-muted`} disabled={step === 0} onClick={() => setStep(step - 1)}>Sebelumnya</button>
      <button className={`${dark} disabled:cursor-not-allowed disabled:bg-paper disabled:text-muted`} disabled={step === steps.length - 1} onClick={() => setStep(step + 1)}>Berikutnya</button>
    </div>
  </div>
}

function Dialog({ view, onClose }: { view: ModalView; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const panel = ref.current
    const previous = document.activeElement
    panel?.showModal()
    return () => {
      panel?.close()
      if (previous instanceof HTMLElement) previous.focus()
    }
  }, [])
  const heading = view.type === 'contact' ? view.heading : view.type === 'price' ? 'Harga Emas Hari Ini' : view.type === 'guide' ? media[view.mode].title : view.type === 'shop' ? shops[view.index].title : services[view.index].title
  return <dialog ref={ref} aria-labelledby="dialog-title" onCancel={e => { e.preventDefault(); onClose() }} onClick={e => { if (e.target === e.currentTarget) onClose() }} className="m-auto max-h-[90dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-2xl border border-line bg-white text-ink shadow-xl backdrop:bg-black/55">
    <div className="p-5 sm:p-7">
      <div className="mb-3 flex items-start justify-between gap-4">
        <h2 id="dialog-title" className={sub}>{heading}</h2>
        <button autoFocus type="button" aria-label="Tutup dialog" onClick={onClose} className="grid size-11 shrink-0 place-items-center rounded-full border border-line text-2xl hover:bg-cream">×</button>
      </div>
      {view.type === 'guide' && <Guide mode={view.mode} />}
      {view.type === 'contact' && <><p className={body}>Pilih toko untuk melanjutkan percakapan di WhatsApp.</p><ContactLinks message={view.message} /></>}
      {view.type === 'price' && <><p className={body}>Harga tidak ditampilkan secara langsung di halaman ini. Tanyakan harga beli atau buyback terbaru untuk merek dan gramasi yang Anda inginkan.</p><ContactLinks message="Halo Berkah Gold, saya ingin menanyakan harga beli dan buyback emas hari ini." /></>}
      {view.type === 'service' && <><p className={body}>{serviceDetails[view.index]}</p><ContactLinks message={`Halo Berkah Gold, saya ingin bertanya tentang layanan ${services[view.index].title}.`} /></>}
      {view.type === 'shop' && (() => {
        const shop = shops[view.index]
        return <div className="grid gap-3"><p className={body}>{shop.desc}</p><a className={`${textLink} text-sm`} href={`tel:+${shop.wa}`}>{shop.phone}</a><a className={white} target="_blank" rel="noreferrer" href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${shop.title}, ${shop.desc}`)}`}>Buka di Google Maps ↗</a><a className={dark} target="_blank" rel="noreferrer" href={`https://wa.me/${shop.wa}`}>Hubungi via WhatsApp ↗</a></div>
      })()}
    </div>
  </dialog>
}

export default function App() {
  const [view, setView] = useState<ModalView | null>(null)
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const price = () => setView({ type: 'price' })
  const service = (index: number) => index === 0 ? price() : setView({ type: 'service', index })
  const contact = (heading = 'Konsultasi Gratis', intent = 'berkonsultasi tentang jual beli emas') => setView({ type: 'contact', heading, message: `Halo Berkah Gold, saya ingin ${intent}.` })
  const sellContact = () => contact('Saya Mau Jual Emas', 'menjual emas')
  const buyContact = () => contact('Saya Mau Beli Emas', 'membeli emas')

  return <>
    <Header onPrice={price} onContact={() => contact()} />
    <main>
      <section className={section}>
        <div className={`${wraps} grid items-center gap-8 lg:min-h-[374px] lg:grid-cols-2`}>
          <div className="grid justify-items-start gap-4">
            <p className={small}><a href="#beranda" className="hover:underline">Beranda</a> › Cara Jual Beli Emas</p>
            <p className={label}>PANDUAN TRANSAKSI</p>
            <h1 className="font-display text-[38px] leading-[1.18] font-bold tracking-[-.5px] sm:text-[44px] sm:leading-[52px]">Cara Jual Beli Emas<br className="hidden sm:block" /> di Berkah Gold</h1>
            <p className="text-base leading-6 text-muted">Cara jual beli emas di Berkah Gold cukup empat langkah: konsultasi via WhatsApp, cek emas, sepakati harga, lalu bertransaksi di toko atau lewat COD.</p>
            <div className="flex flex-wrap gap-3 pt-1 sm:gap-4">
              <a href="#jual" className={`${dark} py-4`}>Saya Mau Jual Emas</a>
              <a href="#beli" className={`${white} py-4`}>Saya Mau Beli Emas</a>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 pt-2">{['Cek emas dengan XRF', 'Uang cair maks. 15 menit', 'Toko di Depok & Blok M'].map(item => <li key={item} className={`${small} flex items-center gap-1`}><SvgAsset name="27b0f4690b22627b" />{item}</li>)}</ul>
          </div>
          <Poster mode="sell" onOpen={() => setView({ type: 'guide', mode: 'sell' })} />
        </div>
      </section>

      <section id="layanan" className={`${pale} ${section}`}>
        <div className={`${wraps} grid gap-8`}>
          <Heading eyebrow="LAYANAN KAMI" copy="Pilih layanan sesuai emas Anda." center>Layanan Jual Dan Beli Emas Di Berkah Gold</Heading>
          <div className="grid grid-cols-1 gap-4 min-[420px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-5">
            {services.map((item, i) => <article key={item.title} className={`${card} flex flex-col items-center gap-2 px-4 pb-3 pt-6 text-center xl:min-h-[230px] xl:px-5`}>
              <span className="grid size-12 place-items-center rounded-full bg-cream text-gold"><Symbol name={item.icon} className="size-6 text-2xl tracking-[-.2px]" /></span>
              <h3 className={`${miniTitle} max-w-[150px]`}>{item.title}</h3>
              <p className={`${small} max-w-[152px]`}>{item.desc}</p>
              <button className={`${compactLink} mt-auto text-center`} type="button" onClick={() => service(i)}>{item.link}</button>
            </article>)}
          </div>
        </div>
      </section>

      <section id="jual" className={section}>
        <div className={`${container} grid max-w-[1072px] justify-items-center gap-8`}>
          <Heading eyebrow="JUAL EMAS" copy="Cara menjual emas di toko emas kami sama, baik di toko maupun lewat COD." center>Cara Menjual Emas Di Berkah Gold</Heading>
          <ol className="grid w-full grid-cols-2 gap-6 md:grid-cols-4">
            {sellSteps.map(([name, desc], i) => <li key={name} className="grid content-start justify-items-center gap-2 text-center">
              <span className={`${sub} grid size-14 place-items-center rounded-full border-2 border-metal`}>{i + 1}</span>
              <h3 className={miniTitle}>{name}</h3><p className={small}>{desc}</p>
            </li>)}
          </ol>
          <button type="button" onClick={sellContact} className={`${dark} px-8 py-4`}>Konsultasikan Jual Emas</button>
        </div>
      </section>

      <section id="beli" className={`${pale} ${section}`}>
        <div className={`${wraps} grid gap-8`}>
          <Heading eyebrow="BELI EMAS" copy="Minimal pembelian 0,1 gram, dibayar tunai atau transfer.">Cara Membeli Emas Di Berkah Gold</Heading>
          <div className="grid items-center gap-8 lg:grid-cols-2"><Poster mode="buy" onOpen={() => setView({ type: 'guide', mode: 'buy' })} /><NumberedList steps={buySteps} /></div>
        </div>
      </section>

      <section className={section}>
        <div className={`${wraps} grid items-center gap-8 lg:min-h-[366px] lg:grid-cols-12`}>
          <ul className="order-2 grid gap-4 rounded-2xl border border-line bg-paper p-5 sm:p-8 lg:order-0 lg:col-span-5">
            {docs.map(([symbol, name, desc]) => <li key={name} className={`${card} flex items-center gap-3 p-4`}>
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-cream text-gold"><Symbol name={symbol} className="size-6 text-2xl tracking-[-.2px]" /></span>
              <div className="mr-auto"><h3 className={miniTitle}>{name}</h3><p className={small}>{desc}</p></div><SvgAsset name="41d15e656578c01b" />
            </li>)}
          </ul>
          <div className="grid justify-items-start gap-3 lg:col-span-7">
            <p className={label}>SYARAT</p>
            <h2 className={title}>Syarat Jual Emas Di Berkah<br className="hidden sm:block" /> Gold Dan Verifikasi Identitas</h2>
            <p className={body}>Syarat jual emas di toko emas kami ini memastikan emas berasal dari pemilik yang sah.</p>
            <ul className="grid gap-2">{requirements.map(item => <li className="flex items-center gap-4 text-sm leading-[22px]" key={item}><span aria-hidden="true" className="size-5 shrink-0 rounded-full border border-metal bg-cream" />{item}</li>)}</ul>
            <button className={`${textLink} text-sm tracking-[.1px]`} onClick={() => service(2)}>→ Nota hilang? Lihat Jual Emas Tanpa Surat</button>
          </div>
        </div>
      </section>

      <section id="harga" className={`${pale} ${section}`}>
        <div className={`${wraps} grid items-center gap-8 lg:min-h-[428px] lg:grid-cols-12`}>
          <figure aria-label="Ilustrasi: harga beli lebih tinggi daripada harga buyback" className="relative order-2 flex h-80 items-end justify-around rounded-2xl border border-line bg-white px-3 pb-8 lg:order-0 lg:col-span-5">
            <div className="grid justify-items-center gap-2"><div className="h-56 w-16 rounded-t-md bg-gold sm:w-24" /><span className="font-ui text-xs leading-4 font-semibold tracking-[.4px]">Harga beli</span></div>
            <div className="absolute left-1/2 top-12 flex -translate-x-1/2 items-center gap-1 font-ui text-xs leading-4 font-semibold tracking-[.4px] text-[#b91c1c]"><SvgAsset name="8bfb4298d166c586" />spread</div>
            <div className="grid justify-items-center gap-2"><div className="h-44 w-16 rounded-t-md bg-metal sm:w-24" /><span className="font-ui text-xs leading-4 font-semibold tracking-[.4px]">Harga buyback</span></div>
          </figure>
          <div className="grid justify-items-start gap-4 lg:col-span-7">
            <p className={label}>HARGA</p>
            <h2 className={title}>Harga Beli Dan Harga<br className="hidden sm:block" /> Buyback: Apa Bedanya?</h2>
            <p className={body}>Keduanya diperbarui setiap hari mengikuti harga Antam, kecuali Minggu dan Tahun Baru Masehi.</p>
            <div className="grid w-full gap-4 sm:grid-cols-2">
              {[['Harga beli', 'Yang Anda bayar saat membeli emas.'], ['Harga buyback', 'Yang Anda terima saat menjual emas.']].map(([name, desc]) => <div key={name} className={`${card} grid gap-1 p-4`}><h3 className={miniTitle}>{name}</h3><p className={small}>{desc}</p></div>)}
            </div>
            <div className="grid w-full gap-1 rounded-xl border border-metal bg-cream p-4 text-[#3d2d06]"><h3 className={miniTitle}>Kenapa buyback lebih rendah?</h3><p className="text-xs leading-[18px]">Selisihnya (spread) menutup biaya operasional, pengecekan, dan risiko perubahan harga.</p></div>
            <button className={`${dark} py-4`} onClick={price}>Lihat Harga Emas Hari Ini</button>
          </div>
        </div>
      </section>

      <section id="penilaian" className={section}>
        <div className={`${wraps} grid gap-8`}>
          <Heading eyebrow="PENILAIAN" copy="Tiga hal ini paling menentukan harga final." center>Hal Yang Diperiksa Saat Emas Anda Dinilai</Heading>
          <div className="grid gap-6 md:grid-cols-3">
            {assessments.map(item => <article key={item.title} className={`${card} overflow-hidden`}>
              <div className="relative h-44 overflow-hidden bg-cream"><Photo name={item.image} alt={item.title} /></div>
              <div className="grid gap-1 px-6 pb-4 pt-5"><h3 className={miniTitle}>{item.title}</h3><p className={small}>{item.desc}</p>
                {item.service !== undefined && <button className={`${compactLink} justify-self-start`} onClick={() => service(item.service!)}>{item.link}</button>}
              </div>
            </article>)}
          </div>
        </div>
      </section>

      <section id="lokasi" className={`${pale} ${section}`}>
        <div className={`${wraps} grid gap-8`}>
          <Heading eyebrow="LOKASI TRANSAKSI" copy="Harga dan prosedurnya sama, termasuk layanan jual beli emas COD." center>Transaksi Di ITC Depok, Blok M Square, Atau COD</Heading>
          <div className="grid gap-6 md:grid-cols-3">
            {[...shops, { title: services[4].title, desc: '14 wilayah Jabodetabek.' }].map((item, i) => <article key={item.title} className={`${card} grid justify-items-start gap-1 px-6 pb-3 pt-6`}>
              <span className="mb-2 grid size-9 place-items-center rounded-full bg-cream"><SvgAsset name={i < 2 ? '34e3e3e97fb67050' : '4a33329db40dc163'} /></span>
              <h3 className={miniTitle}>{item.title}</h3><p className={small}>{item.desc}</p>
              <button className={compactLink} onClick={() => i < 2 ? setView({ type: 'shop', index: i }) : service(4)}>{i < 2 ? 'Detail toko →' : 'Wilayah COD →'}</button>
            </article>)}
          </div>
        </div>
      </section>

      <section className={section}>
        <div className={`${container} flex max-w-[944px] flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-8`}>
          <div className={`${title} grid size-24 shrink-0 place-items-center rounded-full bg-gold tracking-[1.5px] text-white sm:size-36`}>BISA</div>
          <div className="grid justify-items-start gap-2"><h2 className={sub}>Apakah Bisa Jual Emas Di Toko Lain?</h2>
            <p className={body}>Bisa. Emas dari toko lain dinilai dari jenis, kadar, berat, dan kondisinya, bukan dari tempat membelinya. Cara jual emas beda toko sama dengan transaksi biasa; sertifikat atau kemasan asli mempercepat penilaian.</p>
            <button className={`${textLink} text-sm tracking-[.1px]`} onClick={() => service(3)}>→ Lihat merek yang kami terima</button>
          </div>
        </div>
      </section>

      <section id="faq" className={`${pale} ${section}`}>
        <div className={`${wraps} grid gap-8 md:grid-cols-3`}>
          <div className="grid content-start justify-items-start gap-4">
            <h2 className={sub}>Pertanyaan Seputar<br />Jual Beli Emas</h2>
            <button className={dark} onClick={() => contact('Tanya Admin', 'bertanya tentang jual beli emas')}>Tanya Admin</button>
          </div>
          <div className="grid min-h-[290px] content-start gap-2 md:col-span-2">
            {faq.map(([question, answer], i) => {
              const open = openFaq === i
              return <div className={card} key={question}>
                <h3><button type="button" id={`faq-button-${i}`} aria-expanded={open} aria-controls={`faq-panel-${i}`} onClick={() => setOpenFaq(open ? null : i)} className={`${miniTitle} flex min-h-14 w-full items-center justify-between gap-4 rounded-xl px-5 py-4 text-left hover:bg-cream focus-visible:outline-offset-[-3px] sm:px-6`}>{question}<SvgAsset name={open ? '3285f3641dba37d8' : '2b02bdf0e4ed55da'} /></button></h3>
                <p id={`faq-panel-${i}`} hidden={!open} className={`${i === 0 ? small : body} px-5 pb-4 sm:px-6`}>{answer}</p>
              </div>
            })}
          </div>
        </div>
      </section>

      <section className={`${section} bg-ink text-white`}>
        <div className={`${container} grid max-w-[1072px] items-center gap-8 md:grid-cols-3`}>
          <div className="relative h-44 overflow-hidden rounded-xl border border-white/20 bg-cream"><Photo key="consultation-jpeg" source={consultationPhoto.replace('data:image/png;', 'data:image/jpeg;')} alt="Konsultasi transaksi di Berkah Gold" /></div>
          <div className="grid justify-items-start gap-4 md:col-span-2">
            <h2 className={title}>Siap Jual Atau Beli Emas Hari Ini?</h2>
            <p className="text-sm leading-[22px] text-paper">Admin kami membalas selama jam buka toko.</p>
            <div className="flex flex-wrap gap-4"><button className={white} onClick={sellContact}>Saya Mau Jual Emas</button><button className={white} onClick={buyContact}>Saya Mau Beli Emas</button></div>
          </div>
        </div>
      </section>
    </main>

    <footer className="border-t border-white/15 bg-ink py-8 text-white">
      <div className={`${wraps} grid gap-8 sm:grid-cols-2 lg:grid-cols-4`}>
        <div><h2 className={miniTitle}>Tentang Berkah Gold</h2><p className="mt-2 max-w-[180px] text-xs leading-[18px] text-paper">Jual beli emas di toko dan COD Jabodetabek.</p></div>
        <div><h2 className={miniTitle}>Layanan</h2><ul className="mt-2 grid gap-1 text-xs leading-[18px] text-paper">
          <li><a className="hover:underline" href="#beranda">Cara Jual Beli Emas</a></li>
          {[['Buyback Emas Antam', 1], ['Jual Emas Tanpa Surat', 2], ['Buyback Emas Berbagai Merek', 3]].map(([name, i]) => <li key={i}><button className="text-left hover:underline" onClick={() => service(Number(i))}>{name}</button></li>)}
        </ul></div>
        <div><h2 className={miniTitle}>Tautan Cepat</h2><ul className="mt-2 grid gap-1 text-xs leading-[18px] text-paper"><li><button onClick={price} className="hover:underline">Harga Emas Hari Ini</button></li><li><a href="#lokasi" className="hover:underline">Lokasi Toko</a></li><li><a href="#penilaian" className="hover:underline">Artikel</a></li></ul></div>
        <div><h2 className={miniTitle}>Alamat Toko</h2><ul className="mt-2 grid gap-1 text-xs leading-[18px] text-paper">{shops.map(shop => <li key={shop.wa}><a className="hover:underline" href={`tel:+${shop.wa}`}>{shop.title} · {shop.phone}</a></li>)}</ul></div>
      </div>
    </footer>
    {view && <Dialog view={view} onClose={() => setView(null)} />}
  </>
}
