
import { useState, useEffect } from "react";
import {
  Droplets,
  Menu,
  X,
  ArrowRight,
  ShieldCheck,
  MapPin,
  FlaskConical,
  BookOpen,
  AlertTriangle,
  Waves,
  Heart,
  ChevronRight,
  Phone,
  Mail,
  Leaf,
  ExternalLink,
  ImagePlus,
  Trash2,
} from "lucide-react";

const awarenessCards = [
  {
    icon: Droplets,
    title: "Safe Drinking Water",
    description:
      "Learn how to identify potential water quality problems and protect your family.",
    color: "bg-sky-100 text-sky-700",
  },
  {
    icon: ShieldCheck,
    title: "Waterborne Diseases",
    description:
      "Understand common waterborne diseases and the importance of safe drinking water.",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: Leaf,
    title: "Water Conservation",
    description:
      "Discover simple ways to save water and protect our natural resources.",
    color: "bg-amber-100 text-amber-700",
  },
];

function App() {
  const [selectedGroundwaterArea, setSelectedGroundwaterArea] = useState("");
  const [groundwaterResult, setGroundwaterResult] = useState(null);

const groundwaterData = {
  Gajuwaka: {
    stage: 64.54,
    category: "Safe",
    available: 1.78,
    resource: 5.57,
    extracted: 3.59,
  },
  Anandapuram: {
    stage: 31.84,
    category: "Safe",
    available: 18.15,
    resource: 28.93,
    extracted: 9.21,
  },
  Bheemunipatnam: {
    stage: 56.92,
    category: "Safe",
    available: 10.16,
    resource: 25.10,
    extracted: 14.29,
  },
  Padmanabham: {
    stage: 35.28,
    category: "Safe",
    available: 17.05,
    resource: 29.43,
    extracted: 10.38,
  },
  Pendurthi: {
    stage: 49.89,
    category: "Safe",
    available: 1.70,
    resource: 5.05,
    extracted: 2.52,
  },
};
  const [menuOpen, setMenuOpen] = useState(false);
  // SCAN HISTORY
const [scanHistory, setScanHistory] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("aquasafeHistory")) || [];
  } catch {
    return [];
  }
});

// Save history whenever it changes
useEffect(() => {
  localStorage.setItem("aquasafeHistory", JSON.stringify(scanHistory));
}, [scanHistory]);
  // DAILY HOUSEHOLD WATER MANAGEMENT
const [waterUsage, setWaterUsage] = useState({
  drinking: 0,
  cooking: 0,
  bathing: 0,
  washing: 0,
  cleaning: 0,
  other: 0,
});

const [dailyTarget, setDailyTarget] = useState(500);

const bucketSize = 15;

const totalBuckets = Object.values(waterUsage).reduce(
  (total, value) => total + Number(value),
  0
);

const totalLitres = totalBuckets * bucketSize;

const remainingLitres = Math.max(0, dailyTarget - totalLitres);

const excessLitres = Math.max(0, totalLitres - dailyTarget);

  // WATER QUALITY CHECKER
  const [readings, setReadings] = useState({
    ph: "",
    tds: "",
    turbidity: "",
    ecoli: "no",
  });

  const [analysis, setAnalysis] = useState(null);
  const [supplierCategory, setSupplierCategory] = useState("drinking");
  const [selectedSupplierLocation, setSelectedSupplierLocation] =
  useState("");
  const [supplierSearch, setSupplierSearch] = useState("");
  const supplierLocations = [
  "Gajuwaka",
  "Madhurawada",
  "MVP Colony",
  "Seethammadhara",
  "Duvvada",
  "Kurmannapalem",
  "Vadlapudi",
  "Agnampudi",
  "Dwaraka Nagar",
  "Daba Gardens",
  "Gopalapatnam",
  "Kancharapalem",
  "Sheelanagar",
  "Sagar Nagar",
  "All Visakhapatnam",
];
  
const suppliers = [
  // DRINKING WATER SUPPLIERS
  {
    id: 1,
    name: "Ganga Bhavani Water Plant",
    category: "drinking",
    service: "Packaged Drinking Water",
    price: 299,
    unit: "Contact for price",
    location: "Kancharapalem",
    address: "36-92-248/1, Sri Srinivasa Nagar, Bharma Camp, Visakhapatnam - 530008",
    phone: "9963357353",
  },
  {
    id: 2,
    name: "OK Packaged Drinking Water",
    category: "drinking",
    service: "Packaged Drinking Water",
    price: 199,
    unit: "Contact for price",
    location: "Sheelanagar",
    address: "LIG 54, BHPV Post, Sheelanagar, Visakhapatnam - 530003",
    phone: "8916464858",
  },
  {
    id: 3,
    name: "Sairam Drinking Water Suppliers",
    category: "drinking",
    service: "Drinking Water Supply",
    price: 249,
    unit: "Contact for price",
    location: "Madhurawada",
    address: "Plot 45, Bhaskar Reddy Layout, Madhurawada, Visakhapatnam - 530048",
    phone: "9440334058",
  },
  {
    id: 4,
    name: "Parini Water Supplier",
    category: "drinking",
    service: "Mineral Water Supply",
    price: 149,
    unit: "Contact for price",
    location: "Sagar Nagar",
    address: "Gudla Vani Palem, Sagar Nagar, Visakhapatnam - 530002",
    phone: "9440512356",
  },
  {
    id: 5,
    name: "KRB Water Supplier",
    category: "drinking",
    service: "Drinking Water and Tankers",
    price: 340,
    unit: "Contact for price",
    location: "Gajuwaka",
    address: "Gajuwaka, Visakhapatnam - 530026",
    phone: "9533882034",
  },
  {
    id: 6,
    name: "Residential Water Suppliers",
    category: "drinking",
    service: "Residential Water Supply",
    price: 130,
    unit: "Contact for price",
    location: "Seethammadhara",
    address: "55-10-36, MMTC Colony, Seethammadhara, Visakhapatnam - 530013",
    phone: "7032714218",
  },
  {
    id: 7,
    name: "E Water Garden",
    category: "drinking",
    service: "Water Tanker Supply",
    price: 99,
    unit: "Contact for price",
    location: "Sagar Nagar",
    address: "Opposite JKS Super Market, Vishalakshi Nagar, Visakhapatnam",
    phone: "9393449394",
  },

  // RO AND WATER PURIFIER SERVICES
  {
    id: 8,
    name: "Dolphin RO Plants",
    category: "ro",
    service: "RO Purifier Sales and Supplies",
    price: 169,
    unit: "Contact for price",
    location: "Gajuwaka",
    address: "45/5/67, Old Gajuwaka, near Nookalamma Temple, Visakhapatnam - 530026",
    phone: "9000526268",
  },
  {
    id: 9,
    name: "Lotus Technocare",
    category: "ro",
    service: "Kent RO Repair and Service",
    price: 299,
    unit: "Contact for price",
    location: "MVP Colony",
    address: "D No. 55-7-3, beside Sun School, HB Colony, Visakhapatnam - 530022",
    phone: "9492124488",
  },
  {
    id: 10,
    name: "Water Life RO Water Purifiers",
    category: "ro",
    service: "RO Purifier Sales and Service",
    price: 249,
    unit: "Contact for price",
    location: "Gopalapatnam",
    address: "11-186, Main Road, opposite Mourya Theatre, Visakhapatnam - 530027",
    phone: "9985235980",
  },
  {
    id: 11,
    name: "GR Enterprises",
    category: "ro",
    service: "RO Purifier Parts and Service",
    price: 149,
    unit: "Contact for price",
    location: "Daba Gardens",
    address: "30-9-13/3, Sharada Street, Daba Gardens, Visakhapatnam - 530020",
    phone: "7799880036",
  },
  {
    id: 12,
    name: "AquaSmart Solutions",
    category: "ro",
    service: "RO Repair, Filter Replacement and Installation",
    price: 199,
    unit: "starting visit fee",
    location: "Madhurawada",
    address: "Krishna Nagar, Srinivasa Nagar, Madhurawada, Visakhapatnam - 530048",
    phone: "8688056962",
  },
];


