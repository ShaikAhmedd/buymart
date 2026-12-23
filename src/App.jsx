import React, { useEffect, useMemo, useRef, useState } from "react";
import heroElectronicsImage from "./assets/hero-electronics.png";
import HeroDots from "./HeroDots";
import FooterParticles from "./FooterParticles";
import PaperConfetti from "./PaperConfetti";

const baseUrl = import.meta.env.BASE_URL;
const assetUrl = (path) => `${baseUrl}${path.replace(/^\/+/, "")}`;
const productUrl = (id) => `${baseUrl}product/${id}`;

const products = [
  { id: 1, name: "Galaxy S25 Ultra", brand: "Samsung", category: "Phones", kind: "phone", price: 129999, oldPrice: 139999, rating: "4.9", reviews: 284, color: "#b9a98b", tone: "sand", tag: "BESTSELLER", specs: "12 GB · 256 GB", deal: "Save ₹10,000", images: [
    { src: "/images/galaxy-s25-ultra/galaxy-s25-ultra-01-overview.jpg", alt: "Galaxy S25 Ultra front and rear with S Pen", label: "Overview" },
    { src: "/images/galaxy-s25-ultra/galaxy-s25-ultra-02-rear.jpg", alt: "Galaxy S25 Ultra silver rear panel", label: "Rear" },
    { src: "/images/galaxy-s25-ultra/galaxy-s25-ultra-03-display.jpg", alt: "Galaxy S25 Ultra display", label: "Display" },
    { src: "/images/galaxy-s25-ultra/galaxy-s25-ultra-04-camera-detail.jpg", alt: "Galaxy S25 Ultra rear camera detail", label: "Camera" },
    { src: "/images/galaxy-s25-ultra/galaxy-s25-ultra-05-s-pen-detail.jpg", alt: "Galaxy S25 Ultra S Pen detail", label: "S Pen" },
  ] },
  { id: 2, name: "iPhone 15 Pro", brand: "Apple", category: "Phones", kind: "phone", price: 119900, oldPrice: 134900, rating: "4.8", reviews: 196, color: "#8e918c", tone: "silver", tag: "PRICE DROP", specs: "8 GB · 256 GB", deal: "Save ₹15,000", gallerySurface: "dark", images: [{ src: "/images/phones/iphone-15-pro.jpg", alt: "iPhone 15 Pro front and rear", label: "Product" }] },
  { id: 3, name: "Pixel 8 Pro", brand: "Google", category: "Phones", kind: "phone", price: 89999, oldPrice: 106999, rating: "4.7", reviews: 142, color: "#b6c1ae", tone: "sage", tag: "TOP CAMERA", specs: "12 GB · 128 GB", deal: "Save ₹17,000", images: [{ src: "/images/phones/pixel-8-pro.jpg", alt: "Pixel 8 Pro front and rear", label: "Product" }] },
  { id: 4, name: "OnePlus 12", brand: "OnePlus", category: "Phones", kind: "phone", price: 64999, oldPrice: 69999, rating: "4.8", reviews: 218, color: "#5c695c", tone: "forest", tag: "FAST CHARGE", specs: "12 GB · 256 GB", deal: "Save ₹5,000", images: [{ src: "/images/phones/oneplus-12.png", alt: "OnePlus 12 front and rear", label: "Product" }] },
  { id: 5, name: "Nothing Phone (2)", brand: "Nothing", category: "Phones", kind: "phone", price: 44999, oldPrice: 49999, rating: "4.6", reviews: 105, color: "#c7c7c2", tone: "pearl", tag: "TRENDING", specs: "12 GB · 256 GB", deal: "Save ₹5,000", images: [{ src: "/images/phones/nothing-phone-2.jpeg", alt: "Nothing Phone (2) front and rear", label: "Product" }] },
  { id: 6, name: "Xiaomi 14", brand: "Xiaomi", category: "Phones", kind: "phone", price: 69999, oldPrice: 79999, rating: "4.7", reviews: 88, color: "#8f987e", tag: "JUST IN", specs: "12 GB · 512 GB", deal: "Save ₹10,000", images: [{ src: "/images/phones/xiaomi-14.png", alt: "Xiaomi 14 front and rear", label: "Product" }] },
  { id: 7, name: "Galaxy A55 5G", brand: "Samsung", category: "Phones", kind: "phone", price: 39999, oldPrice: 42999, rating: "4.5", reviews: 311, color: "#71828b", tone: "blue", tag: "GREAT VALUE", specs: "8 GB · 256 GB", deal: "Save ₹3,000", images: [{ src: "/images/phones/galaxy-a55-5g.jpg", alt: "Galaxy A55 5G front and rear", label: "Product" }] },
  { id: 8, name: "iPhone 14", brand: "Apple", category: "Phones", kind: "phone", price: 59900, oldPrice: 69900, rating: "4.7", reviews: 402, color: "#bd8f88", tone: "rose", tag: "FAN FAVORITE", specs: "6 GB · 128 GB", deal: "Save ₹10,000", images: [{ src: "/images/phones/iphone-14.jpeg", alt: "iPhone 14 front and rear", label: "Product" }] },
  { id: 9, name: "MacBook Air 13-inch M3", brand: "Apple", category: "Laptops", kind: "laptop", price: 114900, oldPrice: 124900, rating: "4.9", reviews: 176, color: "#abb0ae", tag: "LIGHT & POWERFUL", specs: "M3 · 8 GB · 256 GB SSD", deal: "Save ₹10,000", images: [{ src: "/images/macbook-air-m3.jpg", alt: "MacBook Air 13-inch M3 with teal display artwork", label: "Product" }] },
  { id: 10, name: "ROG Zephyrus G14", brand: "ASUS", category: "Laptops", kind: "laptop", price: 164990, oldPrice: 179990, rating: "4.8", reviews: 93, color: "#66716b", tag: "GAMING PICK", specs: "Ryzen 9 · RTX 4060", deal: "Save ₹15,000", gallerySurface: "light", images: [{ src: "/images/products/rog-zephyrus-g14.png", alt: "ASUS ROG Zephyrus G14 laptop", label: "Product" }] },
  { id: 11, name: "AirPods Pro (2nd Gen)", brand: "Apple", category: "Audio", kind: "earbuds", price: 24900, oldPrice: 26900, rating: "4.8", reviews: 301, color: "#f0eee7", tag: "NOISE CANCELLING", specs: "Active noise cancellation", deal: "Save ₹2,000", images: [{ src: "/images/products/airpods-pro-2.jpeg", alt: "Apple AirPods Pro (2nd Gen) earbuds", label: "Product" }] },
  { id: 12, name: "WH-1000XM5 Headphones", brand: "Sony", category: "Audio", kind: "headphones", price: 29990, oldPrice: 34990, rating: "4.8", reviews: 227, color: "#333633", tag: "TOP RATED AUDIO", specs: "Wireless · 30-hour battery", deal: "Save ₹5,000", gallerySurface: "light", images: [{ src: "/images/products/sony-wh-1000xm5-headphones.jpg", alt: "Sony WH-1000XM5 headphones", label: "Product" }] },
  { id: 13, name: "OnePlus Buds Pro 2", brand: "OnePlus", category: "Audio", kind: "earbuds", price: 11999, oldPrice: 13999, rating: "4.6", reviews: 118, color: "#788878", tag: "IMMERSIVE SOUND", specs: "Spatial audio · ANC", deal: "Save ₹2,000", images: [{ src: "/images/products/oneplus-buds-pro-2.jpg", alt: "OnePlus Buds Pro 2 earbuds and charging case", label: "Product" }] },
  { id: 14, name: "iPad Air 11-inch", brand: "Apple", category: "Tablets", kind: "tablet", price: 59900, oldPrice: 64900, rating: "4.8", reviews: 149, color: "#819087", tag: "CREATIVE FAVORITE", specs: "M2 · 128 GB · Wi-Fi", deal: "Save ₹5,000", images: [{ src: "/images/products/ipad-air-11-inch.jpg", alt: "Apple iPad Air 11-inch front and back", label: "Product" }] },
  { id: 15, name: "Galaxy Tab S9 FE", brand: "Samsung", category: "Tablets", kind: "tablet", price: 36999, oldPrice: 42999, rating: "4.6", reviews: 132, color: "#8a9897", tag: "S PEN INCLUDED", specs: "10.9-inch · 128 GB", deal: "Save ₹6,000", images: [{ src: "/images/products/galaxy-tab-s9-fe.jpeg", alt: "Samsung Galaxy Tab S9 FE with S Pen", label: "Product" }] },
  { id: 16, name: "Apple Watch Series 9", brand: "Apple", category: "Wearables", kind: "watch", price: 41900, oldPrice: 44900, rating: "4.7", reviews: 163, color: "#9a7771", tag: "YOUR DAILY PLUS-ONE", specs: "45 mm · GPS · Always-On", deal: "Save ₹3,000", gallerySurface: "light", images: [{ src: "/images/products/apple-watch-series-9.jpg", alt: "Apple Watch Series 9", label: "Product" }] },
  { id: 17, name: "Galaxy Watch6 Classic", brand: "Samsung", category: "Wearables", kind: "watch", price: 36999, oldPrice: 41999, rating: "4.6", reviews: 97, color: "#646965", tag: "SMART & TIMELESS", specs: "47 mm · Bluetooth", deal: "Save ₹5,000", images: [{ src: "/images/products/galaxy-watch6-classic.png", alt: "Samsung Galaxy Watch6 Classic", label: "Product" }] },
  { id: 18, name: "PlayStation 5 Slim", brand: "Sony", category: "Gaming", kind: "console", price: 49990, oldPrice: 54990, rating: "4.9", reviews: 356, color: "#f4f3ef", tag: "GAMING FAVORITE", specs: "1 TB · Disc edition", deal: "Save ₹5,000", images: [{ src: "/images/products/playstation-5-slim.jpeg", alt: "PlayStation 5 Slim console and controller", label: "Product" }] },
  { id: 19, name: "Alpha ZV-E10 Mirrorless", brand: "Sony", category: "Cameras", kind: "camera", price: 64990, oldPrice: 69990, rating: "4.7", reviews: 84, color: "#333633", tag: "CREATOR PICK", specs: "24.2 MP · 4K video", deal: "Save ₹5,000", images: [{ src: "/images/products/sony-alpha-zv-e10.jpg", alt: "Sony Alpha ZV-E10 mirrorless camera", label: "Product" }] },
  { id: 20, name: "JBL Flip 6 Speaker", brand: "JBL", category: "Speakers", kind: "speaker", price: 9999, oldPrice: 11999, rating: "4.6", reviews: 207, color: "#758b71", tag: "TAKE THE SOUND", specs: "Portable · Waterproof", deal: "Save ₹2,000", gallerySurface: "light", images: [{ src: "/images/products/jbl-flip-6.jpeg", alt: "JBL Flip 6 portable speaker", label: "Product" }] },
  { id: 21, name: "55-inch QLED 4K Smart TV", brand: "Samsung", category: "TVs & Monitors", kind: "display", price: 69990, oldPrice: 84990, rating: "4.8", reviews: 114, color: "#252928", tag: "MOVIE NIGHT READY", specs: "4K UHD · Smart TV", deal: "Save ₹15,000", images: [{ src: "/images/products/samsung-55-inch-qled-tv.jpeg", alt: "Samsung 55-inch QLED 4K Smart TV", label: "Product" }] },
  { id: 22, name: "UltraGear 27-inch Gaming Monitor", brand: "LG", category: "TVs & Monitors", kind: "display", price: 24990, oldPrice: 29990, rating: "4.7", reviews: 76, color: "#373b3a", tag: "SMOOTH GAMEPLAY", specs: "QHD · 165 Hz · 1 ms", deal: "Save ₹5,000", images: [{ src: "/images/products/ultragear-27-inch-monitor.jpg", alt: "LG UltraGear 27-inch gaming monitor", label: "Product" }] },
].map((product) => {
  if (!product.images || product.images.length !== 1) return product;

  const imageBase = `/images/product-details/product-${String(product.id).padStart(2, "0")}`;
  return {
    ...product,
    images: [
      ...product.images,
      { src: `${imageBase}-detail-01.jpg`, alt: `${product.name} zoomed detail crop 1`, label: "Detail crop 1" },
      { src: `${imageBase}-detail-02.jpg`, alt: `${product.name} zoomed detail crop 2`, label: "Detail crop 2" },
    ],
  };
});

const categories = ["All electronics", "Phones", "Laptops", "Audio", "Tablets", "Wearables", "Gaming", "TVs & Monitors", "Cameras", "Speakers"];
const categorySymbols = {
  Phones: "▯",
  Laptops: "▱",
  Audio: "♫",
  Tablets: "▭",
  Wearables: "◷",
  Gaming: "✳",
  "TVs & Monitors": "▰",
  Cameras: "◉",
  Speakers: "◍",
};
const formatPrice = (value) => `₹${value.toLocaleString("en-IN")}`;

function ProductIllustration({ product, large = false }) {
  if (product.images?.length) {
    return <img className="product-photo-cart" src={assetUrl(product.images[0].src)} alt={product.images[0].alt} />;
  }

  if (product.kind !== "phone") {
    return (
      <div className={`product-stage product-stage-${product.kind}${large ? " product-stage-large" : ""}`} style={{ "--device-color": product.color }}>
        <div className="device-shadow" />
        {product.kind === "laptop" && <div className="laptop"><div className="laptop-screen"><i /><span>buymart</span></div><div className="laptop-base"><i /></div></div>}
        {product.kind === "earbuds" && <div className="earbud-case"><div className="earbud-status" /><div className="earbud earbud-left" /><div className="earbud earbud-right" /></div>}
        {product.kind === "headphones" && <div className="headphones"><div className="headband" /><div className="head-cup head-cup-left" /><div className="head-cup head-cup-right" /></div>}
        {product.kind === "tablet" && <div className="tablet"><div className="tablet-screen"><i /><span>CREATE&nbsp; / &nbsp;EXPLORE</span></div></div>}
        {product.kind === "watch" && <div className="watch"><div className="watch-strap watch-strap-top" /><div className="watch-face"><div className="watch-time">10:09</div><i /></div><div className="watch-strap watch-strap-bottom" /></div>}
        {product.kind === "console" && <div className="console"><div className="console-wing console-wing-left" /><div className="console-core"><i /><i /></div><div className="console-wing console-wing-right" /><div className="controller"><i /><b /></div></div>}
        {product.kind === "camera" && <div className="camera"><div className="camera-top" /><div className="camera-body"><i /><span><b /></span><small>4K</small></div></div>}
        {product.kind === "speaker" && <div className="speaker"><div className="speaker-grille"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><div className="speaker-cap" /></div>}
        {product.kind === "display" && <div className="display"><div className="display-screen"><i /><span>4K</span></div><div className="display-neck" /><div className="display-foot" /></div>}
      </div>
    );
  }

  return (
    <div className={`phone-stage${large ? " phone-stage-large" : ""}`} style={{ "--phone-color": product.color }}>
      <div className="phone-shadow" />
      <div className={`phone-device phone-${product.tone}`}>
        <div className="phone-frame">
          <div className="phone-screen">
            <div className="screen-shine" />
            <div className="screen-time">9:41</div>
            <div className="screen-camera"><i /><i /><i /></div>
            <div className="screen-orb screen-orb-one" />
            <div className="screen-orb screen-orb-two" />
            <div className="screen-bottom"><span /><span /><span /><span /></div>
          </div>
        </div>
        <div className="phone-side-button" />
        <div className="phone-camera-island">
          <i /><i /><i /><b />
        </div>
      </div>
      <div className="phone-reflection" />
    </div>
  );
}

const CARD_BRIGHT_COLORS = ["#ff5a5f", "#ff9f1c", "#2ec4b6", "#3a86ff", "#8338ec", "#ff006e", "#06d6a0", "#ffbe0b"];

