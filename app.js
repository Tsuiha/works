import * as THREE from "three";
import { TrackballControls } from "three/addons/controls/TrackballControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";

function createDummyImage(text, bgColor = "#eaeaea") {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800">
    <rect width="100%" height="100%" fill="${bgColor}"/>
    <text x="50%" y="50%" font-family="sans-serif" font-size="36" fill="#333" text-anchor="middle" dominant-baseline="middle">${text}</text>
  </svg>`;
  return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
}

const UI_TEXT = {
  ja: {
    loading3d: "Loading 3D...",
    loadError3d: "3Dモデルの読み込みに失敗しました",
    dot3dAria: (n) => `3Dモデル ${n} を表示`,
    dotImgAria: (n) => `写真 ${n} を表示`
  },
  en: {
    loading3d: "Loading 3D...",
    loadError3d: "Failed to load 3D model.",
    dot3dAria: (n) => `Show 3D model ${n}`,
    dotImgAria: (n) => `Show photo ${n}`
  }
};

const SITE_DATA = {

  hardware: [
    { //sqop1
      id: "sqop1",
      name: "SQueeze-OP1",
      slides: [
        {
          model: "assets/sqop1/sqop1.glb",
          subtitle: "01 / 3D Shape Preview",
          text: {
			ja:	`SQOP1は3DプリントカスタムシェルとEndgame Gear OP1 8K v2の内部パーツを使用したMODマウスです。
				指の屈伸を妨げない形状で縦方向の操作が行いやすく、スイッチングに適しています。`,
			en:	`SQOP1 is a mod mouse with a 3D-printed custom shell and Endgame Gear OP1 8K v2 internals.
				Shaped for unobstructed finger flexion and effortless vertical control, making it ideal for target switching.`,
          },
          links: [
            { label: "BOOTH（3D files／printed） ↗", url: "https://tsuihajp.booth.pm/items/8790547" },
            { label: "Cults3D（3D files） ↗", url: "https://cults3d.com/ja/dezain-korekushon/TsuihaJP/squeeze-op1" }
          ]
        },
        {
          image: "assets/sqop1/sqop1_rear_dim.webp",
          subtitle: "02 / Rear Side",
          text: {
            ja: `SQOP1はオリジナルデザインのつまみ持ち向け左右非対称マウスです。
				長さ: 86mm / 幅: 59mm / 高さ: 31mm / 重量: 35g`,
            en: `SQOP1 is an asymmetrical fingertip mouse featuring an original shape.
				Length: 86mm / Width: 59mm / Height: 31mm / Weight: 35g`
          },
          links: [
          ]
        },
        {
          image: "assets/sqop1/sqop1_front_dim.webp",
          subtitle: "03 / Front Side",
          text: {
            ja: `SQOP1は薬指と小指を離したグリップスタイルに向いており、薬指で押して小指で引く操作がしやすいです。
				グリップ幅: 53mm / 左ボタン高さ: 24mm / 右ボタン高さ: 21mm`,
            en: `SQOP1 works great with a separated ring-pinky grip, making it easy to push with the ring finger and pull with the pinky.
				Grip Width: 53mm / Left Button Height: 24mm / Right Button Height: 21mm`
          },
          links: [
          ]
        },
        {
          image: "assets/sqop1/sqop1_shell_pic.webp",
          subtitle: "04 / 3D printed parts",
          text: {
            ja: `3DプリントカスタムマウスシェルはBody, Left Button, Right Button, Side Buttonの4パーツから構成されています。
				JLC3DP MJF PA12及びNitro Factory SLS PA12向けに調整された3D filesが用意されています。`,
            en: `The 3D-printed custom mouse shell consists of 4 parts: Body, Left Button, Right Button, and Side Button.
				3D files optimized for JLC3DP MJF PA12 and Nitro Factory SLS PA12 are included.`
          },
          links: [
            { label: "JLC3DP ↗", url: "https://jlc3dp.com/3d-printing-quote" },
            { label: "Nitro Factory ↗", url: "https://shop.nitro-factory.com/products/slsprint-service" }
          ]
        },
        {
          image: "assets/sqop1/sqop1_back_pic.webp",
          subtitle: "05 / assembled ",
          text: {
            ja: ` `,
            en: ` `
          },
          links: [
            { label: "Build Guide ↗", url: "https://github.com/Tsuiha/squeeze-op1/blob/main/SQOP1_BuildGuide.pdf" },
          ]
        },
        {
          image: "assets/sqop1/sqop1_front_pic.webp",
          subtitle: "05 / assembled ",
          text: {
            ja: ` `,
            en: ` `
          },
          links: [
            { label: "Build Guide ↗", url: "https://github.com/Tsuiha/squeeze-op1/blob/main/SQOP1_BuildGuide.pdf" },
          ]
        },
        {
          image: "assets/sqop1/sqop1_rear_pic.webp",
          subtitle: "05 / assembled ",
          text: {
            ja: ` `,
            en: ` `
          },
          links: [
            { label: "Build Guide ↗", url: "https://github.com/Tsuiha/squeeze-op1/blob/main/SQOP1_BuildGuide.pdf" },
          ]
        },
      ]
    }, //sqop1
    { //stop1
      id: "stop1", // ※この id が URLハッシュ (#hardware/hw-01) に使われます
      name: "STroke-OP1",
      slides: [
        {
          model: "assets/stop1/stop1.glb",
          subtitle: "01 / 3D Shape Preview",
          text: {
			ja:	`STOP1は3DプリントカスタムシェルとEndgame Gear OP1 8K v2の内部パーツを使用したMODマウスです。
				手首や腕と連動させた指先での動作が行いやすく、トラッキングに適しています。`,
			en:	`STOP1 is a mod mouse with a 3D-printed custom shell and Endgame Gear OP1 8K v2 internals.
				Well-suited for coordinating finger control with arm and wrist movements, making it ideal for tracking.`,
          },
          links: [
            { label: "BOOTH（3D files／printed） ↗", url: "https://tsuihajp.booth.pm/items/9373051" },
            { label: "Cults3D（3D files） ↗", url: "https://cults3d.com/ja/dezain-korekushon/TsuihaJP/stroke-op1" }
          ]
        },
        {
          image: "assets/stop1/stop1_rear_dim.webp",
          subtitle: "02 / Rear Side",
          text: {
            ja: `STOP1は薬指と小指を寄せたグリップスタイルに向いており、5本の指でバランスよく保持しやすいデザインです。
				長さ: 88mm / 幅: 63mm / 高さ: 34mm / 重量: 35g`,
            en: `STOP1 works great with a stacked ring-pinky grip, offering a well-balanced hold across all five fingers.
				Length: 88mm / Width: 63mm / Height: 34mm / Weight: 35g`
          },
          links: [
          ]
        },
        {
          image: "assets/stop1/stop1_front_dim.webp",
          subtitle: "03 / Front Side",
          text: {
            ja: `STOP1はKinzuに影響を受け設計された形状のつまみ持ち向け左右対称マウスです。
				グリップ幅: 55mm / ボタン高さ: 22mm`,
            en: `STOP1 is a symmetrical fingertip mouse inspired by the Kinzu shape.
				Grip Width: 55mm / Button Height: 22mm`
          },
          links: [
          ]
        },
        {
          image: "assets/stop1/stop1_shell_pic.webp",
          subtitle: "04 / 3D printed parts",
          text: {
            ja: `3DプリントカスタムマウスシェルはBody, Left Button, Right Button, Side Buttonの4パーツから構成されています。
				JLC3DP MJF PA12及びNitro Factory SLS PA12向けに調整された3D filesが用意されています。`,
            en: `The 3D-printed custom mouse shell consists of 4 parts: Body, Left Button, Right Button, and Side Button.
				3D files optimized for JLC3DP MJF PA12 and Nitro Factory SLS PA12 are included.`
          },
          links: [
            { label: "JLC3DP ↗", url: "https://jlc3dp.com/3d-printing-quote" },
            { label: "Nitro Factory ↗", url: "https://shop.nitro-factory.com/products/slsprint-service" }
          ]
        },
        {
          image: "assets/stop1/stop1_back_pic.webp",
          subtitle: "05 / assembled ",
          text: {
            ja: ` `,
            en: ` `
          },
          links: [
            { label: "Build Guide ↗", url: "https://github.com/Tsuiha/stroke-op1/blob/main/STOP1_BuildGuide.md" },
          ]
        },
        {
          image: "assets/stop1/stop1_front_pic.webp",
          subtitle: "05 / assembled ",
          text: {
            ja: ` `,
            en: ` `
          },
          links: [
            { label: "Build Guide ↗", url: "https://github.com/Tsuiha/stroke-op1/blob/main/STOP1_BuildGuide.md" },
          ]
        },
        {
          image: "assets/stop1/stop1_rear_pic.webp",
          subtitle: "05 / assembled ",
          text: {
            ja: ` `,
            en: ` `
          },
          links: [
            { label: "Build Guide ↗", url: "https://github.com/Tsuiha/stroke-op1/blob/main/STOP1_BuildGuide.md" },
          ]
        },
      ]
    }, //stop1
  ],

  software: [
    {
      id: "qmagk_conf",
      name: "QMAGK CONFIGLATOR",
      slides: [
        {
          image: "assets/qmagk_conf/qmagk_conf_1.webp",
          subtitle: "01 / setting",
          text: {
            ja: `Vial-QMKネイティブの独自カスタムマトリクスを使用した自作磁気キーボード用設定アプリです。
				AP, RP, RT, SOCDの設定とプロファイルレスの磁気スイッチキャリブレーション機能を搭載`,
            en: `A configurator app for DIY magnetic keyboards built on a Vial-QMK native custom matrix.
				Supports AP, RP, RT, and SOCD configuration along with profile-less magnetic switch calibration.`,
          },
          links: [
            { label: "Link ↗", url: "https://tsuiha.github.io/qmagk_configlator/" }
          ]
        },
        {
          image: "assets/qmagk_conf/qmagk_conf_2.webp",
          subtitle: "02 / monitor",
          text: {
            ja: "任意のキーの押し込み量、検出磁束密度、ADC読み取り値をリアルタイムモニターできます。",
            en: "Monitor key travel, detected magnetic flux density, and ADC readings for any key in real time."
          },
          links: [
            { label: "Link ↗", url: "https://tsuiha.github.io/qmagk_configlator/" }
          ]
        },
        {
          image: "assets/qmagk_conf/qmagk_conf_3.webp",
          subtitle: "02 / profile",
          text: {
            ja: "キャリブレーションにより生成されたスイッチプロファイルから磁束密度カーブを確認できます。",
            en: "View the magnetic flux density curve from the switch profile generated by calibration."
          },
          links: [
            { label: "Link ↗", url: "https://tsuiha.github.io/qmagk_configlator/" }
          ]
        },
      ]
    },
    {
      id: "fov_sensi_calc",
      name: "FPS視野角と感度計算機",
      slides: [
        {
          image: "assets/fov_sensi_calc/fov_sensi_calc_1.webp",
          subtitle: "01 / calculator",
          text: {
            ja: "FPSの視野角や感度を相互に確認・変換できる統合ツールです。",
            en: "An all-in-one web tool for checking and converting FPS FOV and sensitivity."
          },
          links: [
            { label: "Link ↗", url: "https://tsuiha.github.io/fps-fov-sensi-calculator/" }
          ]
        },
        {
          image: "assets/fov_sensi_calc/fov_sensi_calc_2.webp",
          subtitle: "02 / valorant",
          text: {
            ja: "valorantoの感度一覧とか",
            en: "for valorant"
          },
          links: [
            { label: "Link ↗", url: "https://tsuiha.github.io/fps-fov-sensi-calculator/" }
          ]
        },
      ]
    },
  ],

  inuse: [
    {
      id: "in-01",
      name: "Setup",
      slides: [
        {
          image: createDummyImage("Inuse", "#ececec"),
          subtitle: "01 / Main Workstation",
          text: {
            ja: "",
            en: ""
          },
          links: []
        },
      ]
    }
  ]
};

function getInitialLang() {
  try {
    const saved = localStorage.getItem("site_lang");
    if (saved === "ja" || saved === "en") return saved;
  } catch (_) {

  }
  const browserLang = (navigator.language || "").toLowerCase();
  return browserLang.startsWith("ja") ? "ja" : "en";
}

const state = {
  lang: getInitialLang(),
  category: "hardware",
  productIndex: 0,
  slideIndex: 0,
  isWheelLocked: false,
  touchStartX: 0,
  touchStartY: 0
};

const preloadedImages = new Set();

function t(field) {
  if (!field) return "";
  const raw = typeof field === "string"
    ? field
    : (field[state.lang] ?? field.en ?? field.ja ?? "");
  return raw.replace(/^[ \t]+/gm, "").trim();
}

function getUiText() {
  return UI_TEXT[state.lang] || UI_TEXT.en;
}

const navButtons      = document.querySelectorAll(".nav-btn");
const siteLogo        = document.getElementById("site-logo");
const galleryView     = document.getElementById("gallery-view");
const contactView     = document.getElementById("contact-view");
const productListEl   = document.getElementById("product-list");
const viewerWrapper   = document.getElementById("viewer-wrapper");
const slideImageEl    = document.getElementById("slide-image");
const modelStageEl    = document.getElementById("slide-model-stage");
const modelLoadingEl  = document.getElementById("model-loading");
const modelResetBtn   = document.getElementById("model-reset-btn");
const modelZoomBarEl  = document.getElementById("model-zoom-bar");
const zoomSliderEl    = document.getElementById("zoom-slider");
const zoomOutBtn      = document.getElementById("zoom-out-btn");
const zoomInBtn       = document.getElementById("zoom-in-btn");
const zoomValueEl     = document.getElementById("zoom-value");
const slideDotsEl     = document.getElementById("slide-dots");
const slideStatusEl   = document.getElementById("slide-status");
const captionSubEl    = document.getElementById("caption-subtitle");
const captionTextEl   = document.getElementById("caption-text");
const captionLinksEl  = document.getElementById("caption-links");
const prevBtn         = document.getElementById("prev-btn");
const nextBtn         = document.getElementById("next-btn");

const lightboxEl      = document.getElementById("lightbox");
const lightboxImageEl = document.getElementById("lightbox-image");
const lightboxCapEl   = document.getElementById("lightbox-caption");
const lightboxCloseEl = document.getElementById("lightbox-close");

function setupLangToggleButton() {
  let btn = document.getElementById("lang-toggle");
  if (!btn) {
    btn = document.createElement("button");
    btn.id = "lang-toggle";
    btn.type = "button";
    btn.className = "lang-toggle-btn";
    btn.setAttribute("aria-label", "Switch language (JP / EN)");
    btn.innerHTML =
      `<span class="lang-opt" data-lang="ja">JP</span>` +
      `<span class="lang-sep">/</span>` +
      `<span class="lang-opt" data-lang="en">EN</span>`;

    const navList = document.querySelector(".nav-list");
    if (navList) {
      const li = document.createElement("li");
      li.className = "nav-lang-item";
      li.appendChild(btn);
      navList.appendChild(li);
    } else {
      const header = document.querySelector(".site-header");
      if (header) header.appendChild(btn);
    }
  }
  return btn;
}

const langToggleBtn = setupLangToggleButton();

class FreeOrbitViewer {
  constructor(containerEl, loadingEl, onZoomChange) {
    this.container = containerEl;
    this.loadingEl = loadingEl;
    this.onZoomChange = onZoomChange;
    this.initialized = false;
    this.active = false;
    this.rafId = null;
    this.currentUrl = null;
    this.currentObject = null;
    this.loadToken = 0;
    this.modelCache = new Map();

    this.minZoom = 50;
    this.maxZoom = 250;
    this.zoomPercent = 100;
    this.baseDistance = 2.6;
    this.defaultCameraPos = new THREE.Vector3(1.69, 1.17, 1.87);

    this.pinchStartDist = 0;
    this.pinchStartZoom = 100;

	this.baseRotateSpeed = -0.25;
	this.hyperRotateSpeed = -430.0;
	this.autoRotateSpeed = this.rollRotateSpeed();

	this.isInteracting = false;
	this.resumeTimer = null;
	this.lastFrameTime = 0;
  }

rollRotateSpeed() {
  const isHyper = Math.random() < 0.01;
  return isHyper ? this.hyperRotateSpeed : this.baseRotateSpeed;
}

  init() {
    if (this.initialized) return;
    this.initialized = true;

    this.scene = new THREE.Scene();

    const width = this.container.clientWidth || 800;
    const height = this.container.clientHeight || 500;

    this.camera = new THREE.PerspectiveCamera(40, width / height, 0.01, 200);
    this.camera.position.copy(this.defaultCameraPos);

    this.renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setSize(width, height);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    this.container.appendChild(this.renderer.domElement);

    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.1);
    keyLight.position.set(4, 6, 5);
    this.scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffffff, 0.65);
    fillLight.position.set(-4, -5, -3);
    this.scene.add(fillLight);

    this.controls = new TrackballControls(this.camera, this.renderer.domElement);
    this.controls.rotateSpeed = 2.6;
    this.controls.panSpeed = 0.8;
    this.controls.noZoom = true;
    this.controls.staticMoving = false;
    this.controls.dynamicDampingFactor = 0.14;

    this.controls.addEventListener("start", () => {
      this.isInteracting = true;
      clearTimeout(this.resumeTimer);
    });
    this.controls.addEventListener("end", () => {
      clearTimeout(this.resumeTimer);

	this.resumeTimer = setTimeout(() => {
	  this.autoRotateSpeed = this.rollRotateSpeed();
	  this.isInteracting = false;
	}, 1500);
    });

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("https://www.gstatic.com/draco/versioned/decoders/1.5.7/");
    this.loader = new GLTFLoader();
    this.loader.setDRACOLoader(dracoLoader);

    this.renderer.domElement.addEventListener("dblclick", () => this.resetView());

    this.renderer.domElement.addEventListener("touchstart", (e) => {
      if (e.touches.length === 2) {
        this.pinchStartDist = this.getTouchDistance(e.touches);
        this.pinchStartZoom = this.zoomPercent;
      }
    }, { passive: true });

    this.renderer.domElement.addEventListener("touchmove", (e) => {
      if (e.touches.length === 2 && this.pinchStartDist > 0) {
        const currentDist = this.getTouchDistance(e.touches);
        const ratio = currentDist / this.pinchStartDist;
        this.setZoomPercent(this.pinchStartZoom * ratio);
      }
    }, { passive: true });

    this.renderer.domElement.addEventListener("touchend", (e) => {
      if (e.touches.length < 2) {
        this.pinchStartDist = 0;
      }
    }, { passive: true });

    this.resizeObserver = new ResizeObserver(() => this.resize());
    this.resizeObserver.observe(this.container);
  }

  getTouchDistance(touches) {
    const dx = touches[0].clientX - touches[1].clientX;
    const dy = touches[0].clientY - touches[1].clientY;
    return Math.hypot(dx, dy);
  }

  resize() {
    if (!this.initialized) return;
    const width = this.container.clientWidth;
    const height = this.container.clientHeight;
    if (width <= 0 || height <= 0) return;

    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(width, height);
    this.controls.handleResize();
  }

  fitModelToView(object) {
    const box = new THREE.Box3().setFromObject(object);
    const size = box.getSize(new THREE.Vector3());
    const center = box.getCenter(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z) || 1;

    const scale = 1.6 / maxDim;
    object.scale.setScalar(scale);
    object.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

    this.baseDistance = 2.6;
    const dir = new THREE.Vector3(0.65, 0.45, 0.72).normalize();
    this.defaultCameraPos.copy(dir.multiplyScalar(this.baseDistance));
    this.resetView();
  }

  setZoomPercent(percent) {
    const clamped = Math.round(Math.min(this.maxZoom, Math.max(this.minZoom, percent)));
    this.zoomPercent = clamped;

    if (this.initialized) {
      const targetDistance = this.baseDistance / (clamped / 100);
      const offset = new THREE.Vector3().subVectors(this.camera.position, this.controls.target);
      if (offset.lengthSq() < 1e-6) {
        offset.copy(this.defaultCameraPos);
      }
      offset.setLength(targetDistance);
      this.camera.position.copy(this.controls.target).add(offset);
      this.controls.update();
    }

    if (this.onZoomChange) {
      this.onZoomChange(this.zoomPercent);
    }
  }

  adjustZoom(deltaPercent) {
    this.setZoomPercent(this.zoomPercent + deltaPercent);
  }

  resetView() {
    if (!this.initialized) return;
    clearTimeout(this.resumeTimer);
    this.isInteracting = false;

    if (this.currentObject) {
      this.currentObject.rotation.set(0, 0, 0);
    }

    this.camera.position.copy(this.defaultCameraPos);
    this.camera.up.set(0, 1, 0);
    this.controls.target.set(0, 0, 0);
    this.controls.update();
    this.zoomPercent = 100;
    if (this.onZoomChange) {
      this.onZoomChange(100);
    }
  }

  showModel(url) {
    this.init();
    this.active = true;
    this.resize();
    this.startLoop();

    if (this.currentUrl === url && this.currentObject) {
      return;
    }

    this.currentUrl = url;
    const token = ++this.loadToken;

    if (this.currentObject) {
      this.scene.remove(this.currentObject);
      this.currentObject = null;
    }

    if (this.modelCache.has(url)) {
      const cached = this.modelCache.get(url);
      this.currentObject = cached;
      this.scene.add(cached);
      this.resetView();
      this.loadingEl.hidden = true;
      return;
    }

    this.loadingEl.textContent = getUiText().loading3d;
    this.loadingEl.hidden = false;

    this.loader.load(
      url,
      (gltf) => {
        if (token !== this.loadToken) return;
        const root = new THREE.Group();
        root.add(gltf.scene);
        this.fitModelToView(root);

        const pivot = new THREE.Group();
        pivot.add(root);

        this.modelCache.set(url, pivot);
        this.currentObject = pivot;
        this.scene.add(pivot);
        this.loadingEl.hidden = true;
      },
      undefined,
      (err) => {
        if (token !== this.loadToken) return;
        console.error("Failed to load 3D model:", err);
        this.loadingEl.textContent = getUiText().loadError3d;
        this.loadingEl.hidden = false;
      }
    );
  }

  hide() {
    this.active = false;
    clearTimeout(this.resumeTimer);
    this.isInteracting = false;
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  startLoop() {
    if (this.rafId !== null) return;
    this.lastFrameTime = performance.now();
    const animate = (now) => {
      if (!this.active) {
        this.rafId = null;
        return;
      }
      this.rafId = requestAnimationFrame(animate);

      const delta = Math.min((now - this.lastFrameTime) / 1000, 0.1);
      this.lastFrameTime = now;

      if (this.currentObject && !this.isInteracting) {
        this.currentObject.rotation.y += delta * this.autoRotateSpeed;
      }

      this.controls.update();
      this.renderer.render(this.scene, this.camera);
    };
    this.rafId = requestAnimationFrame(animate);
  }
}

function syncZoomUI(percent) {
  zoomSliderEl.value = String(percent);
  zoomValueEl.textContent = `${percent}%`;
}

const orbitViewer = new FreeOrbitViewer(modelStageEl, modelLoadingEl, syncZoomUI);

function getCurrentSlide() {
  const products = SITE_DATA[state.category];
  if (!products || !products[state.productIndex]) return null;
  return products[state.productIndex].slides[state.slideIndex] || null;
}

function isCurrentSlide3D() {
  const slide = getCurrentSlide();
  return Boolean(slide && slide.model);
}

function preloadProductImages(product) {
  if (!product || !product.slides) return;
  product.slides.forEach((slide) => {
    if (slide.image && !preloadedImages.has(slide.image)) {
      const img = new Image();
      img.src = slide.image;
      preloadedImages.add(slide.image);
    }
  });
}

function syncHash(replace = false) {
  let targetHash = "#contact";
  if (state.category !== "contact") {
    const product = SITE_DATA[state.category]?.[state.productIndex];
    targetHash = product ? `#${state.category}/${product.id}` : `#${state.category}`;
  }

  if (location.hash === targetHash) return;

  if (replace) {
    history.replaceState(null, "", targetHash);
  } else {
    history.pushState(null, "", targetHash);
  }
}