const filteredSuppliers = suppliers.filter((supplier) => {
  const matchesCategory =
    supplier.category === supplierCategory;

  const matchesLocation =
    selectedSupplierLocation === "All Visakhapatnam" ||
    supplier.location === selectedSupplierLocation;

  const searchText = supplierSearch.toLowerCase();

  const matchesSearch =
    supplier.name.toLowerCase().includes(searchText) ||
    supplier.service.toLowerCase().includes(searchText) ||
    supplier.location.toLowerCase().includes(searchText);

  return matchesCategory && matchesLocation && matchesSearch;
});

  // DASHBOARD STATISTICS

const manualTests = scanHistory.filter(
  (item) => item.type === "Manual Water Test"
);

const totalTests = manualTests.length;

const testsWithinLimits = manualTests.filter(
  (item) =>
    item.readings.ph >= 6.5 &&
    item.readings.ph <= 8.5 &&
    item.readings.tds <= 500 &&
    item.readings.turbidity <= 1 &&
    item.readings.ecoli === "no"
).length;

const testsNeedingAttention = totalTests - testsWithinLimits;

const averagePH =
  totalTests > 0
    ? (
        manualTests.reduce((sum, item) => sum + item.readings.ph, 0) /
        totalTests
      ).toFixed(2)
    : "—";

const averageTDS =
  totalTests > 0
    ? (
        manualTests.reduce((sum, item) => sum + item.readings.tds, 0) /
        totalTests
      ).toFixed(2)
    : "—";

const averageTurbidity =
  totalTests > 0
    ? (
        manualTests.reduce((sum, item) => sum + item.readings.turbidity, 0) /
        totalTests
      ).toFixed(2)
    : "—";
  const analyseWater = () => {
    const { ph, tds, turbidity, ecoli } = readings;

    if (ph === "" || tds === "" || turbidity === "") {
      alert("Please enter all water quality readings.");
      return;
    }

    const values = {
      ph: Number(ph),
      tds: Number(tds),
      turbidity: Number(turbidity),
    };

    if (
      !Number.isFinite(values.ph) ||
      !Number.isFinite(values.tds) ||
      !Number.isFinite(values.turbidity) ||
      values.ph < 0 ||
      values.ph > 14 ||
      values.tds < 0 ||
      values.turbidity < 0
    ) {
      alert("Please enter valid water quality values.");
      return;
    }

    const assessment = {
  ph: values.ph >= 6.5 && values.ph <= 8.5,
  tds: values.tds <= 500,
  turbidity: values.turbidity <= 1,
  ecoli: ecoli === "no",
};

setAnalysis(assessment);

// SAVE MANUAL TEST TO HISTORY
setScanHistory((previous) => [
  {
    id: Date.now(),
    type: "Manual Water Test",
    date: new Date().toLocaleString(),

    readings: {
      ph: values.ph,
      tds: values.tds,
      turbidity: values.turbidity,
      ecoli: ecoli,
    },

    result:
      `pH: ${values.ph} — ${assessment.ph ? "Within reference limit" : "Needs attention"}\n` +
      `TDS: ${values.tds} mg/L — ${assessment.tds ? "Within reference limit" : "Needs attention"}\n` +
      `Turbidity: ${values.turbidity} NTU — ${assessment.turbidity ? "Within reference limit" : "Needs attention"}\n` +
      `E. coli: ${ecoli === "no" ? "Not detected" : ecoli === "yes" ? "Detected" : "Not tested"}`,
  },
  ...previous,
]);
  };

  // AI WATER SCANNER
  const [scanType, setScanType] = useState("water");
  const [scanImage, setScanImage] = useState(null);
  const [scanPreview, setScanPreview] = useState("");
  const [scanLoading, setScanLoading] = useState(false);