function ProductCard({ product, favorite, onFavorite, onAdd, index = 0 }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [previewImage, setPreviewImage] = useState(0);
  const [isPreviewing, setIsPreviewing] = useState(false);
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);
  const images = product.images ?? [];
  const activeImageIndex = isPreviewing ? previewImage : selectedImage;
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);

  // Touch screens have no hover, so play the card animation when it scrolls into view instead.
  useEffect(() => {
    const card = cardRef.current;
    if (!card || !("IntersectionObserver" in window)) return undefined;
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return undefined;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.6 });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || images.length < 2) return;
    if (inView) {
      setPreviewImage(selectedImage);
      setIsPreviewing(true);
    } else {
      setIsPreviewing(false);
    }
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!isPreviewing || images.length < 2) return undefined;
    const timer = window.setInterval(() => {
      setPreviewImage((index) => (index + 1) % images.length);
    }, 850);
    return () => window.clearInterval(timer);
  }, [images.length, isPreviewing]);

  function startPreview() {
    const supportsHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!supportsHover || prefersReducedMotion || images.length < 2) return;
    setPreviewImage(selectedImage);
    setIsPreviewing(true);
  }

  return (
    <article ref={cardRef} className={`product-card${inView ? " is-in-view" : ""}`} id={`product-${product.id}`} style={{ "--product-accent": product.color, "--card-bright": CARD_BRIGHT_COLORS[(product.id - 1) % CARD_BRIGHT_COLORS.length], "--card-delay": `${(index % 12) * 60}ms` }}>
      <div
        className="product-visual"
        onMouseEnter={startPreview}
        onMouseLeave={() => setIsPreviewing(false)}
      >
        <a className="product-visual-link" href={productUrl(product.id)} aria-label={`View ${product.name} details`}>
          <span className="product-tag">{product.tag}</span>
          {images.length ? (
            <img
              key={images[activeImageIndex].src}
              className={`product-photo${isPreviewing ? " is-previewing" : ""}`}
              src={assetUrl(images[activeImageIndex].src)}
              alt={images[activeImageIndex].alt}
            />
          ) : <ProductIllustration product={product} />}
        </a>
        <button className={`favorite-button${favorite ? " is-favorite" : ""}`} onClick={() => onFavorite(product.id)} aria-label={`${favorite ? "Remove" : "Add"} ${product.name} ${favorite ? "from" : "to"} favorites`}>
          {favorite ? "♥" : "♡"}
        </button>
        {product.images?.length > 1 && (
          <div className="product-gallery-selector" role="group" aria-label={`${product.name} images`}>
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                className={`product-gallery-dot${activeImageIndex === index ? " is-active" : ""}`}
                onClick={() => {
                  setSelectedImage(index);
                  setIsPreviewing(false);
                }}
                aria-label={`View ${image.label} image`}
                aria-pressed={selectedImage === index}
              />
            ))}
          </div>
        )}
      </div>
      <div className="product-copy">
        <div className="product-meta"><span>{product.category} · {product.brand}</span><span className="rating"><span className="rating-star">★</span> {product.rating} <small>({product.reviews})</small></span></div>
        <h3><a href={productUrl(product.id)}>{product.name}</a></h3>
        <p className="storage">{product.specs}</p>
        <a className="product-details-link" href={productUrl(product.id)}>View product details</a>
        <div className="price-row">
          <div><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.oldPrice)}</del></div>
          <span className="discount">{discount}% off</span>
        </div>
        <div className="card-bottom"><span>{product.deal}</span><button className="add-button" onClick={() => onAdd(product)} aria-label={`Add ${product.name} to cart`}>Add to cart <span>＋</span></button></div>
      </div>
    </article>
  );
}

function ProductDetailsPage({ product, onAdd }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const discount = Math.round((1 - product.price / product.oldPrice) * 100);

  return (
    <main className="product-detail-page">
      <nav className="product-breadcrumbs" aria-label="Breadcrumb">
        <a href={baseUrl}>All electronics</a><span aria-hidden="true">/</span><span>{product.category}</span><span aria-hidden="true">/</span><span aria-current="page">{product.name}</span>
      </nav>
      <div className="product-detail-layout">
        <section className="product-detail-gallery" aria-label={`${product.name} photos`}>
          <div className={`product-detail-image-stage${product.gallerySurface ? ` gallery-surface-${product.gallerySurface}` : ""}`}>
            {product.images?.length ? (
              <img className="product-detail-image" src={assetUrl(product.images[selectedImage].src)} alt={product.images[selectedImage].alt} />
            ) : (
              <div className="product-detail-illustration"><ProductIllustration product={product} large /></div>
            )}
          </div>
          {product.images?.length > 1 && (
            <div className="product-detail-thumbnails" role="group" aria-label={`${product.name} image options`}>
              {product.images.map((image, index) => (
                <button
                  key={image.src}
                  type="button"
                  className={`product-detail-thumbnail${selectedImage === index ? " is-active" : ""}`}
                  onClick={() => setSelectedImage(index)}
                  aria-label={`View ${image.label} image`}
                  aria-pressed={selectedImage === index}
                >
                  <img src={assetUrl(image.src)} alt="" />
                </button>
              ))}
            </div>
          )}
        </section>
        <section className="product-detail-copy">
          <span className="product-detail-id">PRODUCT ID · {product.id}</span>
          <p className="product-detail-category">{product.category} · {product.brand}</p>
          <h1>{product.name}</h1>
          <p className="product-detail-rating"><span aria-label={`${product.rating} out of 5 stars`}>★ {product.rating}</span> <small>({product.reviews} reviews)</small></p>
          <p className="product-detail-summary">{product.name} by {product.brand}, listed with {product.specs}. Review the specifications, price, and offer details below.</p>
          <div className="product-detail-price"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.oldPrice)}</del><span>{discount}% off</span></div>
          <p className="product-detail-deal">{product.deal}</p>
          <button className="product-detail-add" type="button" onClick={() => onAdd(product)}>Add to cart</button>
          <h2>Product details</h2>
          <dl className="product-detail-specs">
            <div><dt>Product ID</dt><dd>{product.id}</dd></div>
            <div><dt>Brand</dt><dd>{product.brand}</dd></div>
            <div><dt>Category</dt><dd>{product.category}</dd></div>
            <div><dt>Specifications</dt><dd>{product.specs}</dd></div>
            <div><dt>Customer rating</dt><dd>★ {product.rating} · {product.reviews} reviews</dd></div>
            <div><dt>Current offer</dt><dd>{product.deal}</dd></div>
          </dl>
        </section>
      </div>
    </main>
  );
}

function SlideToPay({ amount, onConfirm }) {
  const trackRef = useRef(null);
  const dragRef = useRef(null);
  const resetTimerRef = useRef(0);
  const positionRef = useRef(0);
  const [position, setPosition] = useState(0);
  const [status, setStatus] = useState("idle");

  useEffect(() => () => window.clearTimeout(resetTimerRef.current), []);

  function maxPosition() {
    return Math.max(0, (trackRef.current?.clientWidth ?? 56) - 56);
  }

  function setSliderPosition(nextPosition) {
    const next = Math.min(maxPosition(), Math.max(0, nextPosition));
    positionRef.current = next;
    setPosition(next);
  }

  function completePaymentAttempt() {
    if (status !== "idle") return;
    setSliderPosition(maxPosition());
    setStatus("unavailable");
    onConfirm();
    resetTimerRef.current = window.setTimeout(() => {
      setSliderPosition(0);
      setStatus("idle");
    }, 2200);
  }

  function onPointerDown(event) {
    if (
      status !== "idle"
      || event.button !== 0
      || !(event.target instanceof Element)
      || !event.target.closest(".slide-pay-handle")
    ) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startPosition: positionRef.current,
    };
  }

  function onPointerMove(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    setSliderPosition(drag.startPosition + event.clientX - drag.startX);
  }

  function onPointerUp(event) {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;
    dragRef.current = null;
    if (positionRef.current >= maxPosition() * 0.9) {
      completePaymentAttempt();
    } else {
      setSliderPosition(0);
    }
  }

  function onKeyDown(event) {
    if (status !== "idle") return;
    const max = maxPosition();
    if (event.key === "End") {
      event.preventDefault();
      completePaymentAttempt();
    } else if (event.key === "Home") {
      event.preventDefault();
      setSliderPosition(0);
    } else if (event.key === "ArrowRight" || event.key === "ArrowUp") {
      event.preventDefault();
      const next = Math.min(max, positionRef.current + max / 10);
      if (next >= max) completePaymentAttempt();
      else setSliderPosition(next);
    } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
      event.preventDefault();
      setSliderPosition(positionRef.current - max / 10);
    }
  }

  const progress = maxPosition() ? Math.round((position / maxPosition()) * 100) : 0;
  const sliderLabel = status === "unavailable" ? "Payment unavailable" : "Slide to pay";

  return (
    <div className="slide-pay-wrap">
      <div
        ref={trackRef}
        className={`slide-pay${status === "unavailable" ? " is-unavailable" : ""}`}
        role="slider"
        tabIndex={0}
        aria-label={`Slide to pay ${formatPrice(amount)}`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={status === "unavailable" ? 100 : progress}
        aria-valuetext={sliderLabel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          dragRef.current = null;
          setSliderPosition(0);
        }}
        onKeyDown={onKeyDown}
      >
        <span className="slide-pay-label" aria-hidden="true">{sliderLabel}</span>
        <span
          className="slide-pay-handle"
          style={{ transform: `translateX(${status === "unavailable" ? maxPosition() : position}px)` }}
          aria-hidden="true"
        >
          <span aria-hidden="true">›</span>
        </span>
      </div>
      <div className="slide-pay-caption">
        <span>Order total</span>
        <strong>{formatPrice(amount)}</strong>
      </div>
      <span className="slide-pay-announcement" aria-live="polite">
        {status === "unavailable" ? "Online payment is not connected. No charge was made." : ""}
      </span>
    </div>
  );
}