function applyStateFromHash() {
  const rawHash = location.hash.replace(/^#/, "");
  const [cat, prodId] = rawHash.split("/");

  if (cat === "contact") {
    switchCategory("contact", { updateHash: false });
    return;
  }

  const validCategory = SITE_DATA[cat] ? cat : "hardware";
  const products = SITE_DATA[validCategory];
  let targetIndex = 0;

  if (prodId && products) {
    const foundIndex = products.findIndex((p) => p.id === prodId);
    if (foundIndex !== -1) targetIndex = foundIndex;
  }

  switchCategory(validCategory, { productIndex: targetIndex, updateHash: false });
}

function updateLangUI() {
  document.documentElement.lang = state.lang;

  if (langToggleBtn) {
    langToggleBtn.querySelectorAll(".lang-opt").forEach((opt) => {
      opt.classList.toggle("is-active", opt.dataset.lang === state.lang);
    });
  }
}

function setLang(newLang) {
  if (newLang !== "ja" && newLang !== "en") return;
  state.lang = newLang;

  try {
    localStorage.setItem("site_lang", newLang);
  } catch (_) {

  }

  updateLangUI();

  if (state.category !== "contact") {
    renderSidebar();
    updateSidebarHighlight();
    renderSlideText();
  }
}

function switchCategory(newCategory, { productIndex = 0, updateHash = true } = {}) {
  state.category = newCategory;
  state.productIndex = productIndex;
  state.slideIndex = 0;

  navButtons.forEach((btn) => {
    const isActive = btn.dataset.category === newCategory;
    btn.classList.toggle("is-active", isActive);
    if (isActive) {
      btn.setAttribute("aria-current", "page");
    } else {
      btn.removeAttribute("aria-current");
    }
  });

  const isContact = newCategory === "contact";
  galleryView.hidden = isContact;
  contactView.hidden = !isContact;

  if (isContact) {
    orbitViewer.hide();
  } else {
    renderSidebar();
    selectProduct(productIndex, { updateHash: false });
  }

  if (updateHash) {
    syncHash(false);
  }
}

function renderSidebar() {
  const products = SITE_DATA[state.category] || [];
  productListEl.innerHTML = "";

  const fragment = document.createDocumentFragment();
  products.forEach((product, index) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "product-btn";
    btn.dataset.index = index;
    btn.textContent = t(product.name);

    li.appendChild(btn);
    fragment.appendChild(li);
  });

  productListEl.appendChild(fragment);
}