const [scanResult, setScanResult] = useState("");
const [scanError, setScanError] = useState("");
  const handleImageUpload = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file.");
      event.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Please upload an image smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    if (scanPreview) {
      URL.revokeObjectURL(scanPreview);
    }

    setScanImage(file);
    setScanPreview(previewUrl);
  };

  const clearScanImage = () => {
    const analyseUploadedImage = async () => {
  if (!scanImage) {
    alert("Please upload an image first.");
    return;
  }

  setScanLoading(true);
  setScanResult("");
  setScanError("");

  try {
    const formData = new FormData();
    formData.append("image", scanImage);
    formData.append("scanType", scanType);

    const response = await fetch("https://aquasafe-backend-bgq1.onrender.com/api/analyze", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Image analysis failed.");
    }

    setScanResult(data.result);

// SAVE AI SCAN TO HISTORY
setScanHistory((previous) => [
  {
    id: Date.now(),
    type: scanType === "water" ? "AI Water Scan" : "AI pH Strip Scan",
    result: data.result,
    date: new Date().toLocaleString(),
  },
  ...previous,
]);
  } catch (error) {
    setScanError(error.message || "Unable to analyse image.");
  } finally {
    setScanLoading(false);
  }
};
    if (scanPreview) {
      URL.revokeObjectURL(scanPreview);
    }

    setScanImage(null);
    setScanPreview("");
    setScanResult("");
    setScanError("");
  };

  const closeMenu = () => setMenuOpen(false);
  const analyseUploadedImage = async () => {
  if (!scanImage) {
    alert("Please upload an image first.");
    return;
  }

  setScanLoading(true);
  setScanResult("");
  setScanError("");

  try {
    const formData = new FormData();
    formData.append("image", scanImage);
    formData.append("scanType", scanType);

    const response = await fetch("https://aquasafe-backend-bgq1.onrender.com/api/analyze", {
      method: "POST",
      body: formData,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "Image analysis failed.");
    }

    setScanResult(data.result);
  } catch (error) {
    setScanError(error.message || "Unable to analyse image.");
  } finally {
    setScanLoading(false);
  }
};
  return (
    <div className="min-h-screen bg-white text-slate-800">

      {/* NAVBAR */}
     
<nav className="sticky top-0 z-50 border-b border-sky-100 bg-white/95 backdrop-blur">
  <div className="mx-auto flex max-w-full items-center justify-between gap-4 px-5 py-3">

    {/* LEFT: LOGO */}
    <a href="#home" className="flex shrink-0 items-center gap-2">
      <div className="rounded-xl bg-sky-600 p-2 text-white">
        <Droplets size={25} />
      </div>
      <div>
        <h1 className="text-2xl font-bold text-sky-800">AquaSafe</h1>
        <p className="text-xs text-slate-500">Water for everyone</p>
      </div>
    </a>

    {/* CENTER: NAVIGATION */}
    <div className="hidden items-center justify-center gap-4 xl:gap-5 font-medium lg:flex">
      <a href="#home" className="hover:text-sky-600">Home</a>
      <a href="#about" className="hover:text-sky-600">About</a>
      <a href="#scanner" className="hover:text-sky-600">AI Scanner</a>
      <a href="#quality" className="hover:text-sky-600">Water Quality</a>
      <a href="#dashboard" className="hover:text-sky-600">Dashboard</a>
      <a href="#suppliers" className="hover:text-sky-600">Suppliers</a>
      <a href="#groundwater" className="hover:text-sky-600">Groundwater</a>
      <a href="#water-management" className="hover:text-sky-600">Water Management</a>
      <a href="#scan-history" className="hover:text-sky-600">Scan History</a>
      <a href="#awareness" className="hover:text-sky-600">Awareness</a>
      <a href="#contact" className="hover:text-sky-600">Contact</a>
    </div>

    {/* RIGHT: REPORT BUTTON */}
    <a
      href="#report"
      className="hidden shrink-0 rounded-full bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-sky-700 lg:block"
    >
      Report an Issue
    </a>

    {/* MOBILE MENU */}
    <button
      className="lg:hidden"
      onClick={() => setMenuOpen(!menuOpen)}
      aria-label="Toggle navigation"
    >
      {menuOpen ? <X /> : <Menu />}
    </button>
  </div>

  {menuOpen && (
    <div className="flex flex-col gap-4 border-t border-sky-100 bg-white p-5 lg:hidden">
      {[
        ["Home", "#home"],
        ["About", "#about"],
        ["AI Scanner", "#scanner"],
        ["Water Quality", "#quality"],
        ["Dashboard", "#dashboard"],
        ["Suppliers", "#suppliers"],
        ["Groundwater", "#groundwater"],
        ["Water Management", "#water-management"],
        ["Scan History", "#scan-history"],
        ["Awareness", "#awareness"],
        ["Contact", "#contact"],
        ["Report an Issue", "#report"],
      ].map(([label, link]) => (
        <a key={label} href={link} onClick={closeMenu}>
          {label}
        </a>
      ))}
    </div>
  )}
</nav>


      {/* HERO SECTION */}
      <section
        id="home"
        className="relative overflow-hidden bg-gradient-to-br from-sky-50 via-white to-cyan-100"
      >
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-sky-100 px-4 py-2 text-sm font-semibold text-sky-800">
              <MapPin size={16} />
              Visakhapatnam, Andhra Pradesh
            </div>

            <h2 className="text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
              Every Drop
              <span className="block text-sky-600">
                Matters.
              </span>
              Every Voice Counts.
            </h2>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Together, let's build a healthier community through
              water quality awareness, responsible reporting and
              sustainable water conservation.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#scanner"
                className="inline-flex items-center gap-2 rounded-full bg-sky-600 px-7 py-4 font-semibold text-white shadow-lg shadow-sky-200 transition hover:-translate-y-1 hover:bg-sky-700"
              >
                Try AI Scanner <ArrowRight size={19} />
              </a>

              <a
                href="#about"
                className="rounded-full border border-sky-200 bg-white px-7 py-4 font-semibold text-sky-800 transition hover:bg-sky-50"
              >
                Explore More
              </a>
            </div>

            <div className="mt-10 flex items-center gap-3 text-sm text-slate-500">
              <ShieldCheck className="text-emerald-600" size={21} />
              Promoting safe water and healthier communities
            </div>
          </div>

          {/* HERO VISUAL */}
          <div className="relative flex items-center justify-center">
            <div className="absolute h-80 w-80 rounded-full bg-sky-200 opacity-50 blur-3xl" />

            <div className="relative flex h-80 w-80 items-center justify-center rounded-full bg-gradient-to-br from-sky-300 via-cyan-500 to-blue-700 shadow-2xl shadow-sky-300 md:h-96 md:w-96">
              <div className="flex h-64 w-64 items-center justify-center rounded-full border border-white/30 bg-white/10 backdrop-blur-sm md:h-80 md:w-80">
                <Droplets size={155} strokeWidth={1.2} className="text-white" />
              </div>

              <div className="absolute -right-5 top-12 rounded-2xl bg-white p-4 shadow-xl">
                <Waves className="text-sky-600" size={30} />
                <p className="mt-1 text-xs font-bold text-slate-700">Save Water</p>
              </div>

              <div className="absolute -bottom-4 -left-5 rounded-2xl bg-white p-4 shadow-xl">
                <Heart className="text-rose-500" size={28} />
                <p className="mt-1 text-xs font-bold text-slate-700">Protect Life</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section id="about" className="px-5 py-20">
        <div className="mx-auto max-w-7xl text-center">

          <span className="font-bold uppercase tracking-widest text-sky-600">
            About AquaSafe AI
          </span>

          <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
            Working Together for Safer Water
          </h2>

          <p className="mx-auto mt-5 max-w-3xl leading-8 text-slate-600">
            AquaSafe AI is a web-based platform designed to help
            people understand visible water conditions, review
            measured water-quality parameters, manage household
            water consumption and discover local water suppliers.
          </p>

          <div className="mt-12 grid gap-6 text-left md:grid-cols-3">

            {[
              {
                icon: ShieldCheck,
                title: "Our Mission",
                text: "Promote awareness about safe drinking water and public health.",
              },
              {
                icon: Waves,
                title: "Our Vision",
                text: "Build a community that values and protects every drop of water.",
              },
              {
                icon: Heart,
                title: "Our Commitment",
                text: "Encourage citizens to use water responsibly and participate in solving local water problems.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-sky-100 bg-sky-50/60 p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <item.icon size={35} className="text-sky-600" />
                <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* AI WATER SCANNER */}
      <section id="scanner" className="bg-white px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="font-bold uppercase tracking-widest text-sky-600">
              Artificial Intelligence
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              AI Water Scanner
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Upload a water photograph or pH indicator-strip image
              for AI-assisted visual analysis.
            </p>
          </div>

          <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-sky-100 bg-slate-50 p-6 shadow-lg md:p-10">

            {/* SCAN TYPE SELECTION */}
            <div className="grid gap-4 sm:grid-cols-2">

              <button
                onClick={() => {
                  setScanType("water");
                  clearScanImage();
                }}
                className={`rounded-xl border p-5 text-left transition ${
                  scanType === "water"
                    ? "border-sky-500 bg-sky-100"
                    : "border-slate-200 bg-white"
                }`}
              >
                <Droplets size={30} className="text-sky-600" />

                <h3 className="mt-3 font-bold text-slate-900">
                  Water Image
                </h3>

                <p className="mt-1 text-sm text-slate-600">
                  Examine visible water appearance.
                </p>
              </button>

              <button
                onClick={() => {
                  setScanType("ph");
                  clearScanImage();
                }}
                className={`rounded-xl border p-5 text-left transition ${
                  scanType === "ph"
                    ? "border-sky-500 bg-sky-100"
                    : "border-slate-200 bg-white"
                }`}
              >
                <FlaskConical size={30} className="text-sky-600" />

                <h3 className="mt-3 font-bold text-slate-900">
                  pH Strip Image
                </h3>

                <p className="mt-1 text-sm text-slate-600">
                  Examine a pH indicator-strip photograph.
                </p>
              </button>

            </div>

            {/* IMAGE UPLOAD */}
            <div className="mt-8">

              <label className="mb-3 block font-semibold text-slate-800">
                Upload your {scanType === "water" ? "water" : "pH strip"} image
              </label>

              <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-sky-300 bg-white px-5 py-10 text-center transition hover:bg-sky-50">

                <ImagePlus size={45} className="text-sky-600" />

                <span className="mt-4 font-bold text-slate-800">
                  Click to upload an image
                </span>

                <span className="mt-2 text-sm text-slate-500">
                  JPG, PNG or WEBP · Maximum 5 MB
                </span>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  className="hidden"
                />

              </label>
            </div>

            {/* IMAGE PREVIEW */}
            {scanPreview && (
              <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-4">

                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900">
                    Image Preview
                  </h3>

                  <button
                    onClick={clearScanImage}
                    className="flex items-center gap-2 text-sm font-semibold text-red-600"
                  >
                    <Trash2 size={17} />
                    Remove
                  </button>
                </div>

                <img
                  src={scanPreview}
                  alt="Uploaded water sample preview"
                  className="mt-4 max-h-80 w-full rounded-xl object-contain"
                />

                <p className="mt-3 break-all text-sm text-slate-500">
                  {scanImage?.name}
                </p>

                <p className="mt-2 text-sm font-semibold text-emerald-600">
                  Image uploaded successfully.
                </p>

              </div>
            )}
            {scanPreview && (
  <button
    onClick={analyseUploadedImage}
    disabled={scanLoading}
    className="mt-6 w-full rounded-xl bg-sky-600 px-6 py-4 font-bold text-white transition hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60"
  >
    {scanLoading ? "Analysing Image..." : "Analyse with Gemini AI"}
  </button>
)}

{scanError && (
  <div className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">
    {scanError}
  </div>
)}

{scanResult && (
  <div className="mt-6 rounded-2xl border border-sky-200 bg-white p-6">
    <div className="flex items-center gap-2">
      <ShieldCheck className="text-sky-600" size={25} />
      <h3 className="text-xl font-bold text-slate-900">
        AI Analysis Results
      </h3>
    </div>

    <div className="mt-4 whitespace-pre-wrap leading-7 text-slate-700">
      {scanResult}
    </div>

    <p className="mt-5 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
      AI-generated visual assessment only. This result does not
      establish drinking-water safety. Confirm water quality
      through appropriate laboratory testing.
    </p>
  </div>
)}
            {/* SAFETY NOTE */}
            <div className="mt-6 rounded-xl bg-amber-50 p-4 text-sm leading-6 text-amber-800">
              <strong>Important:</strong> Visual appearance cannot
              confirm drinking-water safety. pH strip readings are
              approximate. Laboratory testing is needed to verify
              water quality.
            </div>

          </div>
        </div>
      </section>

      {/* WATER QUALITY SECTION */}
      <section id="quality" className="bg-slate-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="font-bold uppercase tracking-widest text-sky-600">
              Water Quality
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Understand Your Water
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              Learn about important water quality parameters and
              understand why testing matters.
            </p>
          </div>

          {/* REFERENCE PARAMETER CARDS */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            {[
              {
                icon: FlaskConical,
                name: "pH Level",
                value: "6.5 – 8.5",
                desc: "Reference acceptable range",
              },
              {
                icon: Droplets,
                name: "TDS",
                value: "500 mg/L",
                desc: "Reference acceptable limit",
              },
              {
                icon: Waves,
                name: "Turbidity",
                value: "1 NTU",
                desc: "Reference acceptable limit",
              },
              {
                icon: ShieldCheck,
                name: "E. coli",
                value: "Not detectable",
                desc: "In a 100 mL sample",
              },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="inline-flex rounded-xl bg-sky-100 p-3 text-sky-700">
                  <item.icon size={28} />
                </div>

                <h3 className="mt-5 text-lg font-bold">{item.name}</h3>

                <p className="mt-3 text-2xl font-extrabold text-sky-700">
                  {item.value}
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>

          {/* MANUAL WATER QUALITY CHECKER */}
          <div className="mt-16 rounded-3xl border border-sky-100 bg-white p-6 shadow-lg md:p-10">

            <div className="text-center">
              <h3 className="text-2xl font-bold text-slate-900">
                Check Your Water Quality
              </h3>

              <p className="mt-3 text-slate-500">
                Enter actual water testing readings to receive a preliminary assessment.
              </p>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">

              <div>
                <label className="font-semibold">pH Level (0–14)</label>

                <input
                  type="number"
                  min="0"
                  max="14"
                  step="0.1"
                  value={readings.ph}
                  onChange={(e) => {
                    setReadings({ ...readings, ph: e.target.value });
                    setAnalysis(null);
                  }}
                  placeholder="Example: 7.2"
                  className="mt-2 w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="font-semibold">TDS (mg/L)</label>

                <input
                  type="number"
                  min="0"
                  value={readings.tds}
                  onChange={(e) => {
                    setReadings({ ...readings, tds: e.target.value });
                    setAnalysis(null);
                  }}
                  placeholder="Example: 350"
                  className="mt-2 w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="font-semibold">Turbidity (NTU)</label>

                <input
                  type="number"
                  min="0"
                  value={readings.turbidity}
                  onChange={(e) => {
                    setReadings({ ...readings, turbidity: e.target.value });
                    setAnalysis(null);
                  }}
                  placeholder="Example: 0.5"
                  className="mt-2 w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-sky-500"
                />
              </div>

              <div>
                <label className="font-semibold">E. coli Test Result</label>

                <select
                  value={readings.ecoli}
                  onChange={(e) => {
                    setReadings({ ...readings, ecoli: e.target.value });
                    setAnalysis(null);
                  }}
                  className="mt-2 w-full rounded-xl border border-slate-200 bg-white p-4 outline-none focus:border-sky-500"
                >
                  <option value="no">Not Detected</option>
                  <option value="yes">Detected</option>
                  <option value="unknown">Not Tested</option>
                </select>
              </div>

            </div>

            <button
              onClick={analyseWater}
              className="mt-8 w-full rounded-xl bg-sky-600 px-6 py-4 font-bold text-white transition hover:bg-sky-700"
            >
              Analyse Water
            </button>

            {analysis && (
              <div className="mt-8 rounded-2xl bg-sky-50 p-6">

                <h4 className="text-xl font-bold text-slate-900">
                  Water Quality Assessment
                </h4>

                <div className="mt-5 space-y-4">

                  {[
                    ["pH Level", analysis.ph],
                    ["TDS", analysis.tds],
                    ["Turbidity", analysis.turbidity],
                  ].map(([name, passed]) => (
                    <div
                      key={name}
                      className="flex items-center justify-between rounded-xl bg-white p-4"
                    >
                      <span className="font-semibold">{name}</span>

                      <span className={
                        passed
                          ? "font-bold text-emerald-600"
                          : "font-bold text-red-600"
                      }>
                        {passed ? "Within reference limit" : "Needs attention"}
                      </span>
                    </div>
                  ))}

                  <div className="flex items-center justify-between rounded-xl bg-white p-4">
                    <span className="font-semibold">E. coli</span>

                    <span className={
                      readings.ecoli === "no"
                        ? "font-bold text-emerald-600"
                        : "font-bold text-red-600"
                    }>
                      {readings.ecoli === "no"
                        ? "Not detected"
                        : readings.ecoli === "yes"
                        ? "Detected"
                        : "Not tested"}
                    </span>
                  </div>

                </div>

                <div className="mt-6 rounded-xl bg-white p-5">
                  <p className="font-bold text-slate-900">
                    {readings.ecoli === "yes"
                      ? "E. coli detected — do not consider this water safe to drink. Follow local health authority advice."
                      : readings.ecoli === "unknown"
                      ? "E. coli testing is required before assessing microbiological safety."
                      : Object.values(analysis).every(Boolean)
                      ? "All entered parameters are within the selected reference limits."
                      : "One or more parameters need attention."}
                  </p>

                  <p className="mt-2 text-sm text-slate-600">
                    This is a preliminary assessment, not certification
                    of drinking-water safety. Laboratory testing is
                    necessary to establish potability.
                  </p>
                </div>

              </div>
            )}
          </div>

          <p className="mt-7 text-center text-xs leading-6 text-slate-500">
            Reference values based on selected BIS IS 10500 drinking-water
            parameters. These are not live Visakhapatnam test results.
            Actual water safety requires appropriate laboratory testing.
          </p>

        </div>
      </section>
{/* SCAN HISTORY SECTION */}
<section id="scan-history" className="bg-white px-5 py-20">
  <div className="mx-auto max-w-7xl">

    <div className="text-center">
      <span className="font-bold uppercase tracking-widest text-sky-600">
        Previous Records
      </span>

      <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
        Scan History & Comparison
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-slate-600">
        View your previous AI water scans and compare their results.
      </p>
    </div>

    <div className="mt-10 grid gap-6 md:grid-cols-3">

      <div className="rounded-2xl bg-sky-50 p-6">
        <Droplets size={30} className="text-sky-600" />
        <p className="mt-3 text-slate-600">Total Scans</p>
        <h3 className="mt-2 text-3xl font-bold text-sky-700">
          {scanHistory.length}
        </h3>
      </div>

      <div className="rounded-2xl bg-emerald-50 p-6">
        <ShieldCheck size={30} className="text-emerald-600" />
        <p className="mt-3 text-slate-600">AI Water Scans</p>
        <h3 className="mt-2 text-3xl font-bold text-emerald-700">
          {scanHistory.filter((item) => item.type === "AI Water Scan").length}
        </h3>
      </div>

      <div className="rounded-2xl bg-cyan-50 p-6">
        <FlaskConical size={30} className="text-cyan-600" />
        <p className="mt-3 text-slate-600">AI pH Strip Scans</p>
        <h3 className="mt-2 text-3xl font-bold text-cyan-700">
          {scanHistory.filter((item) => item.type === "AI pH Strip Scan").length}
        </h3>
      </div>

    </div>

    <div className="mt-10 rounded-2xl border border-sky-100 bg-slate-50 p-6">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-2xl font-bold text-slate-900">
          Previous Scan Records
        </h3>

        {scanHistory.length > 0 && (
          <button
            onClick={() => {
              if (window.confirm("Delete all scan history?")) {
                setScanHistory([]);
              }
            }}
            className="rounded-full border border-red-200 px-5 py-2 font-semibold text-red-600 hover:bg-red-50"
          >
            Clear History
          </button>
        )}
      </div>

      {scanHistory.length === 0 ? (
        <div className="py-14 text-center">
          <Droplets size={50} className="mx-auto text-slate-300" />
          <h4 className="mt-4 text-lg font-bold text-slate-700">
            No scan records yet
          </h4>
          <p className="mt-2 text-slate-500">
            Complete an AI water scan to see your records here.
          </p>
          <a
            href="#scanner"
            className="mt-5 inline-block rounded-full bg-sky-600 px-6 py-3 font-semibold text-white hover:bg-sky-700"
          >
            Start Scanning
          </a>
        </div>
      ) : (
        <div className="mt-6 space-y-5">
          {scanHistory.map((item) => (
            <div
              key={item.id}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h4 className="font-bold text-slate-900">
                    {item.type}
                  </h4>
                  <p className="mt-1 text-sm text-slate-500">
                    {item.date}
                  </p>
                </div>

                <button
                  onClick={() =>
                    setScanHistory((previous) =>
                      previous.filter((record) => record.id !== item.id)
                    )
                  }
                  className="text-sm font-semibold text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>

              <div className="mt-4 whitespace-pre-wrap rounded-xl bg-slate-50 p-4 leading-7 text-slate-700">
                {item.result}
              </div>
            </div>
          ))}
        </div>
      )}

    </div>

  </div>
</section>

{/* DASHBOARD SECTION */}
<section id="dashboard" className="bg-slate-50 px-5 py-20">
  <div className="mx-auto max-w-7xl">

    <div className="text-center">
      <span className="font-bold uppercase tracking-widest text-sky-600">
        AquaSafe Analytics
      </span>
      <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
        Dashboard & Statistics
      </h2>
      <p className="mx-auto mt-4 max-w-2xl text-slate-600">
        Monitor your water quality testing activity and household water consumption.
      </p>
    </div>

    {/* TEST SUMMARY */}
    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

      <div className="rounded-2xl bg-white p-7 shadow-sm">
        <FlaskConical size={32} className="text-sky-600" />
        <p className="mt-4 text-slate-500">Total Manual Tests</p>
        <h3 className="mt-2 text-3xl font-extrabold text-sky-700">
          {totalTests}
        </h3>
      </div>

      <div className="rounded-2xl bg-white p-7 shadow-sm">
        <ShieldCheck size={32} className="text-emerald-600" />
        <p className="mt-4 text-slate-500">Within All Reference Limits</p>
        <h3 className="mt-2 text-3xl font-extrabold text-emerald-600">
          {testsWithinLimits}
        </h3>
      </div>

      <div className="rounded-2xl bg-white p-7 shadow-sm">
        <AlertTriangle size={32} className="text-red-500" />
        <p className="mt-4 text-slate-500">Need Attention</p>
        <h3 className="mt-2 text-3xl font-extrabold text-red-600">
          {testsNeedingAttention}
        </h3>
      </div>

    </div>

    {/* PARAMETER AVERAGES */}
    <div className="mt-12">
      <h3 className="text-2xl font-bold text-slate-900">
        Average Water Quality Readings
      </h3>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">

        <div className="rounded-2xl border border-sky-100 bg-white p-6">
          <p className="text-slate-500">Average pH</p>
          <h4 className="mt-3 text-3xl font-bold text-sky-700">
            {averagePH}
          </h4>
          <p className="mt-2 text-sm text-slate-500">
            Reference range: 6.5–8.5
          </p>
        </div>

        <div className="rounded-2xl border border-sky-100 bg-white p-6">
          <p className="text-slate-500">Average TDS</p>
          <h4 className="mt-3 text-3xl font-bold text-sky-700">
            {averageTDS}
          </h4>
          <p className="mt-2 text-sm text-slate-500">
            Reference limit: 500 mg/L
          </p>
        </div>

        <div className="rounded-2xl border border-sky-100 bg-white p-6">
          <p className="text-slate-500">Average Turbidity</p>
          <h4 className="mt-3 text-3xl font-bold text-sky-700">
            {averageTurbidity}
          </h4>
          <p className="mt-2 text-sm text-slate-500">
            Reference limit: 1 NTU
          </p>
        </div>

      </div>
    </div>

    {/* HOUSEHOLD WATER USAGE */}
    <div className="mt-12 rounded-2xl bg-white p-7 shadow-sm">
      <h3 className="text-2xl font-bold text-slate-900">
        Household Water Consumption
      </h3>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">

        <div className="rounded-xl bg-sky-50 p-6">
          <p className="text-slate-500">Current Daily Usage</p>
          <h4 className="mt-3 text-3xl font-extrabold text-sky-700">
            {totalLitres} L
          </h4>
        </div>

        <div className="rounded-xl bg-emerald-50 p-6">
          <p className="text-slate-500">Daily Target</p>
          <h4 className="mt-3 text-3xl font-extrabold text-emerald-700">
            {dailyTarget} L
          </h4>
        </div>

      </div>

      <div className="mt-7">
        <div className="flex justify-between text-sm font-semibold">
          <span>Target Progress</span>
          <span>
            {Math.round((totalLitres / dailyTarget) * 100)}%
          </span>
        </div>

        <div className="mt-3 h-4 overflow-hidden rounded-full bg-slate-200">
          <div
            className="h-full rounded-full bg-sky-600 transition-all"
            style={{
              width: `${Math.min(100, (totalLitres / dailyTarget) * 100)}%`
            }}
          />
        </div>
      </div>
    </div>

    {/* RECENT ACTIVITY */}
    <div className="mt-12 rounded-2xl bg-white p-7 shadow-sm">
      <h3 className="text-2xl font-bold text-slate-900">
        Recent Water Tests
      </h3>

      {manualTests.length === 0 ? (
        <p className="mt-5 text-slate-500">
          No test records available. Complete a manual water quality test to see statistics here.
        </p>
      ) : (
        <div className="mt-6 space-y-4">
          {manualTests.slice(0, 5).map((item) => {
            const passed =
              item.readings.ph >= 6.5 &&
              item.readings.ph <= 8.5 &&
              item.readings.tds <= 500 &&
              item.readings.turbidity <= 1 &&
              item.readings.ecoli === "no";

            return (
              <div
                key={item.id}
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-100 p-5"
              >
                <div>
                  <p className="font-bold text-slate-800">
                    Manual Water Test
                  </p>
                  <p className="mt-1 text-sm text-slate-500">
                    {item.date}
                  </p>
                </div>

                <span className={`rounded-full px-4 py-2 text-sm font-bold ${
                  passed
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-red-100 text-red-700"
                }`}>
                  {passed ? "Within Limits" : "Needs Attention"}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>

    <p className="mt-8 text-center text-xs leading-6 text-slate-500">
      Statistics are calculated from manually entered test records and
      current household usage. They do not represent live water monitoring.
      Meeting these selected parameter limits does not certify drinking-water safety.
    </p>

  </div>
</section>

{/* SUPPLIER LOCATOR SECTION */}
<section id="suppliers" className="py-20 px-6 bg-slate-50">
  <div className="max-w-7xl mx-auto">
    <div className="text-center mb-12">
      <p className="text-sky-600 font-semibold uppercase tracking-wider">
        Find trusted services
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2">
        Water Supplier Locator
      </h2>
      <p className="text-slate-600 mt-3">
        Find drinking water suppliers and RO purifier services in your area.
      </p>
    </div>
    <div className="grid md:grid-cols-2 gap-6">
      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <div className="flex items-center gap-3 mb-4">
          <Droplets className="text-sky-600" size={28} />
          <h3 className="text-xl font-bold text-slate-800">
            Drinking Water Suppliers
          </h3>
        </div>
        <p className="text-slate-600 mb-4">
          Compare 20L water cans, bottled water and tanker services.
        </p>
        <button
          onClick={() => setSupplierCategory("drinking")}
          className="bg-sky-600 text-white px-5 py-2 rounded-lg hover:bg-sky-700"
        >
          Explore Suppliers
        </button>
      </div>

      <div className="bg-white rounded-2xl p-6 shadow-sm border">
        <div className="flex items-center gap-3 mb-4">
          <FlaskConical className="text-sky-600" size={28} />
          <h3 className="text-xl font-bold text-slate-800">
            RO & Purifier Services
          </h3>
        </div>
        <p className="text-slate-600 mb-4">
          Find purifier installation, repair and filter replacement services.
        </p>
        <button
          onClick={() => setSupplierCategory("ro")}
          className="bg-sky-600 text-white px-5 py-2 rounded-lg hover:bg-sky-700"
        >
          Explore Services
        </button>
      </div>
    </div>

    
<div className="mt-8 bg-white rounded-2xl p-6 shadow-sm border">
  <h3 className="text-xl font-bold text-slate-800 mb-5">
    Supplier Directory
  </h3>
<input
  type="text"
  placeholder="Search supplier or service..."
  value={supplierSearch}
  onChange={(e) => setSupplierSearch(e.target.value)}
  className="w-full border rounded-lg p-3 mb-5 outline-none focus:ring-2 focus:ring-sky-500"
/>
  <div className="grid sm:grid-cols-2 gap-4">
    {filteredSuppliers.map((supplier) => (
      <div
        key={supplier.id}
        className="border rounded-xl p-5 hover:shadow-md transition"
      >
        <h4 className="font-bold text-lg text-slate-800">
          {supplier.name}
        </h4>

        <p className="text-slate-500 text-sm mt-1">
          {supplier.service}
        </p>

        <p className="text-slate-500 text-sm mt-2">
          <MapPin size={15} className="inline mr-1" />
          {supplier.location}
        </p>
             <p className="text-sm text-slate-600 mt-2">
  <MapPin size={15} className="inline mr-1" />
  {supplier.address}
</p>

<a
  href={`tel:${supplier.phone}`}
  className="inline-flex items-center gap-2 mt-4 bg-sky-600 text-white px-4 py-2 rounded-lg hover:bg-sky-700"
>
  <Phone size={16} />
  Call Supplier
</a>
        <div className="mt-4 flex items-center justify-between">
          <div>
            <p className="text-xs text-slate-500">Listed sample price</p>
            <p className="text-2xl font-bold text-sky-700">
              ₹{supplier.price}
            </p>
            <p className="text-xs text-slate-500">{supplier.unit}</p>
          </div>
          <span className="text-xs bg-amber-100 text-amber-800 px-3 py-1 rounded-full">
            Sample data
          </span>
        </div>
      </div>
    ))}
  </div>

  <p className="text-xs text-slate-500 mt-5">
    These are demonstration listings, not verified supplier offers.
    Confirm actual prices and availability directly with suppliers.
  </p>
</div>

  </div>
</section>

{/* GROUNDWATER POTENTIAL SECTION */}
<section id="groundwater" className="py-20 px-6 bg-white">
  <div className="max-w-7xl mx-auto">

    <div className="text-center mb-12">
      <p className="text-sky-600 font-semibold uppercase tracking-wider">
        Explore underground water resources
      </p>
      <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mt-2">
        Groundwater Potential Estimator
      </h2>
      <p className="text-slate-600 mt-3">
        Explore groundwater prospects using geographical and geological data.
      </p>
    </div>

    <div className="max-w-2xl mx-auto bg-slate-50 border rounded-2xl p-6">
      <label className="block font-semibold text-slate-800 mb-3">
        Select your area
      </label>

      <select
        className="w-full border rounded-lg p-3 bg-white text-slate-700"
        value={selectedGroundwaterArea}
        onChange={(e) => setSelectedGroundwaterArea(e.target.value)}
      >
        <option value="" disabled>Select an area</option>
        <option value="Visakhapatnam">Visakhapatnam District</option>
        <option value="Gajuwaka">Gajuwaka</option>
        <option value="Anandapuram">Anandapuram</option>
        <option value="Bheemunipatnam">Bheemunipatnam</option>
        <option value="Padmanabham">Padmanabham</option>
        <option value="Pendurthi">Pendurthi</option>
      </select>

      <button
  onClick={() => {
    setGroundwaterResult(groundwaterData[selectedGroundwaterArea] || null);
  }}
  className="w-full mt-5 bg-sky-600 text-white font-semibold py-3 rounded-lg hover:bg-sky-700"
>
  Estimate Groundwater Potential
</button>
  {groundwaterResult && (
  <div className="mt-6 bg-white border border-sky-200 rounded-xl p-5">
    <h3 className="text-lg font-bold text-slate-800">
      Groundwater Assessment
    </h3>

    <p className="mt-3 text-slate-600">
      Area: {selectedGroundwaterArea}
    </p>

    <p className="mt-2 text-slate-600">
      Groundwater Extraction Stage:
      <span className="font-bold text-sky-700">
        {" "}{groundwaterResult.stage}%
      </span>
    </p>

    <p className="mt-2 text-slate-600">
      Assessment Category:
      <span className="font-bold text-green-700">
        {" "}{groundwaterResult.category}
      </span>
    </p>
<div className="mt-4 space-y-3 border-t pt-4">
  <div>
    <p className="text-sm text-slate-500">
      Annual Extractable Groundwater Resource
    </p>
    <p className="text-xl font-bold text-slate-800">
      {groundwaterResult.resource} MCM
    </p>
  </div>

  <div>
    <p className="text-sm text-slate-500">
      Annual Groundwater Extraction
    </p>
    <p className="text-xl font-bold text-slate-800">
      {groundwaterResult.extracted} MCM
    </p>
  </div>

  <div>
    <p className="text-sm text-slate-500">
      Net Groundwater Availability for Future Use
    </p>
    <p className="text-xl font-bold text-green-700">
      {groundwaterResult.available} MCM
    </p>
  </div>
</div>
    <p className="text-xs text-slate-500 mt-4">
      Source: Central Ground Water Board, 2024.
      This is a groundwater resource assessment, not a prediction
      of borewell yield or drinking-water quality.
    </p>
  </div>
)}
      <p className="text-xs text-slate-500 mt-4">
  Source: Central Ground Water Board, Dynamic Ground Water Resources Assessment 2024.
  All quantities are annual estimates in million cubic metres (MCM).
  These figures describe the assessment unit, not an individual borewell.
  Groundwater quantity does not indicate drinking-water quality.
</p>
    </div>

  </div>
</section>

      {/* REPORT SECTION */}

{/* DAILY HOUSEHOLD WATER MANAGEMENT */}
<section id="water-management" className="bg-sky-50 px-5 py-20">
  <div className="mx-auto max-w-7xl">

    <div className="text-center">
      <span className="font-bold uppercase tracking-widest text-sky-600">
        Water Conservation
      </span>

      <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
        Daily Household Water Management
      </h2>

      <p className="mx-auto mt-4 max-w-2xl text-slate-600">
        Track your household water consumption and develop
        responsible water-saving habits.
      </p>
    </div>

    {/* USAGE SUMMARY */}
    <div className="mt-12 grid gap-6 md:grid-cols-3">

      <div className="rounded-2xl bg-white p-7 shadow-sm">
        <Droplets className="text-sky-600" size={32} />
        <p className="mt-4 text-sm text-slate-500">
          Total Daily Usage
        </p>
        <h3 className="mt-2 text-3xl font-extrabold text-sky-700">
          {totalLitres} L
        </h3>
      </div>

      <div className="rounded-2xl bg-white p-7 shadow-sm">
        <ShieldCheck className="text-emerald-600" size={32} />
        <p className="mt-4 text-sm text-slate-500">
          Daily Target
        </p>
        <h3 className="mt-2 text-3xl font-extrabold text-slate-900">
          {dailyTarget} L
        </h3>
      </div>

      <div className="rounded-2xl bg-white p-7 shadow-sm">
        <Waves className="text-cyan-600" size={32} />
        <p className="mt-4 text-sm text-slate-500">
          {excessLitres > 0 ? "Above Target" : "Remaining Target"}
        </p>
        <h3 className={`mt-2 text-3xl font-extrabold ${
          excessLitres > 0 ? "text-red-600" : "text-emerald-600"
        }`}>
          {excessLitres > 0 ? `${excessLitres} L` : `${remainingLitres} L`}
        </h3>
      </div>

    </div>

    {/* DAILY TARGET */}
    <div className="mt-10 rounded-2xl border border-sky-100 bg-white p-7 shadow-sm">

      <h3 className="text-xl font-bold text-slate-900">
        Set Your Daily Water Target
      </h3>

      <div className="mt-5 flex flex-wrap items-center gap-4">
        <input
          type="number"
          min="1"
          value={dailyTarget}
          onChange={(e) =>
            setDailyTarget(Math.max(1, Number(e.target.value) || 1))
          }
          className="w-full max-w-xs rounded-xl border border-slate-200 p-4 outline-none focus:border-sky-500"
        />

        <span className="font-semibold text-slate-600">
          Litres per day
        </span>
      </div>

      <p className="mt-3 text-sm text-slate-500">
        Set a household target appropriate for your family size and needs.
        This is a tracking goal, not a universal recommended limit.
      </p>

    </div>

    {/* ACTIVITY INPUTS */}
    <div className="mt-10 rounded-2xl border border-sky-100 bg-white p-7 shadow-sm">

      <h3 className="text-2xl font-bold text-slate-900">
        Enter Daily Water Usage
      </h3>

      <p className="mt-2 text-sm text-slate-500">
        Enter the number of 15-litre buckets used for each activity.
      </p>

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

        {[
          ["drinking", "Drinking Water"],
          ["cooking", "Cooking"],
          ["bathing", "Bathing"],
          ["washing", "Washing Clothes"],
          ["cleaning", "Cleaning"],
          ["other", "Other Activities"],
        ].map(([key, label]) => (
          <div key={key}>
            <label className="font-semibold text-slate-800">
              {label}
            </label>

            <input
              type="number"
              min="0"
              step="1"
              value={waterUsage[key]}
              onChange={(e) => {
                const value = Math.max(0, Math.floor(Number(e.target.value) || 0));

                setWaterUsage((previous) => ({
                  ...previous,
                  [key]: value,
                }));
              }}
              className="mt-2 w-full rounded-xl border border-slate-200 p-4 outline-none focus:border-sky-500"
              placeholder="Number of buckets"
            />

            <p className="mt-1 text-sm text-slate-500">
              {waterUsage[key] * bucketSize} litres
            </p>
          </div>
        ))}

      </div>

      <div className="mt-8 rounded-xl bg-sky-50 p-5">
        <p className="font-semibold text-slate-800">
          Total: {totalBuckets} buckets × {bucketSize} litres
        </p>

        <p className="mt-2 text-2xl font-extrabold text-sky-700">
          {totalLitres} litres
        </p>
      </div>

      {/* PROGRESS */}
      <div className="mt-8">
        <div className="flex justify-between gap-3 text-sm font-semibold">
          <span>Daily Target Progress</span>
          <span>{Math.round((totalLitres / dailyTarget) * 100)}%</span>
        </div>

        <div className="mt-3 h-4 overflow-hidden rounded-full bg-slate-200">
          <div
            className={`h-full rounded-full transition-all ${
              excessLitres > 0 ? "bg-red-500" : "bg-sky-600"
            }`}
            style={{
              width: `${Math.min(100, (totalLitres / dailyTarget) * 100)}%`,
            }}
          />
        </div>

        <p className="mt-3 text-sm text-slate-600">
          {excessLitres > 0
            ? `Your usage is ${excessLitres} litres above your target.`
            : `${remainingLitres} litres remaining before reaching your target.`}
        </p>
      </div>

      <button
        onClick={() => {
          setWaterUsage({
            drinking: 0,
            cooking: 0,
            bathing: 0,
            washing: 0,
            cleaning: 0,
            other: 0,
          });
        }}
        className="mt-8 rounded-full border border-red-200 px-6 py-3 font-semibold text-red-600 transition hover:bg-red-50"
      >
        Reset Daily Usage
      </button>

    </div>

  </div>
</section>

      <section id="report" className="px-5 py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 rounded-3xl bg-gradient-to-r from-sky-700 to-cyan-600 p-8 text-white md:grid-cols-2 md:p-14">

          <div>
            <span className="font-semibold uppercase tracking-widest text-sky-200">
              Community Participation
            </span>

            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Noticed a Water Problem?
            </h2>

            <p className="mt-5 leading-8 text-sky-100">
              Report leaking pipelines, irregular supply and other
              water-related concerns. Your report can help bring
              attention to problems in your locality.
            </p>

            <a
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-sky-800 transition hover:bg-sky-50"
            >
              Get Help <ArrowRight size={19} />
            </a>
          </div>

          <div className="flex justify-center">
            <div className="rounded-3xl bg-white/15 p-12 backdrop-blur-sm">
              <AlertTriangle size={130} strokeWidth={1.2} />
            </div>
          </div>

        </div>
      </section>

      {/* AWARENESS SECTION */}
      <section id="awareness" className="bg-sky-50 px-5 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <span className="font-bold uppercase tracking-widest text-sky-600">
              Learn and Protect
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Water Awareness for Everyone
            </h2>

            <p className="mt-4 text-slate-600">
              Small steps can make a big difference.
            </p>
          </div>

          <div className="mt-12 grid gap-7 md:grid-cols-3">

            {awarenessCards.map((card) => (
              <div
                key={card.title}
                className="rounded-2xl bg-white p-8 shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <div className={`inline-flex rounded-xl p-4 ${card.color}`}>
                  <card.icon size={32} />
                </div>

                <h3 className="mt-6 text-xl font-bold">{card.title}</h3>

                <p className="mt-4 leading-7 text-slate-600">
                  {card.description}
                </p>

                <a
                  href="#contact"
                  className="mt-6 inline-flex items-center gap-2 font-semibold text-sky-700 hover:text-sky-900"
                >
                  Learn more <ChevronRight size={18} />
                </a>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="px-5 py-20">
        <div className="mx-auto max-w-5xl rounded-3xl border border-sky-100 bg-white p-8 text-center shadow-sm md:p-12">

          <BookOpen className="mx-auto text-sky-600" size={45} />

          <h2 className="mt-5 text-3xl font-bold text-slate-900">
            Together, We Can Make a Difference
          </h2>

          <p className="mx-auto mt-4 max-w-2xl leading-8 text-slate-600">
            A community that understands water safety is a community
            that protects its future.
          </p>

          <a
            href="https://www.gvmc.gov.in/"
            target="_blank"
            rel="noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-sky-600 px-7 py-4 font-semibold text-white hover:bg-sky-700"
          >
            Visit GVMC Website <ExternalLink size={17} />
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-slate-950 px-5 py-12 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-3">

          <div>
            <div className="flex items-center gap-2">
              <Droplets size={30} className="text-sky-400" />
              <h2 className="text-2xl font-bold">AquaSafe AI</h2>
            </div>

            <p className="mt-4 max-w-sm leading-7 text-slate-400">
              A Community Service Project promoting water quality
              awareness, AI-assisted water analysis and responsible
              water conservation in Visakhapatnam.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-bold">Quick Links</h3>

            <div className="mt-5 flex flex-col gap-3 text-slate-400">
              <a href="#home" className="hover:text-sky-400">Home</a>
              <a href="#about" className="hover:text-sky-400">About Us</a>
              <a href="#scanner" className="hover:text-sky-400">AI Scanner</a>
              <a href="#quality" className="hover:text-sky-400">Water Quality</a>
              <a href="#awareness" className="hover:text-sky-400">Awareness</a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold">Location</h3>

            <p className="mt-5 flex items-center gap-2 text-slate-400">
              <MapPin size={19} className="text-sky-400" />
              Visakhapatnam, Andhra Pradesh
            </p>

            <p className="mt-3 flex items-center gap-2 text-slate-400">
              <Phone size={18} className="text-sky-400" />
              GVMC: 1800-4250-0009
            </p>

            <p className="mt-3 flex items-center gap-2 text-slate-400">
              <Mail size={18} className="text-sky-400" />
              Community Water Awareness
            </p>
          </div>

        </div>

        <div className="mx-auto mt-10 max-w-7xl border-t border-slate-800 pt-6 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} AquaSafe AI | Community Service Project
        </div>
      </footer>

    </div>
  );
}

export default App;