function SignInModal({ onClose, onSignIn }) {
  const [mode, setMode] = useState("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    if (mode === "signup" && !name.trim()) { setError("Please enter your name."); return; }
    if (!email.includes("@")) { setError("Please enter a valid email."); return; }
    if (password.length < 6) { setError("Password must be at least 6 characters."); return; }
    onSignIn({ name: mode === "signup" ? name.trim() : email.split("@")[0], email });
  }

  return (
    <div className="modal-overlay" onMouseDown={(e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={mode === "signin" ? "Sign in" : "Create account"}>
        <h2>{mode === "signin" ? "Sign in" : "Create account"}</h2>
        <p>{mode === "signin" ? "Welcome back to BuyMart." : "Join BuyMart to save favorites and more."}</p>
        <form onSubmit={handleSubmit}>
          {mode === "signup" && (
            <div className="modal-field">
              <label htmlFor="modal-name">NAME</label>
              <input id="modal-name" type="text" value={name} onChange={(e) => { setName(e.target.value); setError(""); }} autoComplete="name" />
            </div>
          )}
          <div className="modal-field">
            <label htmlFor="modal-email">EMAIL</label>
            <input id="modal-email" type="email" value={email} onChange={(e) => { setEmail(e.target.value); setError(""); }} autoComplete="email" />
          </div>
          <div className="modal-field">
            <label htmlFor="modal-password">PASSWORD</label>
            <input id="modal-password" type="password" value={password} onChange={(e) => { setPassword(e.target.value); setError(""); }} autoComplete={mode === "signup" ? "new-password" : "current-password"} />
          </div>
          {error && <p className="modal-error">{error}</p>}
          <button className="modal-submit" type="submit">{mode === "signin" ? "Sign in" : "Create account"}</button>
        </form>
        <div className="modal-footer">
          <span>{mode === "signin" ? "New to BuyMart?" : "Already have an account?"}</span>
          <button type="button" onClick={() => { setMode(mode === "signin" ? "signup" : "signin"); setError(""); }}>
            {mode === "signin" ? "Create account" : "Sign in"}
          </button>
        </div>
      </div>
    </div>
  );
}

function CheckoutPage({ cart, cartTotal, onClose, onConfirm, isPage = false }) {
  const [step, setStep] = useState("details"); // details | confirm | success
  const [form, setForm] = useState({ name: "", email: "", phone: "", address: "", city: "", pincode: "", state: "" });
  const [errors, setErrors] = useState({});
  const [confettiKey, setConfettiKey] = useState(0);
  const onConfirmRef = useRef(onConfirm);
  onConfirmRef.current = onConfirm;
  const delivery = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" });
  const discount = Math.round(cartTotal * 0.05);
  const finalTotal = cartTotal - discount;

  function handlePlaceOrder() {
    setConfettiKey((k) => k + 1);
    setStep("success");
  }

  useEffect(() => {
    if (step !== "success") return;
    const timer = window.setTimeout(() => { onConfirmRef.current(); }, 2400);
    return () => window.clearTimeout(timer);
  }, [step]);

  function validate() {
    const e = {};
    if (!form.name.trim()) e.name = "Required";
    if (!form.email.includes("@")) e.email = "Valid email required";
    if (!/^[0-9]{10}$/.test(form.phone)) e.phone = "10-digit number required";
    if (!form.address.trim()) e.address = "Required";
    if (!form.city.trim()) e.city = "Required";
    if (!/^[0-9]{6}$/.test(form.pincode)) e.pincode = "6-digit pincode required";
    if (!form.state.trim()) e.state = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function Field({ id, label, type = "text", placeholder }) {
    return (
      <div className="co-field">
        <label htmlFor={id}>{label}</label>
        <input id={id} type={type} placeholder={placeholder} value={form[id]} onChange={(e) => { setForm((f) => ({ ...f, [id]: e.target.value })); setErrors((er) => ({ ...er, [id]: undefined })); }} />
        {errors[id] && <span className="co-error">{errors[id]}</span>}
      </div>
    );
  }

  return (
    <div className={isPage ? "co-page-wrap" : "co-overlay"} onMouseDown={isPage ? undefined : (e) => { if (e.target === e.currentTarget) onClose(); }}>
      <div className={isPage ? "co-page co-page-full" : "co-page"} role={isPage ? undefined : "dialog"} aria-modal={isPage ? undefined : "true"} aria-label="Checkout">
        <div className="co-header">
          <button className="co-back" onClick={step === "confirm" ? () => setStep("details") : onClose} aria-label="Back">←</button>
          <h2>{step === "details" ? "Checkout" : "Confirm order"}</h2>
          <button className="co-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="co-body">
          {step === "details" ? (
            <div className="co-layout">
              <div className="co-form-section">
                <p className="co-section-title">Delivery details</p>
                <div className="co-row">
                  <Field id="name" label="Full name" placeholder="Ahmed Khan" />
                  <Field id="email" label="Email" type="email" placeholder="ahmed@email.com" />
                </div>
                <Field id="phone" label="Phone number" placeholder="9876543210" />
                <Field id="address" label="Address" placeholder="House no., Street, Area" />
                <div className="co-row">
                  <Field id="city" label="City" placeholder="Mumbai" />
                  <Field id="pincode" label="Pincode" placeholder="400001" />
                </div>
                <Field id="state" label="State" placeholder="Maharashtra" />
                <div className="co-delivery-info">
                  <span className="co-delivery-icon">🚚</span>
                  <div><strong>Expected delivery</strong><span>{delivery}</span></div>
                </div>
              </div>
              <div className="co-summary">
                <p className="co-section-title">Order summary</p>
                {cart.map((item) => (
                  <div className="co-summary-item" key={item.id}>
                    <img src={item.images?.[0]?.src ? `${import.meta.env.BASE_URL}${item.images[0].src.replace(/^\/+/, "")}` : ""} alt={item.name} />
                    <div><span>{item.name}</span><small>Qty: {item.quantity}</small></div>
                    <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
                  </div>
                ))}
                <div className="co-summary-total">
                  <div><span>Subtotal</span><span>₹{cartTotal.toLocaleString("en-IN")}</span></div>
                  <div><span>Delivery</span><span className="co-free">FREE</span></div>
                  <div className="co-grand"><span>Total</span><span>₹{cartTotal.toLocaleString("en-IN")}</span></div>
                </div>
                <button className="co-btn" onClick={() => { if (validate()) setStep("confirm"); }}>Review order →</button>
              </div>
            </div>
          ) : step === "confirm" ? (
            <div className="co-confirm">
              <div className="co-confirm-address">
                <p className="co-section-title">Delivering to</p>
                <p>{form.name}</p>
                <p>{form.address}, {form.city} - {form.pincode}</p>
                <p>{form.state}</p>
                <p>{form.phone} · {form.email}</p>
                <div className="co-delivery-info">
                  <span className="co-delivery-icon">🚚</span>
                  <div><strong>Expected delivery</strong><span>{delivery}</span></div>
                </div>
              </div>
              <div className="co-summary">
                <p className="co-section-title">Order summary</p>
                {cart.map((item) => (
                  <div className="co-summary-item" key={item.id}>
                    <img src={item.images?.[0]?.src ? `${import.meta.env.BASE_URL}${item.images[0].src.replace(/^\/+/, "")}` : ""} alt={item.name} />
                    <div><span>{item.name}</span><small>Qty: {item.quantity}</small></div>
                    <strong>₹{(item.price * item.quantity).toLocaleString("en-IN")}</strong>
                  </div>
                ))}
                <div className="co-summary-total">
                  <div><span>Subtotal</span><span>₹{cartTotal.toLocaleString("en-IN")}</span></div>
                  <div><span>Delivery</span><span className="co-free">FREE</span></div>
                  <div className="co-grand"><span>Total</span><span>₹{cartTotal.toLocaleString("en-IN")}</span></div>
                </div>
                <button className="co-btn" onClick={handlePlaceOrder}>Place order</button>
                <p className="co-disclaimer">This is a demo. No real payment will be charged.</p>
              </div>
            </div>
          ) : (
            <div className="co-success" role="status" aria-live="polite">
              <div className="co-success-card">
                <div className="co-success-icon" aria-hidden="true">✓</div>
                <p className="co-success-kicker">ORDER CONFIRMED</p>
                <h2>Thanks for your order, {form.name.split(" ")[0] || "there"}!</h2>
                <p className="co-success-sub">We’re getting your BuyMart goodies ready.</p>
                <div className="co-success-order">
                  <span>Delivery by</span>
                  <strong>{delivery}</strong>
                </div>
                <div className="co-success-order">
                  <span>Total paid (demo)</span>
                  <strong>₹{cartTotal.toLocaleString("en-IN")}</strong>
                </div>
                <button className="co-btn co-success-btn" onClick={onConfirm}>Continue shopping</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function App() {
  const [, forceUpdate] = useState(0);
  useEffect(() => {
    const handler = () => forceUpdate((n) => n + 1);
    window.addEventListener("popstate", handler);
    return () => window.removeEventListener("popstate", handler);
  }, []);
  const appPath = window.location.pathname.startsWith(baseUrl)
    ? `/${window.location.pathname.slice(baseUrl.length)}`
    : window.location.pathname;
  const productRouteMatch = appPath.match(/^\/product\/([^/]+)\/?$/);
  const routeProduct = productRouteMatch
    ? products.find((product) => product.id === Number(productRouteMatch[1]))
    : undefined;
  const isProductPage = Boolean(productRouteMatch);
  const isCheckoutPage = appPath === "/checkout";
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem("buymart-theme");
      if (saved === "light" || saved === "dark") return saved;
    } catch {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  });
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.body.style.background = theme === "dark" ? "#14171d" : "#f6f7fa";
    try { localStorage.setItem("buymart-theme", theme); } catch {}
  }, [theme]);
  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));
  const [query, setQuery] = useState("");
  const [searchFocused, setSearchFocused] = useState(false);
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const [selectedSearchProductId, setSelectedSearchProductId] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All electronics");
  const [openCategoryMenu, setOpenCategoryMenu] = useState(null);
  const [sort, setSort] = useState("featured");
  const [filterBrands, setFilterBrands] = useState([]);
  const [filterMaxPrice, setFilterMaxPrice] = useState(180000);
  const [filterMinRating, setFilterMinRating] = useState(0);
  const [openFilter, setOpenFilter] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  const allBrands = useMemo(() => [...new Set(products.map((p) => p.brand))].sort(), []);
  const hasActiveFilters = filterBrands.length > 0 || filterMaxPrice < 180000 || filterMinRating > 0;
  function clearFilters() { setFilterBrands([]); setFilterMaxPrice(180000); setFilterMinRating(0); }
  function toggleBrand(brand) {
    setFilterBrands((cur) => cur.includes(brand) ? cur.filter((b) => b !== brand) : [...cur, brand]);
  }
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [signInOpen, setSignInOpen] = useState(false);
  const [user, setUser] = useState(null);
  function openCheckout() { window.history.pushState({}, "", `${baseUrl}checkout`); window.dispatchEvent(new PopStateEvent("popstate")); }
  function closeCheckout() { window.history.pushState({}, "", baseUrl); window.dispatchEvent(new PopStateEvent("popstate")); }
  const heroDotsRef = useRef(null);

  useEffect(() => {
    document.title = routeProduct ? `${routeProduct.name} | BuyMart` : isProductPage ? "Product not found | BuyMart" : isCheckoutPage ? "Checkout | BuyMart" : "BuyMart — Everyday electronics";
  }, [isProductPage, routeProduct]);

  const shownProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = selectedCategory === "All electronics" || product.category === selectedCategory;
      const matchesSearch = `${product.name} ${product.brand} ${product.category} ${product.specs}`.toLowerCase().includes(query.trim().toLowerCase());
      const matchesFavorite = !showFavorites || favorites.includes(product.id);
      const matchesBrand = filterBrands.length === 0 || filterBrands.includes(product.brand);
      const matchesPrice = product.price <= filterMaxPrice;
      const matchesRating = Number(product.rating) >= filterMinRating;
      return matchesCategory && matchesSearch && matchesFavorite && matchesBrand && matchesPrice && matchesRating;
    });
    if (sort === "price-low") result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-high") result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating") result = [...result].sort((a, b) => Number(b.rating) - Number(a.rating));
    return result;
  }, [favorites, query, selectedCategory, showFavorites, sort, filterBrands, filterMaxPrice, filterMinRating]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // Reset page when filters, query, category, sort or favorites change
  useEffect(() => {
    setCurrentPage(1);
  }, [favorites, query, selectedCategory, showFavorites, sort, filterBrands, filterMaxPrice, filterMinRating]);

  const totalPages = Math.ceil(shownProducts.length / itemsPerPage) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return shownProducts.slice(start, start + itemsPerPage);
  }, [shownProducts, currentPage]);

  useEffect(() => {
    if (currentPage > totalPages) setCurrentPage(totalPages);
  }, [currentPage, totalPages]);


  const searchSuggestions = useMemo(() => {
    const searchTerm = query.trim().toLowerCase();
    if (!searchTerm) return [];
    const terms = searchTerm.split(/\s+/);
    const searchableText = (product) =>
      `${product.name} ${product.brand} ${product.category} ${product.specs}`.toLowerCase();
    const matchRank = (product) => {
      const name = product.name.toLowerCase();
      const brand = product.brand.toLowerCase();
      if (name === searchTerm || brand === searchTerm) return 0;
      if (name.startsWith(searchTerm) || brand.startsWith(searchTerm)) return 1;
      if (terms.every((term) => name.includes(term))) return 2;
      return 3;
    };
    const matches = products
      .filter((product) => terms.every((term) => searchableText(product).includes(term)))
      .sort((a, b) => matchRank(a) - matchRank(b));
    const groups = [];
    for (const product of matches) {
      let group = groups.find((item) => item.brand === product.brand);
      if (!group) {
        group = { brand: product.brand, products: [] };
        groups.push(group);
      }
      group.products.push(product);
    }
    return groups.map((group) => {
      const brandMatches = group.brand.toLowerCase().startsWith(searchTerm);
      const brandTotal = products.filter((product) => product.brand === group.brand).length;
      return { ...group, brandMatches, brandTotal };
    });
  }, [query]);

  const suggestionOptions = useMemo(() => searchSuggestions.flatMap((group) => [
    ...(group.brandMatches && group.brandTotal > 1
      ? [{ type: "brand", key: `brand-${group.brand}`, id: `brand-suggestion-${group.brand.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`, brand: group.brand, count: group.brandTotal }]
      : []),
    ...group.products.map((product) => ({ type: "product", key: `product-${product.id}`, id: `product-suggestion-${product.id}`, product })),
  ]), [searchSuggestions]);

  useEffect(() => {
    if (isProductPage || selectedSearchProductId === null) return undefined;
    const timer = window.setTimeout(() => {
      document.getElementById(`product-${selectedSearchProductId}`)?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      setSelectedSearchProductId(null);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [isProductPage, selectedSearchProductId]);

  function selectSearchSuggestion(product) {
    if (isProductPage) {
      window.location.href = productUrl(product.id);
      return;
    }
    setQuery(product.name);
    setSelectedCategory("All electronics");
    setShowFavorites(false);
    setSelectedSearchProductId(product.id);
    setActiveSuggestionIndex(-1);
    setSearchFocused(false);
    setOpenCategoryMenu(null);
  }

  function selectBrandSuggestion(brand) {
    if (isProductPage) {
      window.location.href = baseUrl;
      return;
    }
    setQuery(brand);
    setSelectedCategory("All electronics");
    setShowFavorites(false);
    setActiveSuggestionIndex(-1);
    setSearchFocused(false);
    setOpenCategoryMenu(null);
    document.getElementById("electronics")?.scrollIntoView({ behavior: "smooth" });
  }

  function selectOption(option) {
    if (option.type === "brand") selectBrandSuggestion(option.brand);
    else selectSearchSuggestion(option.product);
  }

  function showAllSearchResults() {
    setActiveSuggestionIndex(-1);
    setSearchFocused(false);
    setSelectedCategory("All electronics");
    setShowFavorites(false);
    document.getElementById("electronics")?.scrollIntoView({ behavior: "smooth" });
  }

  function handleSearchKeyDown(event) {
    if (event.key === "Escape") {
      setSearchFocused(false);
      setActiveSuggestionIndex(-1);
    } else if (event.key === "ArrowDown" && suggestionOptions.length) {
      event.preventDefault();
      setSearchFocused(true);
      setActiveSuggestionIndex((index) => Math.min(index + 1, suggestionOptions.length - 1));
    } else if (event.key === "ArrowUp" && suggestionOptions.length) {
      event.preventDefault();
      setActiveSuggestionIndex((index) => Math.max(index - 1, -1));
    } else if (event.key === "Enter" && suggestionOptions.length) {
      event.preventDefault();
      if (activeSuggestionIndex >= 0) selectOption(suggestionOptions[activeSuggestionIndex]);
      else if (isProductPage) selectOption(suggestionOptions[0]);
      else showAllSearchResults();
    }
  }

  function toggleFavoritesView() {
    const next = !showFavorites;
    setShowFavorites(next);
    if (next) {
      setQuery("");
      setSelectedCategory("All electronics");
    }
    setOpenCategoryMenu(null);
    window.requestAnimationFrame(() => {
      document.getElementById("electronics")?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }

  function toggleFavorite(id) {
    setFavorites((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);
  }

  function browseCategory(category, searchTerm = "") {
    setSelectedCategory(category);
    setQuery(searchTerm);
    setShowFavorites(false);
    setOpenCategoryMenu(null);
    document.getElementById("electronics")?.scrollIntoView({ behavior: "smooth" });
  }

  function addToCart(product) {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id);
      return existing
        ? current.map((item) => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)
        : [...current, { ...product, quantity: 1 }];
    });
    setCartOpen(true);
    setToast(`${product.name} added to cart`);
    window.setTimeout(() => setToast(""), 2200);
  }

  function changeQuantity(id, amount) {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  const cartTotal = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');
        :root{font-family:'DM Sans',sans-serif;color:#202720;background:#f5f4f0;font-synthesis:none;text-rendering:optimizeLegibility}
        *{box-sizing:border-box}body{margin:0}button,input,select{font:inherit}button{cursor:pointer}
        .app{max-width:1440px;margin:auto;padding:0 6.1%}.top-strip{height:36px;border-bottom:1px solid #e8e6df;display:flex;align-items:center;justify-content:space-between;color:#747970;font-size:10px;letter-spacing:.04em}
        .top-strip span:last-child{color:#344738}.header{height:82px;display:grid;grid-template-columns:1fr minmax(230px,430px) 1fr;align-items:center;border-bottom:1px solid #e8e6df;gap:25px}
        .logo{display:flex;align-items:center;width:160px;height:40px}.logo-image{display:block;width:100%;height:100%;object-fit:contain}
        .search{height:42px;border:1px solid #deded6;border-radius:4px;display:flex;align-items:center;gap:10px;padding:0 13px;background:#fbfaf7;color:#788076}.search svg{width:16px;fill:none;stroke:currentColor;stroke-width:1.8}.search input{width:100%;border:0;outline:0;background:transparent;font-size:11px;color:#30372f}
        .header-actions{display:flex;justify-content:flex-end;align-items:center;gap:20px}.action{position:relative;border:0;background:none;color:#343a33;font-size:11px;display:flex;align-items:center;gap:7px;padding:7px 0;white-space:nowrap}.action-icon{font-size:19px;line-height:1}.action-label{white-space:nowrap}.count{position:absolute;top:-2px;left:13px;width:15px;height:15px;border-radius:50%;background:#405b47;color:white;font-size:9px;display:grid;place-items:center}
        .category-navigation{position:relative;z-index:5;border-bottom:1px solid #e8e6df;background:#f5f4f0}.category-tabs{display:grid;grid-template-columns:repeat(10,minmax(0,1fr));gap:0;overflow-x:auto;scrollbar-width:none}.category-tabs::-webkit-scrollbar{display:none}.category-tab{display:flex;align-items:center;justify-content:center;min-width:0;border:0;background:transparent;color:#727a70;padding:13px 5px;font-size:10px;white-space:nowrap;text-align:center;transition:background .18s,color .18s}.category-tab.is-open,.category-tab.is-current{background:#e9ede6;color:#304536}
        .category-menu-panel{position:absolute;top:calc(100% + 9px);left:0;right:0;width:min(760px,100%);margin:auto;padding:21px 23px 17px;border:1px solid #e3e4dc;background:#fbfaf7;box-shadow:0 22px 55px #20281f20;z-index:20;animation:dropdown-in .2s cubic-bezier(.2,.7,.25,1) both}.category-menu-bridge{position:absolute;left:0;right:0;top:-10px;height:10px}.category-menu-nub{position:absolute;top:-6px;left:50%;width:11px;height:11px;transform:translateX(-50%) rotate(45deg);border-top:1px solid #e3e4dc;border-left:1px solid #e3e4dc;background:#fbfaf7}.category-menu-heading{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;margin-bottom:15px;padding-bottom:13px;border-bottom:1px solid #edede7}.category-menu-heading span{font-size:8px;letter-spacing:.16em;color:#818a7d}.category-menu-heading h3{margin:5px 0 0;color:#2d3d31;font:600 19px Manrope,sans-serif;letter-spacing:-.04em}.category-menu-heading small{font-size:9px;color:#879083}
        .category-menu-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}.category-menu-category,.category-menu-product{display:flex;align-items:center;text-align:left;border:0;background:transparent;color:#39473b;text-decoration:none;transition:background .18s}.category-menu-category{gap:10px;min-height:54px;padding:9px}.category-menu-category:hover,.category-menu-product:hover{background:#f0f1eb}.category-menu-symbol{width:31px;height:31px;display:grid;place-items:center;background:#e9ede6;color:#526b52;font-size:17px}.category-menu-category span:nth-child(2),.category-menu-product span:nth-child(2){display:grid;gap:4px}.category-menu-category strong,.category-menu-product strong{font-size:10px;font-weight:600}.category-menu-category small,.category-menu-product small{font-size:8px;color:#858d82}
        .category-menu-products{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:4px 15px}.category-menu-products.is-single{grid-template-columns:minmax(0,1fr)}.category-menu-product{gap:10px;min-height:52px;padding:8px}.category-menu-index{color:#a1a99d;font-size:9px;font-variant-numeric:tabular-nums}.category-menu-product strong{max-width:230px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.category-menu-product .category-menu-price{margin-left:auto;white-space:nowrap;color:#344a3a;font-size:10px}.category-menu-footer{display:flex;justify-content:flex-end;margin-top:12px;padding-top:12px;border-top:1px solid #edede7}.category-menu-footer button{display:flex;align-items:center;gap:10px;border:0;background:transparent;color:#405943;font-size:10px;font-weight:700}.category-menu-footer button span{font-size:15px;transition:transform .2s}.category-menu-footer button:hover span{transform:translateX(4px)}
        @keyframes dropdown-in{from{opacity:0;transform:translateY(7px)}to{opacity:1;transform:translateY(0)}}
        .hero{margin:0 -6.1%;padding:0 6.1%;background:linear-gradient(135deg,#060d1a 0%,#0b1628 40%,#0d1f3a 70%,#091525 100%);position:relative;overflow:hidden}
        .hero-glow{position:absolute;border-radius:50%;pointer-events:none;filter:blur(80px);opacity:.55;z-index:1}
        .hero-glow-1{width:520px;height:520px;right:-60px;top:-80px;background:radial-gradient(circle,#3b5fc0 0%,#6c3fc455 40%,transparent 70%)}
        .hero-glow-2{width:380px;height:380px;left:30%;bottom:-120px;background:radial-gradient(circle,#1a3a6e 0%,transparent 70%)}
        .hero-inner{position:relative;z-index:2;display:grid;grid-template-columns:1fr 1fr;align-items:center;min-height:520px;gap:0}
        .hero-left{padding:72px 40px 72px 0;display:flex;flex-direction:column;gap:0}
        .hero-deal-badge{display:inline-flex;align-items:center;gap:7px;background:transparent;border:1.5px solid #4a6fa5;color:#a8c4f0;font-size:9px;font-weight:700;letter-spacing:.13em;padding:7px 14px;border-radius:6px;width:fit-content;margin-bottom:24px}
        .hero-headline{margin:0 0 20px;font:800 clamp(36px,4.5vw,62px)/1.05 Manrope,sans-serif;letter-spacing:-.04em;color:#f0f4ff}
        .hero-highlight{background:linear-gradient(90deg,#7b9ef0,#a78bfa);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text}
        .hero-sub{margin:0 0 32px;color:#7a90b0;font-size:13px;line-height:1.75;max-width:460px}
        .hero-actions{display:flex;gap:14px;flex-wrap:wrap;margin-bottom:36px}
        .hero-btn-primary{display:inline-flex;align-items:center;gap:9px;padding:14px 28px;border:0;border-radius:6px;background:linear-gradient(135deg,#3b6fd4,#5b4fcf);color:#fff;font-size:12px;font-weight:700;letter-spacing:.01em;box-shadow:0 4px 20px #3b6fd455;transition:opacity .18s,transform .15s}.hero-btn-primary:hover{opacity:.88;transform:translateY(-1px)}
        .hero-btn-secondary{display:inline-flex;align-items:center;gap:9px;padding:14px 24px;border:1.5px solid #2a3f60;border-radius:6px;background:transparent;color:#a8c4f0;font-size:12px;font-weight:600;transition:background .18s,border-color .18s}.hero-btn-secondary:hover{background:#ffffff0c;border-color:#4a6fa5}
        .hero-trust{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.hero-trust span{display:inline-flex;align-items:center;gap:6px;color:#4e6a8a;font-size:10px}.hero-trust svg{width:14px;height:14px;color:#4a7fc1;flex-shrink:0}.hero-trust-dot{color:#2a3f60;font-size:14px}
        .hero-right{position:relative;display:flex;align-items:center;justify-content:flex-end;height:100%}
        .hero-collage{display:block;width:100%;max-width:640px;height:480px;object-fit:contain;object-position:center;filter:drop-shadow(0 0 60px #3b5fc055) drop-shadow(0 20px 40px #00000088);animation:hero-float 7s ease-in-out infinite}
        @keyframes hero-float{0%,100%{transform:translateY(0)}50%{transform:translateY(-12px)}}
        @media(prefers-reduced-motion:reduce){.hero-collage{animation:none!important}}
        .section-head{display:flex;align-items:flex-end;justify-content:space-between;gap:20px;margin-bottom:17px}.section-title{margin:0;font:600 25px Manrope,sans-serif;letter-spacing:-.055em;color:#29362d}.section-subtitle{margin:6px 0 0;color:#7a8078;font-size:11px}.sort-select{border:1px solid #e0dfd8;background:#fbfaf7;color:#4f574e;padding:10px 12px;font-size:10px;outline:none}
        .shop-layout{display:grid;grid-template-columns:220px 1fr;gap:28px;align-items:start}
        .filter-mobile-bar{display:none}
        .filter-sidebar{background:#fff;border:1px solid #e2e6ec;border-radius:8px;padding:18px;position:sticky;top:16px}
        .filter-mobile-toggle{width:100%;min-height:48px;padding:12px 14px;border:1px solid #dce2e9;border-radius:10px;background:#fff;color:var(--palette-charcoal);font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:space-between;gap:12px}
        .filter-mobile-toggle-left{display:flex;align-items:center;gap:10px}
        .filter-mobile-count{min-width:20px;height:20px;padding:0 6px;border-radius:999px;background:var(--palette-blue);color:#fff;font-size:10px;font-weight:700;display:inline-grid;place-items:center}
        .filter-mobile-toggle-caret{font-size:20px;line-height:1;color:var(--palette-blue)}
        .filter-mobile-clear{min-height:44px;padding:10px 4px;border:0;background:none;color:var(--palette-blue);font-size:12px;font-weight:600;white-space:nowrap}
        .filter-sidebar-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid #eef0f4}
        .filter-sidebar-head span{font:700 13px Manrope,sans-serif;color:var(--palette-charcoal)}
        .filter-clear{border:0;background:none;color:var(--palette-blue);font-size:10px;padding:0;cursor:pointer}
        .filter-group{margin-bottom:20px;padding-bottom:18px;border-bottom:1px solid #eef0f4}.filter-group:last-child{margin-bottom:0;padding-bottom:0;border-bottom:0}
        .filter-group-title{font-size:10px;font-weight:700;letter-spacing:.06em;color:#777985;text-transform:uppercase;margin-bottom:10px}
        .filter-price-labels{display:flex;justify-content:space-between;font-size:10px;color:var(--palette-charcoal);font-weight:600;margin-bottom:8px}
        .filter-range{width:100%;accent-color:var(--palette-blue);cursor:pointer}
        .filter-price-presets{display:flex;flex-wrap:wrap;gap:5px;margin-top:10px}
        .filter-preset{padding:4px 9px;border:1px solid #dce2e9;border-radius:99px;background:#fff;color:#696b76;font-size:9px;cursor:pointer;transition:background .15s,border-color .15s}.filter-preset.is-active{background:var(--palette-blue);border-color:var(--palette-blue);color:#fff}
        .filter-brand-list{display:flex;flex-direction:column;gap:8px}
        .filter-check{display:flex;align-items:center;gap:8px;cursor:pointer;font-size:11px;color:var(--palette-charcoal)}.filter-check input{accent-color:var(--palette-blue);width:13px;height:13px;cursor:pointer}
        .filter-rating-list{display:flex;flex-direction:column;gap:5px}
        .filter-rating-btn{text-align:left;padding:6px 10px;border:1px solid #dce2e9;border-radius:6px;background:#fff;color:#696b76;font-size:11px;cursor:pointer;transition:background .15s,border-color .15s}.filter-rating-btn.is-active{background:#fff8ec;border-color:var(--palette-gold);color:var(--palette-charcoal);font-weight:600}
        .shop-right{min-width:0}
        .product-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:26px 17px;padding-bottom:72px}.product-grid.is-single{grid-template-columns:minmax(0,280px)}.product-card{min-width:0;background:#fbfaf7;border:1px solid #ebe9e2;border-radius:8px;overflow:hidden;transition:transform .2s,box-shadow .2s}.product-card:hover{transform:translateY(-3px);box-shadow:0 13px 28px #2633260d}
        .product-visual{height:210px;position:relative;display:grid;place-items:center;overflow:hidden;background:linear-gradient(145deg,#eeede7,#e6e5de)}.product-visual-link{position:absolute;inset:0;display:grid;place-items:center;color:inherit;text-decoration:none}.product-visual-link:focus-visible{outline:2px solid var(--palette-blue);outline-offset:-3px}.product-photo{width:100%;height:100%;object-fit:contain;padding:7px 16px 23px}.product-gallery-selector{position:absolute;z-index:2;bottom:8px;left:50%;transform:translateX(-50%);display:flex;gap:6px;padding:5px 8px;border-radius:99px;background:#ffffffd9}.product-gallery-dot{width:7px;height:7px;padding:0;border:1px solid #7d8792;border-radius:50%;background:#fff}.product-gallery-dot.is-active{border-color:var(--palette-blue);background:var(--palette-blue)}.product-tag{position:absolute;top:12px;left:12px;z-index:2;color:#566454;font-size:8px;letter-spacing:.12em;font-weight:700}.favorite-button{position:absolute;top:8px;right:9px;z-index:2;border:0;background:#fbfaf7d9;border-radius:50%;width:30px;height:30px;color:#536055;font-size:19px}.favorite-button.is-favorite{color:#ba6659}
        .phone-stage{width:100%;height:100%;display:grid;place-items:center;position:relative;perspective:700px}.phone-shadow{position:absolute;width:85px;height:160px;background:#6770631c;filter:blur(20px);transform:translate(17px,24px) rotate(12deg);border-radius:50%}.phone-device{position:relative;width:91px;height:170px;border-radius:18px;padding:4px;background:linear-gradient(135deg,#d9d4c8,var(--phone-color) 45%,#655f56);transform:rotate(-9deg) rotateY(-12deg);box-shadow:7px 9px 13px #27302638, inset 0 0 0 1px #ffffff90}.phone-frame{position:relative;width:100%;height:100%;border-radius:15px;padding:4px;background:#181b1c;overflow:hidden}.phone-screen{position:relative;height:100%;border-radius:12px;overflow:hidden;background:radial-gradient(ellipse at 68% 32%,#faf6e9 0,#e7bfa2 16%,transparent 34%),radial-gradient(ellipse at 30% 67%,#798b77 0,#415044 33%,transparent 56%),linear-gradient(145deg,#bec9b8,#68796a 50%,#28382d)}
        .screen-shine{position:absolute;inset:0;background:linear-gradient(120deg,#ffffff47,transparent 36%,#ffffff0d 62%,transparent)}.screen-time{position:absolute;left:7px;top:10px;color:#ffffffdc;font:600 8px Manrope,sans-serif}.screen-camera{position:absolute;right:5px;top:5px;width:26px;height:9px;border-radius:9px;background:#111719;display:flex;align-items:center;justify-content:space-around}.screen-camera i{width:3px;height:3px;border-radius:50%;background:#364746}
        .screen-orb{position:absolute;border-radius:50%;filter:blur(1px)}.screen-orb-one{width:42px;height:60px;background:#efe3d1a8;top:38px;right:-11px}.screen-orb-two{width:49px;height:51px;background:#283b356b;bottom:29px;left:-18px}.screen-bottom{position:absolute;bottom:9px;left:8px;right:8px;display:flex;justify-content:space-around}.screen-bottom span{width:8px;height:8px;border-radius:3px;background:#ffffffa8}
        .phone-silver .phone-screen{background:radial-gradient(ellipse at 70% 27%,#fbf2e3 0,#e4c4a4 17%,transparent 35%),radial-gradient(ellipse at 30% 70%,#85918b 0,#45554c 34%,transparent 56%),linear-gradient(145deg,#bec8c1,#6c7b70 52%,#26372f)}
        .phone-sage .phone-screen{background:radial-gradient(ellipse at 68% 28%,#fff5dc 0,#e6c6a7 18%,transparent 36%),radial-gradient(ellipse at 22% 69%,#91a184 0,#50664c 34%,transparent 55%),linear-gradient(145deg,#c7cdb5,#657b5e 53%,#263d31)}
        .phone-forest .phone-screen{background:radial-gradient(ellipse at 65% 30%,#e8c9a0 0,#9e8058 20%,transparent 38%),radial-gradient(ellipse at 25% 72%,#95a18d 0,#455842 34%,transparent 55%),linear-gradient(145deg,#aeb49b,#465943 52%,#1d3028)}
        .phone-pearl .phone-screen{background:radial-gradient(ellipse at 68% 28%,#f7e1d1 0,#d69c86 18%,transparent 36%),radial-gradient(ellipse at 30% 70%,#a7ada5 0,#58665c 35%,transparent 57%),linear-gradient(145deg,#c9c8bf,#65756c 55%,#28372f)}
        .phone-olive .phone-screen{background:radial-gradient(ellipse at 67% 26%,#f2dfbd 0,#bd9770 20%,transparent 38%),radial-gradient(ellipse at 25% 72%,#86936b 0,#495b3f 34%,transparent 56%),linear-gradient(145deg,#c1c4a5,#64704c 52%,#303b2b)}
        .phone-blue .phone-screen{background:radial-gradient(ellipse at 68% 27%,#f4dfc9 0,#ca9e87 18%,transparent 35%),radial-gradient(ellipse at 25% 72%,#82999b 0,#4a6570 34%,transparent 55%),linear-gradient(145deg,#bac8c5,#607c80 53%,#293a42)}
        .phone-rose .phone-screen{background:radial-gradient(ellipse at 68% 27%,#f8e9d4 0,#d6a58e 18%,transparent 35%),radial-gradient(ellipse at 25% 72%,#a6a18b 0,#687154 34%,transparent 55%),linear-gradient(145deg,#d3c3b0,#89705f 54%,#433932)}
        .phone-side-button{position:absolute;right:-2px;top:43px;width:3px;height:27px;border-radius:3px;background:#817c73}.phone-camera-island{position:absolute;left:7px;top:7px;width:30px;height:31px;border-radius:9px;background:#202322;display:grid;grid-template-columns:repeat(2,8px);grid-template-rows:repeat(2,8px);gap:3px;padding:4px}.phone-camera-island i{border-radius:50%;background:#0d1110;border:1px solid #6d716c}.phone-camera-island b{width:4px;height:4px;border-radius:50%;background:#b4a57e;align-self:center}
        .phone-reflection{position:absolute;right:27%;top:13%;height:76%;width:3px;border-radius:4px;background:#ffffff38;transform:rotate(-9deg)}.phone-stage-large .phone-device{width:143px;height:265px;border-radius:28px;padding:6px}.phone-stage-large .phone-frame{border-radius:23px;padding:6px}.phone-stage-large .phone-screen{border-radius:18px}.phone-stage-large .phone-camera-island{transform:scale(1.3);transform-origin:top left;left:10px;top:10px}
        .product-stage{width:100%;height:100%;position:relative;display:grid;place-items:center;overflow:hidden;perspective:700px}.device-shadow{position:absolute;width:135px;height:35px;bottom:28px;border-radius:50%;background:#59625724;filter:blur(13px)}.product-stage-large .laptop{transform:scale(1.35)}
        .laptop{position:relative;width:158px;height:126px;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;transform:rotate(-5deg);filter:drop-shadow(7px 10px 8px #20251f28)}.laptop-screen{width:137px;height:91px;border:6px solid #5d625f;border-bottom-width:8px;border-radius:9px 9px 3px 3px;background:radial-gradient(ellipse at 68% 30%,#f1d0a6 0,#c89573 17%,transparent 35%),radial-gradient(ellipse at 26% 73%,#8a9b88 0,#46594b 33%,transparent 57%),linear-gradient(135deg,#d7c5aa,#637768 60%,#273a31);position:relative;display:grid;place-items:center;color:#fff}.laptop-screen i{position:absolute;top:-5px;width:3px;height:3px;border-radius:50%;background:#171a18}.laptop-screen span{font:600 10px Manrope,sans-serif;letter-spacing:.08em;text-shadow:0 1px 5px #0007}.laptop-base{width:158px;height:12px;border-radius:2px 2px 11px 11px;background:linear-gradient(#c9cbc6,#777c78);position:relative}.laptop-base i{position:absolute;left:42%;top:0;width:25px;height:3px;background:#929691;border-radius:0 0 4px 4px}
        .earbud-case{width:110px;height:73px;position:relative;border-radius:22px 22px 28px 28px;background:linear-gradient(145deg,#fff,var(--device-color) 76%,#d1d1ca);box-shadow:inset 0 -4px 7px #00000014,5px 12px 18px #28302625;transform:rotate(-8deg)}.earbud-case:before{content:'';position:absolute;left:0;right:0;top:20px;height:2px;background:#b8bbb5}.earbud-status{position:absolute;left:50%;top:36px;width:4px;height:4px;border-radius:50%;background:#99aa91}.earbud{position:absolute;top:-23px;width:15px;height:29px;border-radius:11px 11px 8px 8px;background:linear-gradient(90deg,#f9f8f3,#dddcd5);box-shadow:1px 3px 4px #0002}.earbud:after{content:'';position:absolute;left:4px;bottom:-6px;width:7px;height:13px;border-radius:4px;background:#eeede7}.earbud-left{left:28px;transform:rotate(-8deg)}.earbud-right{right:28px;transform:rotate(8deg)}
        .headphones{width:137px;height:145px;position:relative;filter:drop-shadow(5px 9px 7px #0002)}.headband{position:absolute;left:20px;top:7px;width:97px;height:102px;border:12px solid var(--device-color);border-bottom:0;border-radius:60px 60px 0 0}.head-cup{position:absolute;top:82px;width:36px;height:57px;border-radius:15px;background:linear-gradient(90deg,#222522,var(--device-color) 32%,#252825);box-shadow:inset 0 0 0 3px #ffffff12}.head-cup:after{content:'';position:absolute;inset:8px 5px;border-radius:12px;background:#10121035}.head-cup-left{left:8px}.head-cup-right{right:8px}
        .tablet{width:116px;height:157px;padding:6px;border-radius:13px;background:linear-gradient(135deg,#d6d5cd,var(--device-color) 54%,#555b56);box-shadow:7px 11px 17px #20251f2b;transform:rotate(-9deg) rotateY(-12deg)}.tablet-screen{width:100%;height:100%;border-radius:9px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 68% 30%,#f3d9b8 0,#c79176 18%,transparent 36%),radial-gradient(ellipse at 29% 70%,#81917b 0,#465949 36%,transparent 57%),linear-gradient(140deg,#d4c8ad,#70816d 55%,#293b32);display:grid;place-items:center;color:#fff}.tablet-screen i{position:absolute;left:5px;top:50%;width:3px;height:3px;border-radius:50%;background:#222}.tablet-screen span{font:600 8px Manrope,sans-serif;letter-spacing:.1em;text-shadow:0 1px 5px #0007}
        .watch{width:96px;height:157px;position:relative;display:flex;align-items:center;flex-direction:column;filter:drop-shadow(5px 8px 8px #0002)}.watch-strap{width:42px;height:55px;background:linear-gradient(90deg,#484c48,var(--device-color),#444844);border-radius:12px}.watch-strap-top{margin-bottom:-7px}.watch-strap-bottom{margin-top:-7px}.watch-face{position:relative;z-index:1;width:77px;height:77px;border:5px solid #373b38;border-radius:24px;background:radial-gradient(circle at center,#3c5143 0,#19241f 67%);box-shadow:inset 0 0 0 2px #a4aaa2;display:grid;place-items:center;color:#f5f0dc}.watch-time{font:600 14px Manrope,sans-serif}.watch-face i{position:absolute;right:-8px;top:24px;width:4px;height:16px;border-radius:0 3px 3px 0;background:#555b56}
        .console{width:150px;height:150px;position:relative;display:flex;align-items:center;justify-content:center;filter:drop-shadow(5px 10px 8px #24272135)}.console-core{width:48px;height:126px;border-radius:14px;background:linear-gradient(90deg,#c6c8c4,#fafaf7 35%,#d9dbd8);z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:space-around;box-shadow:inset -5px 0 6px #00000014}.console-core i{width:4px;height:4px;border-radius:50%;background:#697c71}.console-wing{width:35px;height:112px;background:linear-gradient(90deg,#f8f8f5,#d9dbd8);position:absolute;top:20px;z-index:1}.console-wing-left{left:28px;clip-path:polygon(25% 0,100% 10%,100% 100%,0 89%);border-radius:8px 0 0 15px}.console-wing-right{right:28px;clip-path:polygon(0 10%,75% 0,100% 89%,0 100%);border-radius:0 8px 15px 0}.controller{position:absolute;bottom:5px;left:42px;width:68px;height:28px;border-radius:8px 8px 15px 15px;background:#383d3a;z-index:3}.controller i,.controller b{position:absolute;width:7px;height:7px;border-radius:50%;background:#aab1aa;top:9px}.controller i{left:17px}.controller b{right:17px}
        .camera{width:142px;height:110px;position:relative;filter:drop-shadow(6px 10px 8px #0003);transform:rotate(-5deg)}.camera-top{position:absolute;left:20px;top:13px;width:38px;height:18px;border-radius:5px 5px 0 0;background:#414542}.camera-body{position:absolute;left:6px;right:6px;top:27px;height:72px;border:5px solid #383d3a;border-radius:12px;background:linear-gradient(145deg,#707670,var(--device-color) 40%,#282c29)}.camera-body>i{position:absolute;left:14px;top:-17px;width:22px;height:12px;border-radius:4px 4px 0 0;background:#333835}.camera-body>span{position:absolute;left:50%;top:50%;width:54px;height:54px;border:7px solid #5a5f5b;border-radius:50%;background:radial-gradient(circle,#17201d 0 25%,#72827c 28% 42%,#232724 46%);transform:translate(-50%,-50%);box-shadow:0 0 0 2px #171a18}.camera-body>span b{position:absolute;left:8px;top:7px;width:8px;height:8px;border-radius:50%;background:#ffffff80}.camera-body small{position:absolute;right:6px;top:4px;color:#ddd;font-size:6px}
        .speaker{width:73px;height:138px;border-radius:35px;background:linear-gradient(90deg,#343a35,var(--device-color) 26%,#4b544b);box-shadow:6px 11px 13px #20251f30;display:grid;place-items:center;transform:rotate(-9deg)}.speaker-grille{width:52px;height:104px;border-radius:28px;border:2px solid #ffffff20;display:grid;grid-template-columns:repeat(3,5px);grid-template-rows:repeat(3,5px);gap:9px;align-content:center;justify-content:center;background:#00000008}.speaker-grille i{width:5px;height:5px;border-radius:50%;background:#1e2420aa}.speaker-cap{position:absolute;top:12px;width:4px;height:4px;border-radius:50%;background:#c9d3be}
        .display{width:166px;height:132px;display:flex;align-items:center;flex-direction:column;filter:drop-shadow(5px 9px 8px #24272130)}.display-screen{width:157px;height:98px;padding:5px;border:4px solid #282d2b;border-radius:6px;background:#111;position:relative}.display-screen:after{content:'';position:absolute;inset:5px;border-radius:2px;background:radial-gradient(ellipse at 68% 33%,#f0d2a4 0,#c68e75 17%,transparent 35%),radial-gradient(ellipse at 25% 72%,#819482 0,#415648 35%,transparent 55%),linear-gradient(145deg,#c7b9a2,#75846f 54%,#29392f)}.display-screen i{position:absolute;z-index:1;right:7px;top:7px;width:4px;height:4px;border-radius:50%;background:#c9d0c7}.display-screen span{position:absolute;z-index:1;right:10px;bottom:10px;color:white;font:700 8px Manrope,sans-serif;text-shadow:0 1px 5px #000}.display-neck{width:20px;height:17px;background:linear-gradient(90deg,#717773,#b7bcb7,#666c68)}.display-foot{width:68px;height:6px;border-radius:50% 50% 3px 3px;background:#707672}
        .product-copy{padding:14px 14px 13px}.product-meta{display:flex;align-items:center;justify-content:space-between;color:#737b71;font-size:9px}.rating{color:#657b53}.rating small{color:#a0a49d;font-size:8px}.product-copy h3{margin:8px 0 4px;color:#2e382f;font:600 13px Manrope,sans-serif;letter-spacing:-.025em}.product-copy h3 a{color:inherit;text-decoration:none}.product-copy h3 a:hover{text-decoration:underline}.storage{margin:0;color:#899087;font-size:9px}.product-details-link{display:inline-block;margin-top:7px;color:var(--palette-blue);font-size:9px;text-decoration:none}.product-details-link:hover{text-decoration:underline}.price-row{display:flex;align-items:center;gap:8px;margin-top:12px}.price-row strong{font:700 14px Manrope,sans-serif;color:#26382d}.price-row del{margin-left:7px;color:#a6a69e;font-size:9px}.discount{font-size:9px;color:#5a7955}.card-bottom{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #eeece6;margin-top:11px;padding-top:10px;color:#84907d;font-size:9px}.add-button{border:0;background:#344a3a;color:white;padding:8px 9px;font-size:9px;display:flex;align-items:center;gap:6px}.add-button span{font-size:13px}
        .product-detail-page{padding:27px 0 72px}.product-breadcrumbs{display:flex;align-items:center;gap:9px;margin-bottom:22px;color:#777985;font-size:10px}.product-breadcrumbs a{color:var(--palette-blue);text-decoration:none}.product-breadcrumbs a:hover{text-decoration:underline}.product-detail-layout{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:42px;align-items:start}.product-detail-gallery{min-width:0}.product-detail-image-stage{height:470px;display:grid;place-items:center;overflow:hidden;background:linear-gradient(145deg,#eff5fb,#f9f6ef);border:1px solid #e2e6ec}.product-detail-image{width:100%;height:100%;object-fit:contain;padding:22px}.product-detail-illustration{width:100%;height:100%;display:grid;place-items:center;overflow:hidden}.product-detail-illustration .phone-stage-large .phone-device{width:180px;height:340px}.product-detail-thumbnails{display:flex;gap:9px;margin-top:12px;overflow-x:auto}.product-detail-thumbnail{flex:0 0 68px;height:68px;padding:4px;border:1px solid #dce2e9;background:#fff}.product-detail-thumbnail.is-active{border:2px solid var(--palette-blue)}.product-detail-thumbnail img{width:100%;height:100%;object-fit:contain}.product-detail-copy{padding:8px 0}.product-detail-id,.product-detail-category{color:#737581;font-size:10px;letter-spacing:.1em}.product-detail-id{color:var(--palette-blue);font-weight:700}.product-detail-category{margin:15px 0 8px;letter-spacing:0}.product-detail-copy h1{margin:0;color:var(--palette-charcoal);font:600 clamp(28px,3.8vw,42px)/1.12 Manrope,sans-serif;letter-spacing:-.055em}.product-detail-rating{margin:14px 0;color:var(--palette-charcoal);font-size:12px}.product-detail-rating>span{color:var(--palette-charcoal)}.product-detail-rating small{color:#777985}.product-detail-summary{max-width:540px;color:#696b76;font-size:13px;line-height:1.75}.product-detail-price{display:flex;align-items:baseline;gap:12px;margin-top:20px}.product-detail-price strong{color:var(--palette-charcoal);font:700 25px Manrope,sans-serif}.product-detail-price del{color:#858791;font-size:12px}.product-detail-price span{color:var(--palette-blue);font-size:11px;font-weight:700}.product-detail-deal{margin:8px 0 17px;color:#626c5f;font-size:11px}.product-detail-add{width:100%;max-width:360px;padding:13px 18px;border:0;background:var(--palette-blue);color:#fff;font-size:12px;font-weight:700}.product-detail-add:hover{background:#2f6fae}.product-detail-copy h2{margin:26px 0 10px;color:var(--palette-charcoal);font:600 18px Manrope,sans-serif}.product-detail-specs{margin:0;border-top:1px solid #e1e5eb}.product-detail-specs div{display:grid;grid-template-columns:minmax(115px,.75fr) 1.25fr;gap:12px;padding:10px 0;border-bottom:1px solid #e1e5eb;font-size:10px}.product-detail-specs dt{color:#777985}.product-detail-specs dd{margin:0;color:var(--palette-charcoal);font-weight:600}.product-not-found{min-height:320px;display:grid;place-content:center;text-align:center}.product-not-found h1{color:var(--palette-charcoal);font:600 28px Manrope,sans-serif}.product-not-found a{color:var(--palette-blue);font-size:12px}
        .empty-state{grid-column:1/-1;text-align:center;padding:65px 10px;color:#737b71}.empty-state h3{font:600 20px Manrope,sans-serif;color:#344a3a}
        .footer{border-top:1px solid #e6e4dc;padding:23px 0 34px;display:flex;justify-content:space-between;color:#788075;font-size:10px}.footer strong{color:#344a3a;font:700 12px Manrope,sans-serif}
        .overlay{position:fixed;inset:0;z-index:10;background:#17201875;display:flex;justify-content:flex-end}.cart-panel{width:min(420px,100%);height:100%;background:#f9f8f4;padding:24px;display:flex;flex-direction:column;box-shadow:-15px 0 50px #0002}.cart-head{display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #e8e6df;padding-bottom:16px}.cart-head h2{margin:0;font:600 20px Manrope,sans-serif}.close-button{border:0;background:none;font-size:24px;color:#475347}.cart-items{overflow:auto;flex:1}.cart-item{display:grid;grid-template-columns:65px 1fr auto;gap:12px;align-items:center;padding:16px 0;border-bottom:1px solid #e8e6df}.cart-item .phone-stage,.cart-item .product-stage{height:78px;background:#ecebe5}.cart-item .product-photo-cart{width:65px;height:78px;object-fit:contain;background:#ecebe5}.cart-item .phone-device{transform:scale(.38) rotate(-8deg)}.cart-item .product-stage>*:not(.device-shadow){transform:scale(.42)}.cart-item h3{font-size:11px;margin:0 0 5px}.cart-item p{font-size:10px;color:#6b756a;margin:0}.quantity{display:flex;align-items:center;gap:8px;margin-top:7px}.quantity button{border:1px solid #deded6;background:white;width:22px;height:22px}.cart-item-total{font-size:10px;font-weight:700}.cart-total{border-top:1px solid #e5e3db;padding-top:16px}.cart-total div{display:flex;justify-content:space-between;font-size:13px;font-weight:700}.cart-total p{font-size:9px;color:#81877e}.checkout{width:100%;border:0;background:#344a3a;color:#fff;padding:14px;font-weight:700;font-size:11px}.empty-cart{margin:auto;text-align:center;color:#687267;font-size:12px}.toast{position:fixed;z-index:20;bottom:24px;left:50%;transform:translateX(-50%);background:#344a3a;color:white;padding:12px 18px;box-shadow:0 5px 25px #0002;font-size:11px}
        .pagination{display:flex;align-items:center;justify-content:center;gap:8px;margin-top:24px;padding-bottom:48px}
        .pagination-btn{min-width:36px;height:36px;padding:0 12px;border:1px solid #dce2e9;background:#fff;color:var(--palette-charcoal);font-size:11px;font-weight:600;border-radius:6px;display:grid;place-items:center;transition:background .15s,border-color .15s,color .15s}
        .pagination-btn:hover:not(:disabled){background:#f0f6fc;border-color:var(--palette-blue);color:var(--palette-blue)}
        .pagination-btn.is-active{background:var(--palette-blue);border-color:var(--palette-blue);color:#fff}
        .pagination-btn:disabled{opacity:.4;cursor:not-allowed}
        .pagination-info{font-size:11px;color:#777985;margin-right:8px}

        @media(max-width:1000px){.app{padding:0 4%}.hero{margin:0 -4%;padding:0 4%}.product-grid{grid-template-columns:repeat(3,minmax(0,1fr))}.header{grid-template-columns:1fr minmax(190px,360px) 1fr;gap:15px}}
        @media(max-width:850px) and (min-width:701px){.header{grid-template-columns:auto minmax(0,1fr) auto;gap:14px}.header-actions{gap:12px}.product-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 14px}.hero-inner{grid-template-columns:1fr 1fr;min-height:420px}.hero-left{padding:52px 24px 52px 0}.hero-collage{height:380px}.product-detail-layout{gap:26px}.product-detail-image-stage{height:400px}.product-detail-copy h1{font-size:clamp(26px,3.8vw,36px)}}
        @media(max-width:700px){.app{padding:0 18px}.hero{margin:0 -18px;padding:0 18px}.top-strip{font-size:8px}.header{height:auto;grid-template-columns:minmax(0,1fr) auto;grid-template-areas:"logo actions" "search search";align-items:center;gap:10px 10px;padding:12px 0 14px}.logo{grid-area:logo;width:118px;height:32px;min-width:0}.search{grid-area:search;width:100%;height:40px;min-width:0}.header-actions{grid-area:actions;gap:6px;justify-content:flex-end;align-items:center;flex-wrap:nowrap;min-width:0}.header-actions .action{padding:6px 2px;gap:4px;font-size:10px;min-width:30px;justify-content:center}.header-actions .action-icon{font-size:18px}.header-actions .action-label{display:none}.header-actions .signin-action{padding:7px 9px;gap:6px;min-width:0;flex:0 0 auto}.header-actions .signin-action .action-label{display:inline;white-space:nowrap;font-size:10px}.header-actions .theme-toggle{min-width:30px;padding:6px 2px}.hero-inner{grid-template-columns:1fr;min-height:0;gap:8px}.hero-left{padding:32px 0 10px;order:1}.hero-right{display:flex;justify-content:center;order:2;padding:0 0 28px}.hero-collage{max-width:min(100%,420px);height:min(62vw,320px)}.hero-deal-badge{font-size:8px;padding:6px 10px;margin-bottom:18px}.hero-headline{font-size:clamp(28px,8.2vw,40px);line-height:1.1;margin-bottom:16px}.hero-sub{font-size:12px;line-height:1.7;margin-bottom:22px;max-width:none}.hero-actions{display:flex;flex-direction:column;align-items:stretch;gap:12px;margin-bottom:24px}.hero-btn-primary,.hero-btn-secondary{width:100%;justify-content:center;padding:13px 18px;font-size:11px}.hero-trust{gap:8px 12px}.hero-trust span{font-size:9px}.hero-trust-dot{display:none}.section-title{font-size:22px}.section-head{align-items:flex-start;gap:12px;flex-wrap:wrap}.sort-select{max-width:150px;min-height:40px;padding:9px 10px;font-size:10px}.filters{gap:6px;margin-bottom:16px}.filter{padding:7px 11px;font-size:9px}.shop-layout{grid-template-columns:1fr;gap:14px}.filter-mobile-bar{display:flex;align-items:center;gap:12px}.filter-sidebar{position:static;top:auto;padding:16px;display:none}.filter-sidebar.is-mobile-open{display:block}.filter-sidebar-head{display:none}.filter-group{margin-bottom:16px;padding-bottom:16px}.filter-price-presets{gap:8px}.filter-preset{min-height:36px;padding:7px 12px;font-size:10px}.filter-check{min-height:36px;font-size:12px;gap:10px}.filter-check input{width:16px;height:16px}.filter-rating-btn{min-height:40px;padding:9px 12px;font-size:12px}.product-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding-bottom:40px}.product-visual{height:170px}.product-copy{padding:12px 10px 11px}.product-copy h3{font-size:11px;line-height:1.35}.price-row{flex-wrap:wrap;gap:4px}.price-row strong{font-size:12px}.price-row del{font-size:8px}.card-bottom{align-items:center;gap:8px;font-size:9px;flex-wrap:wrap}.add-button{min-height:38px;padding:8px 10px;font-size:9px;justify-content:center}.pagination{gap:6px;flex-wrap:wrap;padding-bottom:40px}.pagination-btn{min-width:40px;min-height:40px}.phone-device{transform:scale(.88) rotate(-9deg) rotateY(-12deg)}.footer{gap:12px;align-items:center}.footer span:last-child{text-align:right}}
        @media(max-width:700px){.category-tabs{justify-content:flex-start;flex-wrap:nowrap;overflow-x:visible}.category-tab:not(:first-child){display:none}.category-tab:first-child{width:100%;justify-content:space-between;padding:12px}.category-menu-panel{max-height:calc(100vh - 180px);overflow-y:auto;padding:17px 15px 13px}.category-menu-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:4px}.category-menu-products{grid-template-columns:1fr;gap:2px}.category-menu-product strong{max-width:180px}.category-menu-heading h3{font-size:17px}}
        @media(max-width:700px){.product-detail-page{padding:18px 0 48px}.product-detail-layout{grid-template-columns:1fr;gap:22px}.product-detail-image-stage{height:min(78vw,380px)}.product-detail-copy{padding:0}.product-detail-copy h1{font-size:30px}.product-detail-specs div{grid-template-columns:110px 1fr}.product-detail-add{max-width:none}}
        @media(max-width:370px){.app{padding:0 12px}.hero{margin:0 -12px;padding:0 12px}.logo{width:108px;height:28px}.header-actions{gap:4px}.header-actions .signin-action{padding:7px 8px}.header-actions .signin-action .action-label{display:inline}.product-grid{grid-template-columns:1fr;gap:14px}.product-visual{height:190px}.product-tag{font-size:7px}.card-bottom{flex-direction:row;align-items:center}.add-button{align-self:auto;min-width:110px}.hero-headline{font-size:26px}.hero-actions{gap:10px}.category-menu-category{gap:7px;padding:7px 5px}.category-menu-category strong{font-size:9px}}
        @media(prefers-reduced-motion:reduce){.category-menu-panel,.category-menu-footer button span{animation:none!important;transition:none!important}}
        :root{--palette-blue:#387FC8;--palette-gold:#F3B552;--palette-charcoal:#393943;--bg:#f6f7fa;--surface:#ffffff;--surface-alt:#fbfaf7;--surface-muted:#f0f2f5;--border:#e1e5eb;--border-soft:#e8ebf0;--text:#393943;--text-muted:#6f717b;--text-soft:#777985;color:var(--text);background:var(--bg);color-scheme:light}
        :root[data-theme="dark"]{--palette-blue:#5aa3ea;--palette-gold:#f3b552;--palette-charcoal:#eef1f5;--bg:#12161d;--surface:#1a1f29;--surface-alt:#1d2330;--surface-muted:#202733;--border:#323a48;--border-soft:#2b3340;--text:#eef1f5;--text-muted:#b5bdc9;--text-soft:#9aa4b3;color:var(--text);background:var(--bg);color-scheme:dark}
        body{background:var(--bg);color:var(--text);transition:background .2s ease,color .2s ease}
        .app{background:transparent}
        .top-strip{border-color:#e1e5eb;color:#686a75}.top-strip span:last-child{color:var(--palette-charcoal)}
        .header{border-color:#e1e5eb}
        .search{border-color:#dbe4ef;background:#fff;color:#737582}.search input{color:var(--palette-charcoal)}.action{color:var(--palette-charcoal)}.count{background:var(--palette-blue);color:#fff}
        .category-navigation{border-color:#e1e5eb;background:#f6f7fa}.category-tab{color:#696b76}.category-tab.is-open,.category-tab.is-current{background:#e8f1fb;color:var(--palette-blue)}
        .category-menu-panel{border-color:#dce5ef;background:#fff;box-shadow:0 22px 55px #39394320}.category-menu-nub{border-color:#dce5ef;background:#fff}.category-menu-heading{border-color:#e9edf2}.category-menu-heading span{color:var(--palette-blue)}.category-menu-heading h3{color:var(--palette-charcoal)}.category-menu-heading small,.category-menu-category small,.category-menu-product small{color:#777985}
        .category-menu-category,.category-menu-product{color:var(--palette-charcoal)}.category-menu-category:hover,.category-menu-product:hover{background:#f0f6fc}.category-menu-symbol{background:#fff2dc;color:#393943}.category-menu-index{color:#71727c}.category-menu-product .category-menu-price,.category-menu-footer button{color:var(--palette-blue)}.category-menu-footer{border-color:#e9edf2}

        .section-title{color:var(--palette-charcoal)}.section-subtitle{color:#737581}.sort-select{border-color:#dce2e9;background:#fff;color:var(--palette-charcoal)}
        .product-card{background:#fff;border-color:#e2e6ec}.product-visual{background:linear-gradient(145deg,#eff5fb,#f9f6ef)}.product-tag{color:var(--palette-blue)}.favorite-button{background:#fff;color:var(--palette-charcoal)}.favorite-button.is-favorite{background:var(--palette-gold);color:var(--palette-charcoal)}
        .product-meta{color:#696b76}.rating{color:var(--palette-charcoal)}.rating .rating-star{color:var(--palette-gold)}.rating small,.storage{color:#777985}.product-copy h3{color:var(--palette-charcoal)}.price-row strong{color:var(--palette-charcoal)}.discount{color:var(--palette-blue)}.card-bottom{border-color:#e8ebf0;color:#777985}.add-button{background:var(--palette-blue);color:#fff}.add-button:hover{background:#2f6fae}
        .empty-state{color:#6e707b}.empty-state h3{color:var(--palette-charcoal)}
        .particle-banner{width:100%;max-width:100%;margin:0;height:clamp(160px,28vw,360px);display:block;overflow:hidden;background:#f0f2f5;box-sizing:border-box}
        .particle-banner canvas{display:block;width:100%;max-width:100%;height:100%;touch-action:none}
        .footer{border-top:1px solid #dfe3e9;padding:23px 0 34px;display:flex;justify-content:space-between;align-items:center;color:#6d6f79;font-size:10px}.footer strong{color:var(--palette-charcoal);font:700 12px Manrope,sans-serif}
        @media(max-width:700px){.particle-banner{height:clamp(140px,42vw,220px);padding:0 4px}.footer{gap:12px}.footer span:last-child{text-align:right}}
        @media(max-width:370px){.particle-banner{height:140px}}
        .overlay{background:#393943a8}.cart-panel{background:#fff}.cart-head{border-color:#e1e5eb}.cart-head h2,.close-button{color:var(--palette-charcoal)}.cart-item{border-color:#e5e8ed}.cart-item p{color:#6f717b}.quantity button{border-color:#dce2e9;color:var(--palette-charcoal)}.cart-total{border-color:#e1e5eb}.cart-total p{color:#777985}.checkout,.toast{background:var(--palette-blue);color:#fff}.empty-cart{color:#696b76}
        .phone-device .phone-screen,.product-stage .laptop-screen,.product-stage .tablet-screen,.product-stage .display-screen:after{background:radial-gradient(ellipse at 68% 28%,#F3B552 0%,#F3B55255 18%,transparent 38%),radial-gradient(ellipse at 27% 72%,#387FC8 0%,#387FC888 34%,transparent 58%),linear-gradient(140deg,#393943,#393943 56%,#25252e)}
        .watch-face{background:radial-gradient(circle at center,#387FC8 0,#393943 68%);color:#fff}.watch-face i{background:var(--palette-gold)}
        button:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--palette-blue);outline-offset:3px}
        #electronics{margin-top:48px}
        .signin-action{padding:7px 10px;border:1px solid #cfe0f0;background:#fff;color:var(--palette-blue);transition:background .18s,border-color .18s}.signin-action:hover{background:#e8f1fb;border-color:var(--palette-blue)}.signin-action .action-label{display:inline}.signin-icon{width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
        .modal-overlay{position:fixed;inset:0;z-index:40;background:#39394380;display:grid;place-items:center;padding:16px}.modal{background:#fff;width:min(400px,100%);padding:32px;box-shadow:0 24px 60px #39394330;animation:modal-in .22s cubic-bezier(.2,.7,.25,1)}.modal h2{margin:0 0 6px;font:600 22px Manrope,sans-serif;color:var(--palette-charcoal);letter-spacing:-.04em}.modal p{margin:0 0 22px;color:#777985;font-size:12px}.modal-field{display:grid;gap:6px;margin-bottom:14px}.modal-field label{font-size:10px;font-weight:600;color:var(--palette-charcoal);letter-spacing:.04em}.modal-field input{height:42px;border:1px solid #dce2e9;padding:0 12px;font-size:13px;color:var(--palette-charcoal);outline:none;transition:border-color .15s}.modal-field input:focus{border-color:var(--palette-blue)}.modal-error{color:#a33c46;font-size:10px;margin:-8px 0 10px}.modal-submit{width:100%;height:44px;border:0;background:var(--palette-blue);color:#fff;font-size:13px;font-weight:700;margin-top:6px;transition:background .18s}.modal-submit:hover{background:#2f6fae}.modal-footer{display:flex;justify-content:space-between;align-items:center;margin-top:14px;font-size:10px;color:#777985}.modal-footer button{border:0;background:none;color:var(--palette-blue);font-size:10px;padding:0}@keyframes modal-in{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
        .cart-icon{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
        .product-photo{transition:transform .35s ease,filter .35s ease}.product-card:hover .product-photo{transform:scale(1.045);filter:saturate(1.05)}.product-photo.is-previewing{animation:product-preview-frame .45s ease both}@keyframes product-preview-frame{from{opacity:.55;transform:scale(1.02)}to{opacity:1;transform:scale(1)}}@media(prefers-reduced-motion:reduce){.product-photo,.product-card:hover .product-photo{animation:none!important;transition:none!important;transform:none!important;filter:none!important}}
        .product-detail-image-stage.gallery-surface-light{background:#fff}.product-detail-image-stage.gallery-surface-dark{background:#000}.product-detail-image-stage.gallery-surface-light .product-detail-image,.product-detail-image-stage.gallery-surface-dark .product-detail-image{padding:0}
        .product-card{transition:transform .2s,box-shadow .2s,border-color .2s,background-color .2s}.product-card:hover,.product-card:focus-within{border-color:color-mix(in srgb,var(--product-accent) 58%,#e2e6ec);background-color:color-mix(in srgb,#fff 97%,var(--product-accent));box-shadow:0 0 0 1px color-mix(in srgb,var(--product-accent) 42%,transparent),0 10px 24px color-mix(in srgb,var(--product-accent) 28%,transparent)}
        .product-card:focus-within .product-photo{transform:scale(1.045);filter:saturate(1.05)}
        .product-card{position:relative;border-top:3px solid var(--card-bright);animation:card-rise .6s cubic-bezier(.2,.7,.25,1) var(--card-delay) backwards;transition:transform .3s cubic-bezier(.2,.7,.25,1),box-shadow .3s,border-color .3s,background-color .3s}.product-card:hover,.product-card:focus-within{transform:translateY(-6px);border-color:var(--card-bright);background-color:color-mix(in srgb,#fff 94%,var(--card-bright));box-shadow:0 0 0 1px color-mix(in srgb,var(--card-bright) 55%,transparent),0 16px 32px color-mix(in srgb,var(--card-bright) 32%,transparent)}
        .product-visual{background:radial-gradient(circle at 75% 20%,color-mix(in srgb,var(--card-bright) 38%,#fff),transparent 60%),linear-gradient(145deg,color-mix(in srgb,var(--card-bright) 22%,#fff),color-mix(in srgb,var(--card-bright) 8%,#fff))}.product-visual:after{content:"";position:absolute;inset:0;z-index:1;pointer-events:none;background:linear-gradient(110deg,transparent 35%,#ffffff8c 50%,transparent 65%);transform:translateX(-120%)}.product-card:hover .product-visual:after{animation:card-shine .9s ease}
        .product-tag{padding:4px 7px;border-radius:999px;background:var(--card-bright);color:#fff;text-shadow:0 1px 2px #0004;box-shadow:0 3px 10px color-mix(in srgb,var(--card-bright) 45%,transparent)}.product-card:hover .product-tag{animation:tag-pop .45s cubic-bezier(.3,1.6,.5,1)}.product-card .discount{color:color-mix(in srgb,var(--card-bright) 70%,#000);font-weight:700}.product-card .add-button{transition:background .2s,transform .2s}.product-card:hover .add-button{background:color-mix(in srgb,var(--card-bright) 75%,#000)}.product-card .add-button:active{transform:scale(.95)}
        @keyframes card-rise{from{opacity:0;transform:translateY(22px) scale(.96)}to{opacity:1;transform:none}}@keyframes card-shine{to{transform:translateX(120%)}}@keyframes tag-pop{40%{transform:scale(1.15)}to{transform:scale(1)}}
        @media(hover:none){.product-card.is-in-view .product-visual:after{animation:card-shine 1s ease .15s}.product-card.is-in-view .product-tag{animation:tag-pop .5s cubic-bezier(.3,1.6,.5,1) .1s}.product-card.is-in-view{border-color:var(--card-bright);box-shadow:0 10px 24px color-mix(in srgb,var(--card-bright) 24%,transparent)}.product-card:active{transform:scale(.98)}}
        @media(prefers-reduced-motion:reduce){.product-card.is-in-view .product-visual:after,.product-card.is-in-view .product-tag{animation:none!important}.product-card:active{transform:none}}
        @media(prefers-reduced-motion:reduce){.product-card,.product-card:hover .product-visual:after,.product-card:hover .product-tag{animation:none!important}.product-card:hover,.product-card:focus-within{transform:none}}
        .search{position:relative;z-index:6}.search-suggestions{position:absolute;top:calc(100% + 9px);left:0;right:0;z-index:30;display:grid;gap:2px;max-height:min(420px,70vh);overflow-y:auto;padding:7px;border:1px solid #dce5ef;background:#fff;box-shadow:0 16px 36px #39394320}.search-suggestion{width:100%;min-width:0;display:flex;align-items:center;gap:10px;padding:8px;border:0;background:transparent;color:var(--palette-charcoal);text-align:left;transition:background .15s}.search-suggestion:hover,.search-suggestion.is-active{background:#f0f6fc}.search-suggestion img{flex:0 0 42px;width:42px;height:42px;object-fit:contain;background:#f3f6fa}.search-suggestion-info{min-width:0;flex:1;display:grid;gap:4px}.search-suggestion-info strong{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-size:10px;font-weight:600}.search-suggestion-info small{color:#777985;font-size:8px}.search-suggestion-price{flex:0 0 auto;color:var(--palette-blue);font-size:10px;white-space:nowrap}.search-suggestions-empty{padding:14px;color:#777985;font-size:10px}.search-suggestions-summary{padding:4px 8px 6px;color:#777985;font-size:9px}.search-suggestion-group{display:grid;gap:2px}.search-suggestion-group+.search-suggestion-group{margin-top:4px;padding-top:6px;border-top:1px solid #eef2f6}.search-suggestion-group-label{display:flex;align-items:baseline;justify-content:space-between;padding:4px 8px;color:var(--palette-charcoal);font-size:9px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}.search-suggestion-group-label small{color:#9a9ca6;font-weight:500;letter-spacing:0;text-transform:none}.search-suggestion-all{justify-content:space-between;color:var(--palette-blue);font-size:10px;font-weight:600}
        .cart-total .slide-pay-wrap{display:block;width:100%;margin-top:16px}.cart-total .slide-pay{width:100%}.cart-total .slide-pay-caption{font-size:10px;font-weight:400}
        .slide-pay-wrap{margin-top:16px}.slide-pay{--slide-handle-x:0;position:relative;height:56px;padding:4px;border-radius:28px;background:#282c32;display:flex;align-items:center;overflow:hidden;touch-action:pan-y;user-select:none;transition:background .2s}.slide-pay-label{position:absolute;inset:0;display:grid;place-items:center;color:#fff;font-size:12px;font-weight:600;pointer-events:none;transition:opacity .15s}.slide-pay-handle{position:relative;z-index:1;flex:0 0 48px;width:48px;height:48px;border:0;border-radius:50%;background:#fff;color:#387fc8;display:grid;place-items:center;box-shadow:0 2px 8px #0003;cursor:grab;touch-action:none;transition:transform .18s cubic-bezier(.2,.7,.25,1),background .18s,color .18s}.slide-pay-handle:active{cursor:grabbing}.slide-pay-handle span{font-size:30px;line-height:1;transform:translateY(-2px)}.slide-pay.is-unavailable{background:#a33c46;animation:slide-pay-shake .35s ease-in-out}.slide-pay.is-unavailable .slide-pay-handle{background:#fff;color:#a33c46}.slide-pay-caption{display:flex;justify-content:space-between;margin-top:9px;color:#777985;font-size:10px}.slide-pay-caption strong{color:var(--palette-charcoal);font-size:11px}.slide-pay-announcement{display:block;min-height:0;margin-top:4px;color:#a33c46;font-size:9px;line-height:1.4}.slide-pay-announcement:empty{display:none}@keyframes slide-pay-shake{25%{transform:translateX(-4px)}50%{transform:translateX(4px)}75%{transform:translateX(-2px)}}@media(prefers-reduced-motion:reduce){.slide-pay,.slide-pay-handle,.slide-pay-label{transition:none!important}.slide-pay.is-unavailable{animation:none!important}}\r\n        .co-overlay{position:fixed;inset:0;z-index:50;background:#39394380;display:grid;place-items:center;padding:16px}\r\n        .co-page{background:#fff;width:min(900px,100%);max-height:90vh;display:flex;flex-direction:column;box-shadow:0 24px 60px #39394330;animation:modal-in .22s cubic-bezier(.2,.7,.25,1)}\r\n        .co-page-wrap{width:100%}.co-page-full{width:100%;max-width:960px;margin:0 auto;max-height:none;box-shadow:none;animation:none}\r\n        .co-header{display:flex;align-items:center;gap:12px;padding:18px 24px;border-bottom:1px solid #e1e5eb;flex-shrink:0}\r\n        .co-header h2{flex:1;margin:0;font:600 18px Manrope,sans-serif;color:var(--palette-charcoal);letter-spacing:-.04em;text-align:center}\r\n        .co-back,.co-close{border:0;background:none;color:var(--palette-charcoal);font-size:20px;width:32px;height:32px;display:grid;place-items:center;cursor:pointer;border-radius:4px;transition:background .15s}.co-back:hover,.co-close:hover{background:#f0f6fc}\r\n        .co-body{overflow-y:auto;flex:1;padding:24px}\r\n        .co-layout{display:grid;grid-template-columns:1fr 340px;gap:28px;align-items:start}\r\n        .co-section-title{margin:0 0 14px;font:700 11px Manrope,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#777985}\r\n        .co-row{display:grid;grid-template-columns:1fr 1fr;gap:14px}\r\n        .co-field{display:grid;gap:5px;margin-bottom:14px}\r\n        .co-field label{font-size:10px;font-weight:600;color:var(--palette-charcoal);letter-spacing:.04em}\r\n        .co-field input{height:42px;border:1px solid #dce2e9;padding:0 12px;font-size:13px;color:var(--palette-charcoal);outline:none;transition:border-color .15s}.co-field input:focus{border-color:var(--palette-blue)}\r\n        .co-error{color:#a33c46;font-size:10px}\r\n        .co-delivery-info{display:flex;align-items:center;gap:12px;padding:12px;background:#f0f6fc;margin-top:6px}\r\n        .co-delivery-icon{font-size:22px}\r\n        .co-delivery-info div{display:flex;flex-direction:column;gap:3px;font-size:11px}.co-delivery-info strong{color:var(--palette-charcoal)}.co-delivery-info span{color:#777985}\r\n        .co-summary{background:#f6f7fa;padding:18px;border:1px solid #e1e5eb}\r\n        .co-summary-item{display:grid;grid-template-columns:48px 1fr auto;gap:10px;align-items:center;padding:10px 0;border-bottom:1px solid #e8ebf0}\r\n        .co-summary-item img{width:48px;height:48px;object-fit:contain;background:#fff;border:1px solid #e1e5eb}\r\n        .co-summary-item div{display:flex;flex-direction:column;gap:3px}.co-summary-item span{font-size:11px;color:var(--palette-charcoal);font-weight:600}.co-summary-item small{font-size:10px;color:#777985}\r\n        .co-summary-item strong{font-size:11px;color:var(--palette-charcoal)}\r\n        .co-summary-total{margin-top:12px;display:flex;flex-direction:column;gap:7px;padding-top:12px;border-top:1px solid #e1e5eb}\r\n        .co-summary-total div{display:flex;justify-content:space-between;font-size:11px;color:#777985}\r\n        .co-free{color:#2a7a4b;font-weight:700}\r\n        .co-grand{font-size:13px!important;font-weight:700;color:var(--palette-charcoal)!important}\r\n        .co-btn{width:100%;margin-top:16px;height:46px;border:0;background:var(--palette-blue);color:#fff;font-size:13px;font-weight:700;cursor:pointer;transition:background .18s}.co-btn:hover{background:#2f6fae}\r\n        .co-confirm{display:grid;grid-template-columns:1fr 340px;gap:28px;align-items:start}\r\n        .co-confirm-address{display:flex;flex-direction:column;gap:6px;font-size:13px;color:var(--palette-charcoal)}.co-confirm-address p{margin:0}.co-confirm-address p:nth-child(2){font-weight:700;font-size:15px}\r\n        .co-disclaimer{margin:8px 0 0;font-size:9px;color:#a0a3ad;text-align:center}\r\n        @media(max-width:700px){.co-layout,.co-confirm{grid-template-columns:1fr}.co-row{grid-template-columns:1fr}.co-page{max-height:100vh;width:100%}.co-overlay{padding:0}}\r\n
        /* theme toggle */
        .theme-toggle{min-width:52px}
        .theme-toggle-icon{font-size:16px;line-height:1}
        :root[data-theme="dark"] .theme-toggle-icon{color:var(--palette-gold)}

        /* dark theme overrides */
        :root[data-theme="dark"] .top-strip{border-color:var(--border);color:var(--text-muted)}
        :root[data-theme="dark"] .top-strip span:last-child{color:var(--text)}
        :root[data-theme="dark"] .header{border-color:var(--border)}
        :root[data-theme="dark"] .search{border-color:var(--border);background:var(--surface);color:var(--text-muted)}
        :root[data-theme="dark"] .search input{color:var(--text)}
        :root[data-theme="dark"] .search input::placeholder{color:#8e97a5}
        :root[data-theme="dark"] .search-suggestions{background:var(--surface);border-color:var(--border);box-shadow:0 18px 40px #00000055}
        :root[data-theme="dark"] .search-suggestion-group + .search-suggestion-group{border-color:var(--border)}
        :root[data-theme="dark"] .search-suggestion-group-label{color:var(--text-soft)}
        :root[data-theme="dark"] .search-suggestion{color:var(--text)}
        :root[data-theme="dark"] .search-suggestion:hover,:root[data-theme="dark"] .search-suggestion.is-active{background:#243041}
        :root[data-theme="dark"] .search-suggestion img{background:var(--surface-muted)}
        :root[data-theme="dark"] .search-suggestion-info small,:root[data-theme="dark"] .search-suggestions-empty{color:var(--text-soft)}
        :root[data-theme="dark"] .search-suggestion-price{color:var(--palette-blue)}
        :root[data-theme="dark"] .action{color:var(--text)}
        :root[data-theme="dark"] .signin-action{background:transparent;border-color:#6a8098;color:var(--text)}
        :root[data-theme="dark"] .signin-action:hover{background:rgba(255,255,255,0.06);border-color:#9bb3cc;color:#fff}
        :root[data-theme="dark"] .signin-action .signin-icon{color:inherit}
        :root[data-theme="dark"] .count{background:var(--palette-blue);color:#fff}
        :root[data-theme="dark"] .category-navigation{border-color:var(--border);background:var(--bg)}
        :root[data-theme="dark"] .category-tab{color:var(--text-muted)}
        :root[data-theme="dark"] .category-tab.is-open,:root[data-theme="dark"] .category-tab.is-current{background:#223149;color:#8fc0f5}
        :root[data-theme="dark"] .category-menu-panel{border-color:var(--border);background:var(--surface);box-shadow:0 22px 55px #00000060}
        :root[data-theme="dark"] .category-menu-nub{border-color:var(--border);background:var(--surface)}
        :root[data-theme="dark"] .category-menu-heading{border-color:var(--border)}
        :root[data-theme="dark"] .category-menu-heading span{color:var(--palette-blue)}
        :root[data-theme="dark"] .category-menu-heading h3{color:var(--text)}
        :root[data-theme="dark"] .category-menu-heading small,:root[data-theme="dark"] .category-menu-category small,:root[data-theme="dark"] .category-menu-product small{color:var(--text-soft)}
        :root[data-theme="dark"] .category-menu-category,:root[data-theme="dark"] .category-menu-product{color:var(--text)}
        :root[data-theme="dark"] .category-menu-category:hover,:root[data-theme="dark"] .category-menu-product:hover{background:#243041}
        :root[data-theme="dark"] .category-menu-symbol{background:#2a3442;color:var(--palette-gold)}
        :root[data-theme="dark"] .category-menu-index{color:var(--text-soft)}
        :root[data-theme="dark"] .category-menu-product .category-menu-price,:root[data-theme="dark"] .category-menu-footer button{color:var(--palette-blue)}
        :root[data-theme="dark"] .category-menu-footer{border-color:var(--border)}
        :root[data-theme="dark"] .section-title{color:var(--text)}
        :root[data-theme="dark"] .section-subtitle{color:var(--text-muted)}
        :root[data-theme="dark"] .sort-select{border-color:var(--border);background:var(--surface);color:var(--text)}
        :root[data-theme="dark"] .shop-layout .filter-sidebar{background:var(--surface);border-color:var(--border)}
        :root[data-theme="dark"] .filter-sidebar-head{border-color:var(--border)}
        :root[data-theme="dark"] .filter-sidebar-head span{color:var(--text)}
        :root[data-theme="dark"] .filter-clear{color:var(--palette-blue)}
        :root[data-theme="dark"] .filter-mobile-toggle{background:var(--surface);border-color:var(--border);color:var(--text)}
        :root[data-theme="dark"] .filter-mobile-toggle-caret{color:var(--palette-blue)}
        :root[data-theme="dark"] .filter-mobile-clear{color:var(--palette-blue)}
        :root[data-theme="dark"] .filter-group{border-color:var(--border)}
        :root[data-theme="dark"] .filter-group-title{color:var(--text-soft)}
        :root[data-theme="dark"] .filter-price-labels{color:var(--text)}
        :root[data-theme="dark"] .filter-preset{background:var(--surface-alt);border-color:var(--border);color:var(--text-muted)}
        :root[data-theme="dark"] .filter-preset.is-active{background:var(--palette-blue);border-color:var(--palette-blue);color:#fff}
        :root[data-theme="dark"] .filter-check{color:var(--text)}
        :root[data-theme="dark"] .filter-rating-btn{background:var(--surface-alt);border-color:var(--border);color:var(--text-muted)}
        :root[data-theme="dark"] .filter-rating-btn.is-active{background:#3a2f1a;border-color:var(--palette-gold);color:var(--text)}
        :root[data-theme="dark"] .product-card{background:var(--surface);border-color:var(--border);box-shadow:none}
        :root[data-theme="dark"] .product-card:hover{box-shadow:0 13px 28px #00000040}
        :root[data-theme="dark"] .product-visual{background:linear-gradient(145deg,#232a36,#1a202a)}
        :root[data-theme="dark"] .product-gallery-selector{background:#1a1f29d9}
        :root[data-theme="dark"] .product-gallery-dot{border-color:#7a8696;background:#2a3340}
        :root[data-theme="dark"] .product-tag{color:#8fc0f5}
        :root[data-theme="dark"] .favorite-button{background:#1a1f29e0;color:var(--text)}
        :root[data-theme="dark"] .favorite-button.is-favorite{background:var(--palette-gold);color:#2a2418}
        :root[data-theme="dark"] .product-meta{color:var(--text-muted)}
        :root[data-theme="dark"] .rating{color:var(--text)}
        :root[data-theme="dark"] .rating .rating-star{color:var(--palette-gold)}
        :root[data-theme="dark"] .rating small,:root[data-theme="dark"] .storage{color:var(--text-soft)}
        :root[data-theme="dark"] .product-copy h3{color:var(--text)}
        :root[data-theme="dark"] .product-details-link{color:var(--palette-blue)}
        :root[data-theme="dark"] .price-row strong{color:var(--text)}
        :root[data-theme="dark"] .price-row del{color:#8e97a5}
        :root[data-theme="dark"] .discount{color:#8fc0f5}
        :root[data-theme="dark"] .card-bottom{border-color:var(--border);color:var(--text-soft)}
        :root[data-theme="dark"] .add-button{background:var(--palette-blue);color:#fff}
        :root[data-theme="dark"] .add-button:hover{background:#4a93da}
        :root[data-theme="dark"] .empty-state{color:var(--text-muted)}
        :root[data-theme="dark"] .empty-state h3{color:var(--text)}
        :root[data-theme="dark"] .pagination-btn{background:var(--surface);border-color:var(--border);color:var(--text)}
        :root[data-theme="dark"] .pagination-btn:hover:not(:disabled){background:#243041;border-color:var(--palette-blue);color:var(--palette-blue)}
        :root[data-theme="dark"] .pagination-btn.is-active{background:var(--palette-blue);border-color:var(--palette-blue);color:#fff}
        :root[data-theme="dark"] .footer{border-color:var(--border);color:var(--text-muted)}
        :root[data-theme="dark"] .footer strong{color:var(--text)}
        :root[data-theme="dark"] .particle-banner{background:#171c24}
        :root[data-theme="dark"] .overlay{background:#0b0f16b8}
        :root[data-theme="dark"] .cart-panel{background:var(--surface);color:var(--text);box-shadow:-15px 0 50px #0006}
        :root[data-theme="dark"] .cart-head{border-color:var(--border)}
        :root[data-theme="dark"] .cart-head h2,:root[data-theme="dark"] .close-button{color:var(--text)}
        :root[data-theme="dark"] .cart-item{border-color:var(--border)}
        :root[data-theme="dark"] .cart-item .phone-stage,:root[data-theme="dark"] .cart-item .product-stage,:root[data-theme="dark"] .cart-item .product-photo-cart{background:#232a36}
        :root[data-theme="dark"] .cart-item p{color:var(--text-muted)}
        :root[data-theme="dark"] .quantity button{border-color:var(--border);background:var(--surface-alt);color:var(--text)}
        :root[data-theme="dark"] .cart-total{border-color:var(--border)}
        :root[data-theme="dark"] .cart-total p{color:var(--text-soft)}
        :root[data-theme="dark"] .checkout{background:var(--palette-blue);color:#fff}
        :root[data-theme="dark"] .empty-cart{color:var(--text-muted)}
        :root[data-theme="dark"] .toast{background:var(--palette-blue);color:#fff}
        :root[data-theme="dark"] .product-detail-breadcrumbs{color:var(--text-soft)}
        :root[data-theme="dark"] .product-detail-breadcrumbs a{color:var(--palette-blue)}
        :root[data-theme="dark"] .product-detail-image-stage{background:linear-gradient(145deg,#232a36,#1a202a);border-color:var(--border)}
        :root[data-theme="dark"] .product-detail-thumbnail{background:var(--surface-alt);border-color:var(--border)}
        :root[data-theme="dark"] .product-detail-thumbnail.is-active{border-color:var(--palette-blue)}
        :root[data-theme="dark"] .product-detail-id{color:var(--palette-blue)}
        :root[data-theme="dark"] .product-detail-category{color:var(--text-soft)}
        :root[data-theme="dark"] .product-detail-copy h1,:root[data-theme="dark"] .product-detail-rating,:root[data-theme="dark"] .product-detail-rating>span,:root[data-theme="dark"] .product-detail-price strong,:root[data-theme="dark"] .product-detail-copy h2{color:var(--text)}
        :root[data-theme="dark"] .product-detail-rating small,:root[data-theme="dark"] .product-detail-specs dt{color:var(--text-soft)}
        :root[data-theme="dark"] .product-detail-summary{color:var(--text-muted)}
        :root[data-theme="dark"] .product-detail-price del{color:#8e97a5}
        :root[data-theme="dark"] .product-detail-price span{color:#8fc0f5}
        :root[data-theme="dark"] .product-detail-deal{color:var(--text-muted)}
        :root[data-theme="dark"] .product-detail-add{background:var(--palette-blue);color:#fff}
        :root[data-theme="dark"] .product-detail-specs,:root[data-theme="dark"] .product-detail-specs div{border-color:var(--border)}
        :root[data-theme="dark"] .product-detail-specs dd{color:var(--text)}
        :root[data-theme="dark"] .product-not-found h1{color:var(--text)}
        :root[data-theme="dark"] .co-page-wrap{background:var(--bg)}
        :root[data-theme="dark"] .co-page{background:var(--bg);color:var(--text)}
        :root[data-theme="dark"] .co-header{border-color:var(--border)}
        :root[data-theme="dark"] .co-header h1{color:var(--text)}
        :root[data-theme="dark"] .co-section{background:var(--surface);border-color:var(--border)}
        :root[data-theme="dark"] .co-section-title{color:var(--text);border-color:var(--border)}
        :root[data-theme="dark"] .co-field label{color:var(--text-muted)}
        :root[data-theme="dark"] .co-field input{background:var(--surface-alt);border-color:var(--border);color:var(--text)}
        :root[data-theme="dark"] .co-field input::placeholder{color:#8e97a5}
        :root[data-theme="dark"] .co-field input:focus{border-color:var(--palette-blue);outline:none}
        :root[data-theme="dark"] .co-pay-option{border-color:var(--border);background:var(--surface-alt)}
        :root[data-theme="dark"] .co-pay-option.is-selected{border-color:var(--palette-blue);background:#223149}
        :root[data-theme="dark"] .co-pay-label strong{color:var(--text)}
        :root[data-theme="dark"] .co-pay-label span{color:var(--text-soft)}
        :root[data-theme="dark"] .co-upi-apps button{background:var(--surface);border-color:var(--border);color:var(--text)}
        :root[data-theme="dark"] .co-upi-apps button.is-selected{border-color:var(--palette-blue);background:#223149;color:#8fc0f5}
        :root[data-theme="dark"] .co-or{color:var(--text-soft)}
        :root[data-theme="dark"] .co-order-item{border-color:var(--border)}
        :root[data-theme="dark"] .co-oi-img{background:#232a36}
        :root[data-theme="dark"] .co-oi-name{color:var(--text)}
        :root[data-theme="dark"] .co-oi-meta,:root[data-theme="dark"] .co-summary-line{color:var(--text-muted)}
        :root[data-theme="dark"] .co-summary-total{color:var(--text);border-color:var(--border)}
        :root[data-theme="dark"] .co-back{color:var(--palette-blue)}
        :root[data-theme="dark"] .co-place-order{background:var(--palette-blue);color:#fff}
        :root[data-theme="dark"] .co-place-order:disabled{opacity:.7}
        :root[data-theme="dark"] .co-secure{color:var(--text-soft)}
        :root[data-theme="dark"] .co-success h2{color:var(--text)}
        :root[data-theme="dark"] .co-success p,:root[data-theme="dark"] .co-success-sub{color:var(--text-muted)}
        :root[data-theme="dark"] .co-success-order{color:var(--text-muted)}
        :root[data-theme="dark"] .co-success-card{background:var(--surface-alt);border-color:var(--border);color:var(--text-muted)}
        :root[data-theme="dark"] .slide-pay-track{background:#263044;border-color:var(--border)}
        :root[data-theme="dark"] .slide-pay-label{color:var(--text-muted)}
        :root[data-theme="dark"] .confirm-tick circle{fill:#2f855a}

        .co-success{display:grid;place-items:center;min-height:320px;padding:24px 0}
        .co-success-card{width:min(520px,100%);margin:0 auto;text-align:center;padding:28px 22px;border:1px solid #e1e5eb;border-radius:14px;background:#fff;box-shadow:0 10px 30px #39394310}
        .co-success-icon{width:54px;height:54px;margin:0 auto 14px;border-radius:50%;display:grid;place-items:center;background:#e8f7ef;color:#2f855a;font-size:28px;font-weight:700}
        .co-success-kicker{margin:0 0 8px;font-size:10px;font-weight:800;letter-spacing:.14em;color:var(--palette-blue)}
        .co-success h2{margin:0 0 10px;font:700 28px/1.2 Manrope,sans-serif;color:var(--palette-charcoal)}
        .co-success-sub{margin:0 0 18px;color:#6f717b;font-size:13px}
        .co-success-order{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-top:1px solid #eceff3;font-size:12px;color:#6f717b;text-align:left}
        .co-success-order strong{color:var(--palette-charcoal)}
        .co-success-btn{margin-top:18px}
        :root[data-theme="dark"] .co-success-card{background:var(--surface-alt);border-color:var(--border);box-shadow:none}
        :root[data-theme="dark"] .co-success h2{color:var(--text)}
        :root[data-theme="dark"] .co-success-sub,:root[data-theme="dark"] .co-success-order{color:var(--text-muted)}
        :root[data-theme="dark"] .co-success-order{border-color:var(--border)}
        :root[data-theme="dark"] .co-success-order strong{color:var(--text)}
        :root[data-theme="dark"] .co-success-kicker{color:#8fc0f5}


        @media(min-width:1024px){
          .category-navigation{position:sticky;top:0;z-index:40;background:rgba(255,255,255,.95);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-bottom:1px solid #e1e5eb}
          :root[data-theme="dark"] .category-navigation{background:rgba(18,22,29,.95);border-bottom-color:#323a48}
        }
      `}</style>
      <div className="app" onClick={(event) => {
        if (event.target instanceof Element && !event.target.closest(".category-navigation")) {
          setOpenCategoryMenu(null);
        }
      }}>
        <div className="top-strip"><span>Free delivery on orders over ₹25,000</span><span>Easy returns · Secure checkout</span></div>
        <header className="header">
          <a className="logo" href={baseUrl} aria-label="BuyMart home"><img className="logo-image" src={assetUrl("/images/buymart-logo.png")} alt="" /></a>
          <form className="search" role="search" autoComplete="off" onSubmit={(e) => e.preventDefault()}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5" /></svg>
            <input
              type="search"
              name="q"
              autoComplete="off"
              spellCheck={false}
              value={query}
              onChange={(event) => {
                const next = event.target.value;
                const userInitiated = Boolean(event.nativeEvent?.isTrusted) && document.activeElement === event.target;
                // Ignore autofill/programmatic mutations when the user isn't interacting with search.
                if (!userInitiated && !searchFocused) return;
                setQuery(next);
                setSelectedSearchProductId(null);
                setActiveSuggestionIndex(-1);
                if (userInitiated && next.trim()) setSearchFocused(true);
              }}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => {
                setSearchFocused(false);
                setActiveSuggestionIndex(-1);
              }}
              onKeyDown={handleSearchKeyDown}
              placeholder="Search phones, laptops, audio and more"
              aria-label="Search electronics"
              role="combobox"
              aria-autocomplete="list"
              aria-expanded={searchFocused && Boolean(query.trim())}
              aria-controls={searchFocused && query.trim() ? "product-search-suggestions" : undefined}
              aria-activedescendant={searchFocused && activeSuggestionIndex >= 0
                ? suggestionOptions[activeSuggestionIndex]?.id
                : undefined}
            />
            {searchFocused && query.trim() && (
              searchSuggestions.length ? (
                <div className="search-suggestions" id="product-search-suggestions" role="listbox" aria-label="Product suggestions">
                  <div className="search-suggestions-summary">
                    {suggestionOptions.filter((option) => option.type === "product").length} matching products — choose one
                  </div>
                  {searchSuggestions.map((group) => (
                    <div className="search-suggestion-group" role="group" aria-label={`${group.brand} products`} key={group.brand}>
                      <div className="search-suggestion-group-label" aria-hidden="true">
                        <span>{group.brand}</span><small>{group.products.length} {group.products.length === 1 ? "product" : "products"}</small>
                      </div>
                      {suggestionOptions.map((option, index) => {
                        const belongs = option.type === "brand" ? option.brand === group.brand : option.product.brand === group.brand;
                        if (!belongs) return null;
                        const isActive = activeSuggestionIndex === index;
                        return option.type === "brand" ? (
                          <button
                            key={option.key}
                            id={option.id}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            className={`search-suggestion search-suggestion-all${isActive ? " is-active" : ""}`}
                            onMouseDown={(event) => event.preventDefault()}
                            onMouseEnter={() => setActiveSuggestionIndex(index)}
                            onClick={() => selectOption(option)}
                          >
                            View all {option.count} {option.brand} products <span aria-hidden="true">→</span>
                          </button>
                        ) : (
                          <button
                            key={option.key}
                            id={option.id}
                            type="button"
                            role="option"
                            aria-selected={isActive}
                            className={`search-suggestion${isActive ? " is-active" : ""}`}
                            onMouseDown={(event) => event.preventDefault()}
                            onMouseEnter={() => setActiveSuggestionIndex(index)}
                            onClick={() => selectOption(option)}
                          >
                            <img src={assetUrl(option.product.images[0].src)} alt="" />
                            <span className="search-suggestion-info">
                              <strong>{option.product.name}</strong>
                              <small>{option.product.category} · {option.product.specs}</small>
                            </span>
                            <strong className="search-suggestion-price">{formatPrice(option.product.price)}</strong>
                          </button>
                        );
                      })}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="search-suggestions search-suggestions-empty" id="product-search-suggestions" role="status">
                  No matching products
                </div>
              )
            )}
          </form>
          <div className="header-actions">
            <button className="action theme-toggle" type="button" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"} aria-pressed={theme === "dark"} title={theme === "dark" ? "Light mode" : "Dark mode"}>
              <span className="action-icon theme-toggle-icon" aria-hidden="true">{theme === "dark" ? "☀" : "☾"}</span>
              <span className="action-label">{theme === "dark" ? "Light" : "Dark"}</span>
            </button>
            <button className="action" onClick={toggleFavoritesView} aria-label={showFavorites ? "Show all electronics" : "Show favorites"} aria-pressed={showFavorites}><span className="action-icon">{showFavorites ? "♥" : "♡"}</span><span className="action-label">{showFavorites ? "All electronics" : "Favorites"}</span>{favorites.length > 0 && <span className="count">{favorites.length}</span>}</button>
            {user ? (
              <button className="action signin-action" type="button" aria-label="Sign out" onClick={() => { setUser(null); setToast("Signed out"); window.setTimeout(() => setToast(""), 2000); }}>
                <svg className="signin-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.7-3.5 3.2-5.3 7-5.3s6.3 1.8 7 5.3" /></svg>
                <span className="action-label">{user.name.split(" ")[0]}</span>
              </button>
            ) : (
              <button className="action signin-action" type="button" aria-label="Sign in" onClick={() => setSignInOpen(true)}>
                <svg className="signin-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="3.5" /><path d="M5 20c.7-3.5 3.2-5.3 7-5.3s6.3 1.8 7 5.3" /></svg>
                <span className="action-label">Sign in</span>
              </button>
            )}
            <button className="action" onClick={() => setCartOpen(true)} aria-label={`Open cart${cartCount > 0 ? `, ${cartCount} items` : ""}`}><svg className="cart-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.1 10.1a2 2 0 0 0 2 1.6h8.4a2 2 0 0 0 1.9-1.4L21 8H6" /><circle cx="10" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg><span className="action-label">Cart</span>{cartCount > 0 && <span className="count">{cartCount}</span>}</button>
          </div>
        </header>

        <nav
          className="category-navigation"
          aria-label="Shop by category"
          onKeyDown={(event) => {
            if (event.key === "Escape") setOpenCategoryMenu(null);
          }}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setOpenCategoryMenu(null);
          }}
        >
          <div className="category-tabs">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                className={`category-tab${openCategoryMenu === category ? " is-open" : ""}${selectedCategory === category ? " is-current" : ""}`}
                aria-expanded={openCategoryMenu === category}
                aria-controls="category-dropdown-panel"
                onClick={() => setOpenCategoryMenu((current) => current === category ? null : category)}
              >
                {category}
              </button>
            ))}
          </div>
          {openCategoryMenu && (
            <div className="category-menu-panel" id="category-dropdown-panel" role="region" aria-label={`${openCategoryMenu} menu`}>
              <div className="category-menu-bridge" />
              <span className="category-menu-nub" aria-hidden="true" />
              <div className="category-menu-heading">
                <div><span>SHOP BY CATEGORY</span><h3>{openCategoryMenu}</h3></div>
                <small>{openCategoryMenu === "All electronics"
                  ? `${products.length} picks across ${categories.length - 1} categories`
                  : `${products.filter((product) => product.category === openCategoryMenu).length} products`}</small>
              </div>
              {openCategoryMenu === "All electronics" ? (
                <div className="category-menu-grid">
                  {categories.slice(1).map((category) => {
                    const count = products.filter((product) => product.category === category).length;
                    return (
                      <button key={category} className="category-menu-category" type="button" onClick={() => browseCategory(category)}>
                        <span className="category-menu-symbol" aria-hidden="true">{categorySymbols[category]}</span>
                        <span><strong>{category}</strong><small>{count} {count === 1 ? "item" : "items"}</small></span>
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className={`category-menu-products${products.filter((product) => product.category === openCategoryMenu).length === 1 ? " is-single" : ""}`}>
                  {products.filter((product) => product.category === openCategoryMenu).slice(0, 6).map((product, index) => (
                    <a key={product.id} className="category-menu-product" href={productUrl(product.id)}>
                      <span className="category-menu-index">{String(index + 1).padStart(2, "0")}</span>
                      <span><strong>{product.name}</strong><small>{product.brand} · {product.specs}</small></span>
                      <strong className="category-menu-price">{formatPrice(product.price)}</strong>
                    </a>
                  ))}
                </div>
              )}
              <div className="category-menu-footer">
                <button type="button" onClick={() => browseCategory(openCategoryMenu)}>
                  View all {openCategoryMenu === "All electronics" ? "electronics" : openCategoryMenu}<span aria-hidden="true">→</span>
                </button>
              </div>
            </div>
          )}
        </nav>


        {isCheckoutPage ? (
          <CheckoutPage isPage cart={cart} cartTotal={cartTotal} onClose={closeCheckout} onConfirm={() => { closeCheckout(); setCartOpen(false); setCart([]); setToast("Order placed! Thank you for shopping with BuyMart."); window.setTimeout(() => setToast(""), 3500); }} />
        ) : isProductPage ? (
          routeProduct ? (
            <ProductDetailsPage product={routeProduct} onAdd={addToCart} />
          ) : (
            <main className="product-not-found"><div><h1>Product not found</h1><a href={baseUrl}>Back to all electronics</a></div></main>
          )
        ) : (
          <>
            <section
              className="hero"
              aria-label="Featured deals"
              onMouseMove={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                heroDotsRef.current?.setMouse(e.clientX - rect.left, e.clientY - rect.top);
              }}
              onMouseLeave={() => heroDotsRef.current?.clearMouse()}
            >
              <HeroDots ref={heroDotsRef} />
              <div className="hero-glow hero-glow-1" aria-hidden="true" />
              <div className="hero-glow hero-glow-2" aria-hidden="true" />
              <div className="hero-inner">
                <div className="hero-left">
                  <div className="hero-deal-badge"><span aria-hidden="true">⚡</span> YEAR-END TECH BLOWOUT | UP TO 50% OFF</div>
                  <h1 className="hero-headline">
                    Next-Gen Tech.<br />
                    <span className="hero-highlight">Right at Your Doorstep.</span>
                  </h1>
                  <p className="hero-sub">Explore top-tier electronics, smart home gadgets, laptops, smartphones, and audio gear. Certified warranty, fast 2-day delivery, and zero-interest financing.</p>
                  <div className="hero-actions">
                    <button className="hero-btn-primary" onClick={() => document.getElementById("electronics")?.scrollIntoView({ behavior: "smooth" })}>Shop All Deals <span aria-hidden="true">→</span></button>
                    <button className="hero-btn-secondary" onClick={() => { setOpenCategoryMenu("All electronics"); document.querySelector(".category-navigation")?.scrollIntoView({ behavior: "smooth" }); }}>Explore Categories</button>
                  </div>
                  <div className="hero-trust">
                    <span><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.4" fill="none"/><path d="M5 8.5l2 2 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>Free 2-Day Shipping</span>
                    <span className="hero-trust-dot" aria-hidden="true">•</span>
                    <span><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.4" fill="none"/><path d="M5 8.5l2 2 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>1-Year Official Warranty</span>
                    <span className="hero-trust-dot" aria-hidden="true">•</span>
                    <span><svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" stroke="currentColor" strokeWidth="1.4" fill="none"/><path d="M5 8.5l2 2 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>30-Day Easy Returns</span>
                  </div>
                </div>
                <div className="hero-right" aria-hidden="true">
                  <img className="hero-collage" src={heroElectronicsImage} alt="" />
                </div>
              </div>
            </section>
            <main id="electronics">
              <div className="section-head"><div><h2 className="section-title">{showFavorites ? "Your favorites" : "Find your next favorite"}</h2><p className="section-subtitle">{shownProducts.length} electronics picks across {categories.length - 1} categories · Prices in Indian rupees</p></div><select className="sort-select" aria-label="Sort electronics" value={sort} onChange={(event) => setSort(event.target.value)}><option value="featured">Sort: Featured</option><option value="price-low">Price: Low to high</option><option value="price-high">Price: High to low</option><option value="rating">Top rated</option></select></div>
              <div className="shop-layout">
                <div className="filter-mobile-bar">
                  <button
                    type="button"
                    className={`filter-mobile-toggle${showMobileFilters ? " is-open" : ""}`}
                    onClick={() => setShowMobileFilters((v) => !v)}
                    aria-expanded={showMobileFilters}
                    aria-controls="filter-sidebar"
                  >
                    <span className="filter-mobile-toggle-left">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M4 5h16M7 12h10M10 19h4" strokeLinecap="round"/></svg>
                      <span>Filters</span>
                      {hasActiveFilters && <span className="filter-mobile-count">{[filterBrands.length > 0, filterMaxPrice < 180000, filterMinRating > 0].filter(Boolean).length}</span>}
                    </span>
                    <span className="filter-mobile-toggle-caret" aria-hidden="true">{showMobileFilters ? "−" : "+"}</span>
                  </button>
                  {hasActiveFilters && <button type="button" className="filter-mobile-clear" onClick={clearFilters}>Clear all</button>}
                </div>
                <aside id="filter-sidebar" className={`filter-sidebar${showMobileFilters ? " is-mobile-open" : ""}`} aria-label="Filter products">
                  <div className="filter-sidebar-head">
                    <span>Filters</span>
                    {hasActiveFilters && <button className="filter-clear" onClick={clearFilters}>Clear all</button>}
                  </div>

                  <div className="filter-group">
                    <div className="filter-group-title">Price range</div>
                    <div className="filter-price-labels"><span>₹0</span><span>{formatPrice(filterMaxPrice)}</span></div>
                    <input
                      type="range" min={0} max={180000} step={5000}
                      value={filterMaxPrice}
                      onChange={(e) => setFilterMaxPrice(Number(e.target.value))}
                      className="filter-range"
                      aria-label="Maximum price"
                    />
                    <div className="filter-price-presets">
                      {[25000, 50000, 100000, 180000].map((p) => (
                        <button key={p} className={`filter-preset${filterMaxPrice === p ? " is-active" : ""}`} onClick={() => setFilterMaxPrice(p)}>Under {formatPrice(p)}</button>
                      ))}
                    </div>
                  </div>

                  <div className="filter-group">
                    <div className="filter-group-title">Brand</div>
                    <div className="filter-brand-list">
                      {allBrands.map((brand) => (
                        <label key={brand} className="filter-check">
                          <input type="checkbox" checked={filterBrands.includes(brand)} onChange={() => toggleBrand(brand)} />
                          <span>{brand}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="filter-group">
                    <div className="filter-group-title">Min. rating</div>
                    <div className="filter-rating-list">
                      {[0, 4.5, 4.6, 4.7, 4.8].map((r) => (
                        <button key={r} className={`filter-rating-btn${filterMinRating === r ? " is-active" : ""}`} onClick={() => setFilterMinRating(r)}>
                          {r === 0 ? "All ratings" : `★ ${r}+`}
                        </button>
                      ))}
                    </div>
                  </div>
                </aside>

                <div className="shop-right">
                  <div className={`product-grid${paginatedProducts.length === 1 ? " is-single" : ""}`}>
                    {paginatedProducts.length
                      ? paginatedProducts.map((product, index) => <ProductCard key={product.id} index={index} product={product} favorite={favorites.includes(product.id)} onFavorite={toggleFavorite} onAdd={addToCart} />)
                      : <div className="empty-state"><h3>{showFavorites && !favorites.length ? "No favorites just yet" : "No electronics found"}</h3><p>{showFavorites && !favorites.length ? "Tap the heart on an item to save it here." : "Try another search or choose a different category."}</p>{showFavorites && <button className="hero-cta" onClick={() => setShowFavorites(false)}>Browse all electronics</button>}</div>}
                  </div>

                    {totalPages > 1 && (
                      <nav className="pagination" aria-label="Product pagination">
                        <button
                          type="button"
                          className="pagination-btn"
                          disabled={currentPage === 1}
                          onClick={() => {
                            setCurrentPage((p) => Math.max(p - 1, 1));
                            document.getElementById("electronics")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          aria-label="Previous page"
                        >
                          ‹ Prev
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                          <button
                            key={page}
                            type="button"
                            className={`pagination-btn${currentPage === page ? " is-active" : ""}`}
                            onClick={() => {
                              setCurrentPage(page);
                              document.getElementById("electronics")?.scrollIntoView({ behavior: "smooth" });
                            }}
                            aria-current={currentPage === page ? "page" : undefined}
                            aria-label={`Page ${page}`}
                          >
                            {page}
                          </button>
                        ))}
                        <button
                          type="button"
                          className="pagination-btn"
                          disabled={currentPage === totalPages}
                          onClick={() => {
                            setCurrentPage((p) => Math.min(p + 1, totalPages));
                            document.getElementById("electronics")?.scrollIntoView({ behavior: "smooth" });
                          }}
                          aria-label="Next page"
                        >
                          Next ›
                        </button>
                      </nav>
                    )}
                  </div>
                </div>
              </main>
          </>
        )}
        <div id="particle-banner" className="particle-banner" aria-hidden="true">
          <FooterParticles targetId="particle-banner" />
        </div>
        <footer className="footer"><strong>BuyMart</strong><span>Good tech. Better everyday.</span><span>© 2026 BuyMart</span></footer>
      </div>

      {cartOpen && <div className="overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setCartOpen(false); }}><aside className="cart-panel" aria-label="Shopping cart">
        <div className="cart-head"><h2>Your cart <span>({cartCount})</span></h2><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close cart">×</button></div>
        {cart.length
          ? <><div className="cart-items">{cart.map((item) => <div className="cart-item" key={item.id}><ProductIllustration product={item} /><div><h3>{item.name}</h3><p>{formatPrice(item.price)}</p><div className="quantity"><button onClick={() => changeQuantity(item.id, -1)} aria-label={`Remove one ${item.name}`}>−</button><span>{item.quantity}</span><button onClick={() => changeQuantity(item.id, 1)} aria-label={`Add one ${item.name}`}>+</button></div></div><span className="cart-item-total">{formatPrice(item.price * item.quantity)}</span></div>)}</div><div className="cart-total"><div><span>Subtotal</span><span>{formatPrice(cartTotal)}</span></div><p>Shipping and taxes calculated at checkout.</p><SlideToPay amount={cartTotal} onConfirm={() => { setCartOpen(false); openCheckout(); }} /></div></>
          : <p className="empty-cart">Your cart is waiting for something smart.</p>}
      </aside></div>}
      {signInOpen && <SignInModal onClose={() => setSignInOpen(false)} onSignIn={(userData) => { setUser(userData); setSignInOpen(false); setToast(`Welcome, ${userData.name}!`); window.setTimeout(() => setToast(""), 2200); }} />}
      {toast && <div className="toast" role="status">{toast}</div>}
    </>
  );
}

export default App;