function selectProduct(index, { updateHash = true } = {}) {
  const products = SITE_DATA[state.category];
  if (!products || !products[index]) return;

  state.productIndex = index;
  state.slideIndex = 0;

  updateSidebarHighlight();
  preloadProductImages(products[index]);
  renderSlide();

  if (updateHash) {
    syncHash(false);
  }
}

function updateSidebarHighlight() {
  const buttons = productListEl.querySelectorAll(".product-btn");
  buttons.forEach((btn, index) => {
    const isActive = index === state.productIndex;
    btn.classList.toggle("is-active", isActive);
    if (isActive) {
      btn.setAttribute("aria-current", "true");
      btn.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
    } else {
      btn.removeAttribute("aria-current");
    }
  });
}

function renderSlideText() {
  const products = SITE_DATA[state.category];
  if (!products || products.length === 0) return;

  const currentProduct = products[state.productIndex];
  const slides = currentProduct.slides;
  const currentSlide = slides[state.slideIndex];
  if (!currentSlide) return;

  const prodName = t(currentProduct.name);
  const subText = t(currentSlide.subtitle);

  captionSubEl.textContent = subText;
  captionSubEl.hidden = !subText;
  captionTextEl.textContent = t(currentSlide.text);

  if (!currentSlide.model) {
    slideImageEl.alt = `${prodName} - ${subText}`;
    if (lightboxEl.open) {
      updateLightboxContent(currentProduct, currentSlide);
    }
  }

  captionLinksEl.innerHTML = "";
  if (currentSlide.links && currentSlide.links.length > 0) {
    currentSlide.links.forEach((linkInfo) => {
      const a = document.createElement("a");
      a.className = "caption-link-btn";
      a.href = linkInfo.url;
      a.textContent = t(linkInfo.label);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      captionLinksEl.appendChild(a);
    });
  }

  renderSlideDots(slides);
}

function renderSlide() {
  const products = SITE_DATA[state.category];
  if (!products || products.length === 0) return;

  const currentProduct = products[state.productIndex];
  const slides = currentProduct.slides;
  const currentSlide = slides[state.slideIndex];
  const is3D = Boolean(currentSlide.model);

  viewerWrapper.classList.toggle("is-3d-active", is3D);
  viewerWrapper.classList.toggle("has-no-dots", slides.length <= 1);

  if (is3D) {
    slideImageEl.hidden = true;
    modelStageEl.hidden = false;
    orbitViewer.showModel(currentSlide.model);

    if (lightboxEl.open) {
      lightboxEl.close();
    }
  } else {
    orbitViewer.hide();
    modelStageEl.hidden = true;
    slideImageEl.hidden = false;

    slideImageEl.classList.remove("is-fading");
    void slideImageEl.offsetWidth;
    slideImageEl.src = currentSlide.image;
    slideImageEl.classList.add("is-fading");
  }

  slideStatusEl.textContent = is3D
    ? `${state.slideIndex + 1} / ${slides.length} · 3D`
    : `${state.slideIndex + 1} / ${slides.length}`;

  renderSlideText();

  const hasMultiple = slides.length > 1;
  prevBtn.hidden = !hasMultiple;
  nextBtn.hidden = !hasMultiple;
}

function renderSlideDots(slides) {
  if (slides.length <= 1) {
    slideDotsEl.hidden = true;
    slideDotsEl.innerHTML = "";
    return;
  }

  const ui = getUiText();
  slideDotsEl.hidden = false;
  slideDotsEl.innerHTML = "";
  const fragment = document.createDocumentFragment();

  slides.forEach((slide, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = slide.model ? "slide-dot is-3d-dot" : "slide-dot";
    dot.dataset.slideIndex = i;
    dot.setAttribute("aria-label", slide.model ? ui.dot3dAria(i + 1) : ui.dotImgAria(i + 1));

    if (i === state.slideIndex) {
      dot.classList.add("is-active");
      dot.setAttribute("aria-current", "true");
    }
    fragment.appendChild(dot);
  });
  slideDotsEl.appendChild(fragment);
}

function stepSlide(direction) {
  const products = SITE_DATA[state.category];
  if (!products || products.length === 0) return;

  const slides = products[state.productIndex].slides;
  const total = slides.length;
  if (total <= 1) return;

  state.slideIndex = (state.slideIndex + direction + total) % total;
  renderSlide();
}

function updateLightboxContent(product, slide) {
  const prodName = t(product.name);
  const subText = t(slide.subtitle);
  lightboxImageEl.src = slide.image;
  lightboxImageEl.alt = `${prodName} - ${subText}`;
  lightboxCapEl.textContent = `${prodName}  —  ${subText}`;
}

if (langToggleBtn) {
  langToggleBtn.addEventListener("click", () => {
    setLang(state.lang === "ja" ? "en" : "ja");
  });
}

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    switchCategory(btn.dataset.category);
  });
});

siteLogo.addEventListener("click", (e) => {
  e.preventDefault();
  switchCategory("hardware");
});

productListEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".product-btn");
  if (!btn) return;
  const index = Number(btn.dataset.index);
  if (!Number.isNaN(index)) {
    selectProduct(index);
  }
});

slideDotsEl.addEventListener("click", (e) => {
  const dot = e.target.closest(".slide-dot");
  if (!dot) return;
  const targetIndex = Number(dot.dataset.slideIndex);
  if (!Number.isNaN(targetIndex) && targetIndex !== state.slideIndex) {
    state.slideIndex = targetIndex;
    renderSlide();
  }
});

prevBtn.addEventListener("click", () => stepSlide(-1));
nextBtn.addEventListener("click", () => stepSlide(1));

[modelResetBtn, modelZoomBarEl].forEach((el) => {
  ["pointerdown", "mousedown", "touchstart", "dblclick"].forEach((evt) => {
    el.addEventListener(evt, (e) => e.stopPropagation());
  });
});

modelResetBtn.addEventListener("click", () => orbitViewer.resetView());

zoomSliderEl.addEventListener("input", (e) => {
  orbitViewer.setZoomPercent(Number(e.target.value));
});
zoomOutBtn.addEventListener("click", () => orbitViewer.adjustZoom(-15));
zoomInBtn.addEventListener("click", () => orbitViewer.adjustZoom(15));

modelZoomBarEl.addEventListener("wheel", (e) => {
  e.preventDefault();
  e.stopPropagation();
  const step = e.deltaY < 0 ? 10 : -10;
  orbitViewer.adjustZoom(step);
}, { passive: false });

slideImageEl.addEventListener("click", () => {
  if (isCurrentSlide3D()) return;
  const products = SITE_DATA[state.category];
  if (!products || !products[state.productIndex]) return;
  const currentProduct = products[state.productIndex];
  const currentSlide = currentProduct.slides[state.slideIndex];

  updateLightboxContent(currentProduct, currentSlide);
  lightboxEl.showModal();
});

lightboxCloseEl.addEventListener("click", () => lightboxEl.close());
lightboxEl.addEventListener("click", (e) => {
  if (e.target === lightboxEl) {
    lightboxEl.close();
  }
});

viewerWrapper.addEventListener("wheel", (e) => {
  e.preventDefault();

  if (isCurrentSlide3D() && (e.ctrlKey || e.shiftKey)) {
    const step = e.deltaY < 0 ? 10 : -10;
    orbitViewer.adjustZoom(step);
    return;
  }

  if (state.isWheelLocked) return;

  const delta = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
  if (Math.abs(delta) < 10) return;

  state.isWheelLocked = true;
  setTimeout(() => {
    state.isWheelLocked = false;
  }, 250);

  stepSlide(delta > 0 ? 1 : -1);
}, { passive: false });

viewerWrapper.addEventListener("touchstart", (e) => {
  if (isCurrentSlide3D() || e.touches.length !== 1) return;
  state.touchStartX = e.touches[0].clientX;
  state.touchStartY = e.touches[0].clientY;
}, { passive: true });

viewerWrapper.addEventListener("touchend", (e) => {
  if (isCurrentSlide3D() || e.changedTouches.length !== 1) return;
  const diffX = e.changedTouches[0].clientX - state.touchStartX;
  const diffY = e.changedTouches[0].clientY - state.touchStartY;

  if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
    stepSlide(diffX < 0 ? 1 : -1);
  }
}, { passive: true });

window.addEventListener("keydown", (e) => {
  if (state.category === "contact") return;

  if (e.key === "ArrowRight") {
    stepSlide(1);
  } else if (e.key === "ArrowLeft") {
    stepSlide(-1);
  } else if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !lightboxEl.open) {
    const products = SITE_DATA[state.category];
    if (!products || products.length <= 1) return;
    const dir = e.key === "ArrowDown" ? 1 : -1;
    const nextIndex = (state.productIndex + dir + products.length) % products.length;
    selectProduct(nextIndex);
  }
});

window.addEventListener("hashchange", applyStateFromHash);

updateLangUI();
applyStateFromHash();
syncHash(true);
