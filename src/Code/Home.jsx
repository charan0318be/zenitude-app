import React from "react";
import Navbar from "./Navbar";
import Galaxy from "./Galaxy";
import TextType from "./TextType";
import image  from '../assets/fi_2099058 (1).png'
import image1  from '../assets/Icon.png'
import image2  from '../assets/Layer 2.png'
import image3  from '../assets/Vector.png'
import image4  from '../assets/Group.png'
import image5  from '../assets/Vector (1).png'
import image6  from '../assets/Group (1).png'
import image7  from '../assets/Group (2).png'
import image8  from '../assets/Group (3).png'
import image9  from '../assets/Group (4).png'
import image10  from '../assets/fi_3722005 (1).png'
import image11  from '../assets/Vector (2).png'
import image12  from '../assets/Icon (1).png'
import image13  from '../assets/Vector (3).png'
import image14  from '../assets/Group (5).png'
import image15  from '../assets/fi_6627377 (1).png'
import image16  from '../assets/Group (6).png'
import image17  from '../assets/fi_3097412 (1).png'
import image18  from '../assets/Group (7).png'
import image19  from '../assets/Icon (2).png'
import image20 from '../assets/Layer 35.png'
import image21  from '../assets/Automated Take-Off (1).png'
import image22  from '../assets/_x30_7.png'
import image23  from '../assets/_x31_6.png'
import image24  from '../assets/path2.png'
import image25  from '../assets/Vector (6).png'
import image26  from '../assets/Group (8).png'
import image27  from '../assets/Group (9).png'
import image28  from '../assets/fi_1442912.png'
import image29  from '../assets/_x30_4_doller_sign.png'
import image30  from '../assets/Icon (3).png'
import image31  from '../assets/Group (10).png'
import image32  from '../assets/Vector (7).png'
import SplitText from './SplitText.jsx'





const Home = () => {
  const handleAnimationComplete = () => {
    console.log('All letters have animated!');
  };

  return (
    <div className="relative w-full min-h-screen bg-[#121212] text-white overflow-x-hidden">
      {/* Navbar */}
      <Navbar />

      {/* ================= FIRST SECTION WITH GALAXY BACKGROUND ================= */}
      <div className="relative min-h-screen">
        <Galaxy
          density={1.5}
          glowIntensity={0.5}
          hueShift={240}
          saturation={0.8}
          speed={1.0}
          mouseInteraction={true}
          mouseRepulsion={false}
          mouseAttraction={true}
          className="absolute inset-0 w-full h-full z-0 pointer-events-auto cursor-none"
        />

        {/* HERO CONTENT */}
        <div className="relative z-10 pt-24 px-4">
          <div className="flex justify-center mt-2">
            <div className="flex items-center gap-2 bg-[#0d2e32] border border-[#2ea8b0] px-5 py-2 rounded-full text-sm">
              <span>Enterprise-Ready Steel Estimation Platform</span>
              <span className="bg-[#2ea8b0] text-black rounded-md px-2 text-xs font-bold">
                v2.0
              </span>
            </div>
          </div>

          <div className="w-full max-w-4xl mx-auto text-center mt-16">
         <h2 className="text-center text-[60px] font-bold leading-tight mt-5 mb-5">
  <TextType
    text={["Transform Structural Steel"]}
    typingSpeed={75}
    pauseDuration={1500}
    showCursor={true}
    cursorCharacter=""
  />
</h2>

<h2 className="text-center text-[54px] font-bold leading-tight text-[#327f8c] ">
  <TextType
    text={["Estimation Forever"]}
    typingSpeed={75}
    pauseDuration={1500}
    showCursor={true}
    cursorCharacter=""
  />
</h2>


            <p className="text-lg text-gray-300 mt-6 leading-relaxed tracking-wide">
              VizeEST delivers AI-powered beam detection, automated material
              take-offs, and enterprise-grade reporting. Reduce estimation time by{" "}
              <span className="text-[#38B9C8] font-bold">80%</span> while improving
              accuracy to <span className="text-[#38B9C8] font-bold">98%+</span>.
            </p>
          </div>

          <div className="flex justify-center gap-6 mt-10">
            <button className="bg-[#38B9C8] hover:bg-[#2e9daa] transition font-semibold px-10 py-4 rounded-lg text-black flex items-center gap-2 cursor-pointer">
              Request Demo →
            </button>
            <button className="border border-[#38B9C8] hover:bg-[#1d3b3e] transition font-semibold px-10 py-4 rounded-lg cursor-pointer">
              Explore Features
            </button>
          </div>

          <div className="grid grid-cols-4 gap-4 max-w-5xl mx-auto mt-20 text-center">
            <Stat value="80%" label="⚡ Time Saved" />
            <Stat value="98%+" label="🎯 Accuracy Rate" />
            <Stat value="500+" label="📚 Enterprise Clients" />
            <Stat value="10M+" label="🧱 Beams Detected" />
          </div>

          <div className="max-w-6xl mx-auto mt-20  text-center">
            <p className="text-gray-300 text-lg mb-6 tracking-wide">
              Trusted by Industry Leaders
            </p>
            <div className="flex justify-center gap-24 opacity-80">
              <div className="text-gray-500 text-xl font-bold">Turner</div>
              <div className="text-gray-500 text-xl font-bold">Skanska</div>
              <div className="text-gray-500 text-xl font-bold">PCL</div>
              <div className="text-gray-500 text-xl font-bold">Gilbane</div>
              <div className="text-gray-500 text-xl font-bold">Mortenson</div>
            </div>
          </div>
        </div>
      </div>

      {/* ================= SECOND SECTION (NO GALAXY) ================= */}
      <div className="w-full bg-[#121212] py-32 mt-10">
  <div className="flex justify-center mb-20">
    <span className="bg-[#113135] text-[#2ea8b0] px-6 py-2 rounded-full text-sm font-medium">
      Core Technology
    </span>
  </div>
<div className="text-center mt-20">
  {/* First line - white */}
  <SplitText
    text="End-to-End Beam Detection"
    className="text-[54px] font-bold leading-tight text-white text-center"
    tag="h2"
    delay={50}
    duration={0.6}
    ease="power3.out"
    splitType="chars"
    from={{ opacity: 0, y: 40 }}
    to={{ opacity: 1, y: 0 }}
    textAlign="center"
  />
<br/>
  {/* Second line - blue */}
  <SplitText
    text="Material Take-Off"
    className="text-[54px] font-bold leading-tight text-[#327f8c] text-center mt-2"
    tag="h2"
    delay={50}
    duration={0.6}
    ease="power3.out"
    splitType="chars"
    from={{ opacity: 0, y: 40 }}
    to={{ opacity: 1, y: 0 }}
    textAlign="center"
  />
</div>





  <p className="text-center text-gray-300 mt-6 max-w-4xl mx-auto text-lg">
    From drawing upload to complete bill of materials in minutes. Our intelligent engine
    handles the complexity so your team can focus on winning bids.
  </p>

  {/* FEATURE CARDS */}
  <div className="grid grid-cols-3 gap-6 max-w-6xl mx-auto mt-20">

    {/* Card 1 */}
   <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image18} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">Intelligent Detection</h3>

  <p className="text-gray-400">
    Machine learning algorithms automatically identify steel members from drawings.
  </p>
</div>


    {/* Card 2 */}
    <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image19} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">PDF & CAD Support</h3>

  <p className="text-gray-400">
    Process structural drawings from any source - PDF plans, AutoCAD DWG, Revit models, and scanned documents.
  </p>
</div>


    {/* Card 3 */}
    <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image20} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">Complete Steel Library</h3>

  <p className="text-gray-400">
    Comprehensive database of AISC, European, and international steel sections with full material properties.
  </p>
</div>


    {/* Card 4 */}
    <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image21} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">Automated Take-Off</h3>

  <p className="text-gray-400">
    Generate detailed material take-offs with quantities, weights, lengths, and pricing in seconds.
  </p>
</div>


    {/* Card 5 */}
   <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image22} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">Manual Override</h3>

  <p className="text-gray-400">
   Full editing capabilities to add, modify, or remove detected members with intuitive markup tools.
  </p>
</div>


    {/* Card 6 */}
    <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image23} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">Real-Time Processing</h3>

  <p className="text-gray-400">
    Process multi-page documents in minutes, not hours. Handle projects of any size with parallel processing.
  </p>
</div>


  </div>

  {/* DEMO BOX */}
  <div className="max-w-6xl mx-auto mt-20 bg-[#1f1f1f] border border-[#1f1f1f] rounded-3xl p-16 flex items-center gap-16">
    <div className="flex-1">
      <h3 className="text-3xl font-bold mb-6">See VizeEST in Action</h3>
      <p className="text-gray-300 mb-10 leading-relaxed">
        Watch how our platform automatically detects steel members, extracts dimensions,
        and generates complete material schedules instantly.
      </p>

      <ul className="space-y-4 text-lg">
        {[
          "Upload PDF or CAD drawings",
          "AI detects all steel members automatically",
          "Review and adjust manually",
          "Export to Excel, CSV or ERP systems",
        ].map((item, i) => (
          <li key={i} className="flex items-center gap-3">
            <span className="text-green-400 text-2xl">✔</span>
            <span className="text-gray-300">{item}</span>
          </li>
        ))}
      </ul>
    </div>

    <div className="flex-1 flex justify-center">
      <div className="bg-[#141414] border border-[#2d2f32] rounded-2xl w-[90%] h-[320px] flex flex-col items-center justify-center cursor-pointer hover:border-[#38B9C8] transition">
        <div className="w-16 h-16 rounded-full bg-[#2ea8b0]/30 flex items-center justify-center">
          <div className="text-[#2ea8b0] text-4xl">▶</div>
        </div>
        <p className="mt-3 text-gray-400 text-sm">Watch Demo Video</p>
      </div>
    </div>
  </div>
</div>

      {/* ================= THIRD SECTION (PDF MARKUP & EDITING) ================= */}
<div className="w-full bg-[#1f1f1f] py-20">
  <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">

    {/* LEFT SIDE CONTENT */}
    <div>
      <span className="bg-[#113135] text-[#2ea8b0] px-6 py-2 rounded-full text-sm font-medium">
        PDF Markup & Editing
      </span>

      <h2 className="text-center text-[60px] font-bold leading-tight mt-5 mb-5">
  <TextType
    text={["Powerful PDF"]}
    typingSpeed={75}
    pauseDuration={1500}
    showCursor={true}
    cursorCharacter=""
  />
</h2>

<h2 className="text-center text-[54px] font-bold leading-tight text-[#327f8c] ">
  <TextType
    text={["Markup Tools"]}
    typingSpeed={75}
    pauseDuration={1500}
    showCursor={true}
    cursorCharacter=""
  />
</h2>

      <p className="text-gray-300 mt-6 text-lg leading-relaxed">
        Review, annotate, and edit structural drawings directly in your browser.
        Our comprehensive markup tools let you collaborate on documents without
        leaving the platform.
      </p>

      {/* FEATURES GRID LEFT SIDE */}
      <div className="grid grid-cols-2 gap-6 mt-12">
  {[
    {
      title: "Annotation Tools",
      text: "Add notes, comments, and callouts directly on your structural drawings.",
      icon: image18,
    },
    {
      title: "Shape & Highlight",
      text: "Draw rectangles, circles, arrows, and highlight areas of interest.",
      icon: image19,
    },
    {
      title: "Multi-Page Support",
      text: "Navigate and markup across multiple pages in a single document.",
      icon: image20,
    },
    {
      title: "Version History",
      text: "Track all changes with full revision history and rollback capability.",
      icon: image21,
    },
    {
      title: "Measurement Tools",
      text: "Measure distances, areas, and dimensions directly on the drawing.",
      icon: image22,
    },
    {
      title: "Layer Management",
      text: "Organize annotations in layers for clean, structured collaboration.",
      icon: image23,
    },
  ].map((f, i) => (
    <div
      key={i}
      className="
        bg-[#121212] border border-[#1f4144]
        rounded-2xl p-6 flex gap-4 items-start
        transition-all duration-300
        hover:border-teal-400/70
        hover:shadow-[0_0_25px_rgba(0,255,200,0.25)]
        hover:scale-[1.01]
      "
    >
      {/* ICON BOX */}
      <div
        className="
          w-20 h-10 rounded-lg
          flex items-center justify-center
          bg-gradient-to-br from-[#4CC4D6] to-[#1F8EA2]
          shadow-[inset_0_0_10px_rgba(255,255,255,0.15)]
        "
      >
        <img src={f.icon} className="w-6 h-6 opacity-90" />
      </div>

      {/* TEXT */}
      <div>
        <h3 className="text-lg font-semibold mb-1">{f.title}</h3>
        <p className="text-gray-400 text-sm leading-relaxed">{f.text}</p>
      </div>
    </div>
  ))}
</div>


    </div>

    {/* RIGHT SIDE — PDF MOCKUP */}
   <div className="bg-[#0D1114] border border-[#1f1f1f] rounded-3xl p-10 shadow-lg w-fit mx-auto">
  <div className="flex justify-between items-center mb-6">
    <span className="bg-gradient-to-r from-teal-800 to-teal-500 text-black px-4 py-2 rounded-md text-sm font-medium">
      structural_plan_v2.pdf
    </span>
    <span className="text-gray-400 text-sm">Page 3 of 12</span>
  </div>

  <div className="flex gap-3 mb-6">
    {["Select", "Pen", "Highlight", "Text", "Shape", "Measure"].map((b, i) => (
      <span
        key={i}
        className={`px-4 py-2 rounded-md text-sm cursor-pointer border border-[#2d3b3e] ${
          b === "Pen" ? "bg-gradient-to-r from-teal-500 to-teal-700 text-black font-semibold" : "text-gray-300"
        }`}
      >
        {b}
      </span>
    ))}
  </div>

  {/* PDF Preview box */}
  <div className="bg-[#1f1f1f] border border-[#2a2d30] rounded-xl h-[420px] p-6 relative overflow-hidden">
    <div className="absolute top-10 left-10 border border-[#38B9C8] px-6 py-3 rounded-md text-[#38B9C8] text-sm">
      W12x26
    </div>

    <div className="absolute top-48 left-40  text-[#38B9C8]">
      Interactive PDF Preview
    </div>

    <div className="absolute bottom-12 right-16 border border-[#f2a43a] w-[110px] h-[110px] rounded-md"></div>
    <span className="absolute bottom-[86px] right-[42px] bg-[#f2a43a] px-3 py-1 rounded text-black text-xs font-semibold">
      Check dimensions
    </span>
  </div>
</div>


  </div>
</div>
{/* =============== FOURTH SECTION – Dual Interface =============== */}
<section className="w-full bg-[#1f1f1f] text-white py-10">
  {/* Badge */}
  <div className="flex justify-center mb-10">
    <span className="flex items-center gap-2 bg-[#113135] border border-[#2ea8b0] text-[#38B9C8] px-5 py-2 rounded-full text-sm tracking-wide shadow-[0_0_12px_#2ea8b070]">
      <span className="text-[#38B9C8]">⚙</span> Flexible Deployment
    </span>
  </div>

  {/* Title + Subtitle */}
  <div className="text-center mt-20">
  {/* First line - white */}
  <SplitText
    text="Dual Interface:"
    className="text-[54px] font-bold leading-tight text-white text-center"
    tag="h2"
    delay={50}
    duration={0.6}
    ease="power3.out"
    splitType="chars"
    from={{ opacity: 0, y: 40 }}
    to={{ opacity: 1, y: 0 }}
    textAlign="center"
  />
<br/>
  {/* Second line - blue */}
  <SplitText
    text="Web App + Automation Engine"
    className="text-[54px] font-bold leading-tight text-[#327f8c] text-center mt-2"
    tag="h2"
    delay={50}
    duration={0.6}
    ease="power3.out"
    splitType="chars"
    from={{ opacity: 0, y: 40 }}
    to={{ opacity: 1, y: 0 }}
    textAlign="center"
  />
</div>

  <p className="text-center text-gray-300 text-lg max-w-5xl mx-auto leading-relaxed">
    Whether you prefer an intuitive web interface or need programmatic access for automation,
    VizeEST delivers both with enterprise-grade reliability.
  </p>

  {/* MAIN 2 CARDS */}
  <div className="w-full  py-24 px-4 flex justify-center">
  <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl w-full">

    {/* LEFT CARD – Web Application */}
    <div className="bg-[#111517] border border-[#1c2b2e] rounded-3xl p-12 shadow-[0_0_40px_#000]">
      {/* Icon + Title */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 bg-[#121212] rounded-xl flex items-center justify-center text-4xl">🌐</div>
        <div>
          <h3 className="text-3xl font-extrabold text-white">Web Application</h3>
          <p className="text-[#38B9C8] text-md mt-1">For estimators & project managers</p>
        </div>
      </div>

      <p className="text-gray-300 leading-relaxed mb-10">
        A powerful yet intuitive web interface designed for daily use. Upload drawings, review detections,
        make adjustments, and generate reports — all from your browser.
      </p>

      <ul className="grid grid-cols-2 gap-y-4 text-gray-300 ml-1 text-[15px]">
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> Interactive web dashboard</li>
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> Real-time collaboration</li>
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> Visual markup tools</li>
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> Instant previews</li>
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> Cloud-based storage</li>
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> Role-based access control</li>
      </ul>

      {/* Browser UI Mock */}
      <div className="mt-12 bg-[#0C0F11] border border-[#273538] rounded-2xl overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center gap-2 px-4 py-2 bg-[#11171A] text-sm text-gray-400">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
          <span className="ml-auto text-gray-500 text-xs">app.vizeest.com</span>
        </div>
       <div className="p-10 grid grid-cols-3 gap-6 text-gray-600 w-full">

  {/* LEFT - BIG PREVIEW */}
  <div className="bg-[#1A2224] rounded-xl h-50 col-span-2 flex items-center justify-center text-gray-500">
    Drawing Preview
  </div>

  {/* RIGHT - 3 SMALL BOXES */}
  <div className="flex flex-col gap-4">
    <div className="bg-[#1A2224] rounded-xl h-14"></div>
    <div className="bg-[#1A2224] rounded-xl h-14"></div>
    <div className="bg-[#1A2224] rounded-xl h-14"></div>
  </div>

</div>

      </div>
    </div>

    {/* RIGHT CARD – Automation Engine */}
    <div className="bg-[#111517] border border-[#1c2b2e] rounded-3xl p-12 shadow-[0_0_40px_#000]">
      {/* Icon + Title */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 bg-[#2BBCCA]/15 rounded-xl flex items-center justify-center text-4xl">⚙</div>
        <div>
          <h3 className="text-3xl font-extrabold text-white">Automation Engine</h3>
          <p className="text-[#38B9C8] text-md mt-1">For developers & IT teams</p>
        </div>
      </div>

      <p className="text-gray-300 leading-relaxed mb-10">
        Full API access for seamless integration with your existing systems. Automate estimation workflows,
        process drawings in batch, and build custom applications.
      </p>

      <ul className="grid grid-cols-2 gap-y-4 text-gray-300 ml-1 text-[15px]">
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> REST API integration</li>
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> Batch processing</li>
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> Webhook notifications</li>
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> Custom workflows</li>
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> Headless operation</li>
        <li className="flex items-center gap-2"><span className="text-green-400">✔</span> CI/CD pipeline support</li>
      </ul>

      {/* Code Snippet Panel */}
     <div className="mt-12 bg-[#0C0F11] border border-[#273538] rounded-2xl overflow-hidden">
        {/* Top bar */}
        <div className="flex items-center gap-2 px-4 py-2 bg-[#0f1729] text-sm text-gray-400">
          <span className="w-3 h-3 rounded-full bg-red-500"></span>
          <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
          <span className="w-3 h-3 rounded-full bg-green-500"></span>
          <span className="ml-auto text-gray-500 text-xs">app.example.py</span>
        </div>
      <div className="p-10 text-gray-600 w-full bg-[#1A2224] rounded-xl">
  <pre className="text-[#6bb6ff]">
# Process drawings via API
<br/>

from <span className="text-purple-400">vizeest</span> import <span className="text-blue-300">Client</span>,<br/>

client = Client(api_key="...")<br/>

result = client.detect(
    <br/>
    file="drawing.pdf"
)
  </pre>
</div>


      </div>
    </div>
  </div>
</div>

</section>

<div className="w-full flex justify-center bg-[#121212]">
  <div className="w-full max-w-6xl">
     <div className="flex justify-center mb-10 mt-15 ">
    <span className="flex items-center gap-2 bg-[#113135] border border-[#2ea8b0] text-[#38B9C8] px-5 py-2 rounded-full text-sm tracking-wide shadow-[0_0_12px_#2ea8b070]">
      <span className="text-[#38B9C8]">⚙</span> Insights & Collabrationx
    </span>
  </div>

     <h2 className="text-center text-[54px] font-bold leading-tight mb-5">
  <TextType
    text={["Actionable Data Insights"]}
    typingSpeed={75}
    pauseDuration={1500}
    showCursor={true}
    cursorCharacter=""
  />
</h2>

<h2 className="text-center text-[54px] font-bold leading-tight text-[#327f8c] mt-2">
  <TextType
    text={["& Team Collaboration"]}
    typingSpeed={75}
    pauseDuration={1500}
    showCursor={true}
    cursorCharacter=""
  />
</h2>


  <p className="text-center text-gray-300 text-lg max-w-6xl mx-auto leading-relaxed">
    Make data-driven decisions with powerful analytics and keep your team aligned with real-time <br/> collaboration tools.
  </p>
<div className="w-full flex flex-col lg:flex-row gap-8  rounded-3xl mt-16">
  {/* LEFT – Analytics Dashboard */}
  
  <div className="bg-[#1f1f1f] w-full lg:w-1/2 p-8 rounded-2xl">
    <h2 className="text-white text-2xl font-bold mb-8">Analytics Dashboard</h2>

    {/* row 1 */}
    <div className="flex justify-between mb-6">
      <div className="bg-[#121212] p-5 rounded-xl w-[48%]">
        <p className="text-gray-300 text-sm">Projects Analyzed</p>
        <h3 className="text-white text-3xl font-bold mt-2">1,247 <span className="text-green-400 text-sm font-semibold">+12%</span></h3>
      </div>
      <div className="bg-[#121212] p-5 rounded-xl w-[48%]">
        <p className="text-gray-300 text-sm">Avg. Estimation Time</p>
        <h3 className="text-white text-3xl font-bold mt-2">2.4 hrs <span className="text-orange-400 text-sm font-semibold">-45%</span></h3>
      </div>
    </div>

    {/* row 2 */}
    <div className="flex justify-between mb-8">
      <div className="bg-[#121212] p-5 rounded-xl w-[48%]">
        <p className="text-gray-300 text-sm">Accuracy Rate</p>
        <h3 className="text-white text-3xl font-bold mt-2">98.7% <span className="text-green-400 text-sm font-semibold">+3%</span></h3>
      </div>
      <div className="bg-[#121212] p-5 rounded-xl w-[48%]">
        <p className="text-gray-300 text-sm">Cost Savings</p>
        <h3 className="text-white text-3xl font-bold mt-2">$847K <span className="text-green-400 text-sm font-semibold">+28%</span></h3>
      </div>
    </div>

    {/* graph */}
    <div className="bg-[#121212] p-5 rounded-xl flex justify-between items-end h-48">
      {['h-28', 'h-14', 'h-32', 'h-20', 'h-16', 'h-28', 'h-32'].map((height, index) => (
        <div
          key={index}
          className={`w-8 ${height} rounded-lg bg-gradient-to-b from-[#3CC7D0] to-[#1F7F8C]`}
        />
      ))}
    </div>
    <p className="text-center text-gray-400 mt-4">Weekly Estimation Performance</p>
  </div>

  {/* RIGHT – Team Collaboration */}
  <div className="bg-[#1f1f1f] w-full lg:w-1/2 p-8 rounded-2xl">
    <h2 className="text-white text-2xl font-bold mb-8">Team Collaboration</h2>

    {[
      {
        title: "Real-Time Collaboration",
        desc: "Work together with live updates and shared workspaces.",
        icon: image10,
      },
      {
        title: "Comments & Mentions",
        desc: "Tag team members and discuss project elements directly.",
        icon: image11,
      },
      {
        title: "Task Assignment",
        desc: "Assign tasks and track completion across the team.",
        icon: image12,
      },
      {
        title: "Smart Notifications",
        desc: "Stay updated with alerts for approvals & changes.",
        icon: image13,
      },
    ].map((item, idx) => (
      <div key={idx} className="bg-[#121212] p-5 rounded-xl flex items-start gap-4 mb-4">
         <div
        className="
          w-10 h-10 rounded-lg
          flex items-center justify-center
          bg-[#283c3d]
          shadow-[inset_0_0_10px_rgba(255,255,255,0.15)]
        "
      >
        <img src={item.icon} className="w-6 h-6 opacity-90" />
      </div>

        <div>
          <p className="text-white font-semibold">{item.title}</p>
          <p className="text-gray-400 text-sm">{item.desc}</p>
        </div>
      </div>
    ))}
  </div>
</div>
<div className="w-full flex flex-col lg:flex-row gap-8 bg-[#1f1f1f] p-10 rounded-3xl mt-12">
  {/* LEFT – Document Hub */}
  
  <div className=" w-full lg:w-1/2 p-8 rounded-2xl">
    <p className="bg-[#0E4E48] text-teal-300 px-4 py-2 rounded-full w-fit font-semibold mb-6"> Document Management</p>

    <h2 className="text-white text-3xl font-bold mb-4">Centralized Document Hub</h2>
    <p className="text-gray-300 mb-8">
      Keep all drawings, estimates & reports organized in one secure location. Access anywhere, anytime.
    </p>

    <div className="grid grid-cols-2 gap-6">
      {[
        { title: "Smart Folders", desc: "Organize with intelligent folder structures", icon:image14 },
        { title: "Advanced Search", desc: "Find any document instantly with full-text search", icon: image15 },
        { title: "Access Control", desc: "Manage permissions for teams & projects", icon: image16},
        { title: "Bulk Upload", desc: "Upload multiple files with drag & drop", icon: image17},
      ].map((item, i) => (
        <div key={i} className="flex items-start gap-3 p-4 rounded-x ">
         <div
        className="
          w-20 h-10 rounded-lg
          flex items-center justify-center
          bg-[#283c3d]
          shadow-[inset_0_0_10px_rgba(255,255,255,0.15)]
        "
      >
        <img src={item.icon} className="w-6 h-5 opacity-90" />
      </div>

          <div>
            <p className="text-white font-semibold">{item.title}</p>
            <p className="text-gray-400 text-sm">{item.desc}</p>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* RIGHT – Projects & Files */}
  <div className="bg-[#121212] w-full lg:w-1/2 p-8 rounded-2xl">
    {[
      { title: "Commercial Projects", count: "24 files" },
      { title: "Industrial Buildings", count: "18 files" },
      { title: "Residential Steel", count: "12 files" },
    ].map((folder, idx) => (
      <div key={idx} className="flex justify-between bg-[#1F1F1F] p-5 rounded-xl text-white mb-3">
        <span>📂 {folder.title}</span>
        <span className="text-gray-300">{folder.count}</span>
      </div>
    ))}

    <hr className="border-gray-700 my-4" />

    {[
      { file: "warehouse_structure.pdf", time: "2 hours ago", size: "4.2 MB" },
      { file: "office_tower_est.xlsx", time: "Yesterday", size: "1.8 MB" },
      { file: "bridge_analysis.pdf", time: "3 days ago", size: "12.4 MB" },
    ].map((f, i) => (
      <div key={i} className="flex justify-between bg-[#1F1F1F] p-5 rounded-xl text-white mb-3">
        <span>📄 {f.file}<p className="text-gray-400 text-sm">{f.time}</p></span>
        <span className="text-gray-300">{f.size}</span>
      </div>
    ))}
  </div>
</div>

  </div>
</div>


<section className="w-full  bg-[#0A0D0E]  px-4 flex justify-center">
  <div className="w-full max-w-6xl mt-20">
    {/* Header */}
    <div className="text-center mb-12">
      <div className="flex justify-center mb-6">
    <span className="flex items-center gap-2 bg-[#113135] border border-[#2ea8b0] text-[#38B9C8] px-5 py-2 rounded-full text-sm tracking-wide shadow-[0_0_12px_#2ea8b070]">
      <span className="text-[#38B9C8]">⚙</span> Professional Deliverables
    </span>
  </div>

  {/* Title + Subtitle */}
  <h2 className="text-center text-[54px] font-bold leading-tight mb-5">
    Enterprises-Grade
    <br />
    <span className="text-[#38B9C8]">Outputs & Reporting</span>
  </h2>
      <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-3xl mx-auto">
        Generate professional reports that meet the highest industry standards. From detailed material schedules to executive summaries, VizeEST delivers what your clients expect.
      </p>
    </div>

    {/* Feature Grid */}
     <div className="grid grid-cols-4 gap-6 max-w-6xl mx-auto mt-20">

    {/* Card 1 */}
   <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image18} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">Material Schedule</h3>

  <p className="text-gray-400">
    Complete bill of materials with member sizes, quantities, and weights
  </p>
</div>


    {/* Card 2 */}
    <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image19} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">Cost Estimate</h3>

  <p className="text-gray-400">
    Detailed pricing with labor, material, and overhead calculations
  </p>
</div>


    {/* Card 3 */}
    <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image20} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">Visual Report</h3>

  <p className="text-gray-400">
    Annotated drawings with color-coded member identification
  </p>
</div>


    {/* Card 4 */}
    <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image21} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">Export Formats</h3>

  <p className="text-gray-400">
    Excel, CSV, PDF, and direct ERP system integration
  </p>
</div>



  


  </div>

    {/* Export + Table */}
    <div className="w-full bg-[#131415] rounded-3xl p-10 mt-15  ">

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

    {/* LEFT — Export Formats */}
    <div>
      <h3 className="text-3xl font-semibold text-white tracking-tight">Export to Any Format</h3>
      <p className="mt-3 text-slate-300 leading-relaxed max-w-xl">
        Seamlessly integrate with your existing tools and workflows. VizeEST supports all major
        file formats and direct integration with popular ERP and project management systems.
      </p>

      {/* Export Buttons */}
     <div className="mt-10 flex gap-6 whitespace-nowrap overflow-x-auto scrollbar-hide">
  {[
    { label: "Excel", icon: image4 },
    { label: "CSV", icon: image5},
    { label: "PDF", icon: image6 },
    { label: "JSON", icon: image7 },
    { label: "XML", icon: image8 },
    { label: "SAP", icon: image9 },
  ].map(({ label, icon }) => (
    <div
      key={label}
      className="w-80 h-18 rounded-2xl bg-[#262728] border border-white/10 flex flex-col justify-center items-center gap-3 hover:border-teal-400/60 hover:shadow-[0_0_18px_rgba(0,255,200,0.4)] transition-all duration-300"
    >
      <img src={icon} alt={label} className="w-8 h-5" />
      <span className="text-sm text-white">{label}</span>
    </div>
  ))}
</div>

    </div>

    {/* RIGHT — Material Schedule Table Card */}
    <div className="rounded-2xl bg-[#1F1F1F] p-8 border border-white/10 shadow-[0_0_35px_rgba(0,0,0,0.6)] relative">

      <span className="absolute top-6 right-6 bg-black/40 text-slate-300 text-xs px-4 py-1 rounded-full border border-white/10">
        Generated by VizeEST
      </span>

      <h4 className="text-xl font-semibold text-white">Material Schedule</h4>
      <p className="text-slate-400 text-sm">Project: Steel Frame Building</p>

      {/* Table */}
      <div className="mt-6">
        <div className="grid grid-cols-4 text-sm font-medium text-slate-300 border-b border-white/10 pb-2">
          <span>Member</span><span>Size</span><span>Qty</span><span>Weight</span>
        </div>

        <div className="mt-2 divide-y divide-white/10 text-slate-200 text-sm">
          {[
            ["W12x26", "20'-0\"", "12", "6,240 lbs"],
            ["W16x40", "30'-0\"", "8", "9,600 lbs"],
            ["W24x55", "40'-0\"", "4", "8,800 lbs"],
            ["HSS6x6x1/4", "15'-0\"", "16", "3,840 lbs"],
          ].map(([member, size, qty, weight]) => (
            <div key={member} className="grid grid-cols-4 py-2">
              <span>{member}</span>
              <span>{size}</span>
              <span>{qty}</span>
              <span className="font-semibold text-slate-100">{weight}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Total */}
      <div className="flex justify-between border-t border-white/10 mt-6 pt-4">
        <span className="text-slate-300 font-medium">Total:</span>
        <span className="text-teal-400 font-semibold">28,480 lbs</span>
      </div>
    </div>
  </div>
</div>

  </div>
</section>
<section className="w-full bg-[#1f1f1f] py-20 px-4 flex justify-center">
  <div className="w-full max-w-6xl">
    {/* Header */}
    <h2 className="text-center text-[54px] font-bold leading-tight mb-5">
  <TextType
    text={[
      "Built for Engineering Teams",
      "& Estimators"
    ]}
    typingSpeed={75}
    pauseDuration={1500}
    showCursor={true}
    cursorCharacter="|"
  />
</h2>


    <p className="text-center text-slate-300 text-base sm:text-lg max-w-3xl mx-auto mb-16">
      VizeEST adapts to your workflows and enhances your capabilities — whether you're a solo estimator or part of a large enterprise team.
    </p>

    {/* Role Grid */}
   <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-20 w-full px-10 py-16 ">
  
  {/* Card 1 — Steel Estimators */}
  <div className="group bg-[#1F1F1F] rounded-2xl border border-white/10 p-10 transition-all duration-300 
      hover:border-teal-400/70 hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]">
    <div className="flex items-center gap-4 mb-6">
      <img src={image2} alt="icon" className="w-14 h-14 rounded-xl bg-[#283c3d] p-3" />
      <h3 className="text-2xl font-semibold text-white">Steel Estimators</h3>
    </div>
    <p className="text-slate-300 leading-relaxed mb-8 text-base">
      Reduce estimation time by 80% while improving accuracy. Focus on strategy and value engineering instead of manual takeoffs.
    </p>
    <hr className="border-white/10 mb-6" />
    <h4 className="text-lg font-semibold text-white mb-4">Key Features</h4>
    <div className="grid grid-cols-2 gap-y-3 text-slate-300 text-base">
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Automated material quantity extraction</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Historical pricing integration</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Bid comparison tools</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Change order tracking</div>
    </div>
  </div>

  {/* Card 2 — Structural Engineers */}
  <div className="group bg-[#1F1F1F] rounded-2xl border border-white/10 p-10 transition-all duration-300 
      hover:border-teal-400/70 hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]">
    <div className="flex items-center gap-4 mb-6">
      <img src={image1} alt="icon" className="w-14 h-14 rounded-xl bg-[#283c3d] p-3" />
      <h3 className="text-2xl font-semibold text-white">Structural Engineers</h3>
    </div>
    <p className="text-slate-300 leading-relaxed mb-8 text-base">
      Validate designs against material specifications. Cross-reference drawings with engineering calculations instantly.
    </p>
    <hr className="border-white/10 mb-6" />
    <h4 className="text-lg font-semibold text-white mb-4">Key Features</h4>
    <div className="grid grid-cols-2 gap-y-3 text-slate-300 text-base">
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Section property verification</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Load capacity checking</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Design validation tools</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Connection detail extraction</div>
    </div>
  </div>
   <div className="group bg-[#1F1F1F] rounded-2xl border border-white/10 p-10 transition-all duration-300 
      hover:border-teal-400/70 hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]">
    <div className="flex items-center gap-4 mb-6">
      <img src={image3} alt="icon" className="w-14 h-14 rounded-xl bg-[#283c3d] p-3" />
      <h3 className="text-2xl font-semibold text-white">Project Managers</h3>
    </div>
    <p className="text-slate-300 leading-relaxed mb-8 text-base">
     Track project progress, manage budgets, and coordinate between teams with real-time visibility into estimation status.
    </p>
    <hr className="border-white/10 mb-6" />
    <h4 className="text-lg font-semibold text-white mb-4">Key Features</h4>
    <div className="grid grid-cols-2 gap-y-3 text-slate-300 text-base">
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span>Multi-project dashboards</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Budget tracking & alerts</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Team collaboration tools</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Progress reporting</div>
    </div>
  </div>

  {/* Card 2 — Structural Engineers */}
  <div className="group bg-[#1F1F1F] rounded-2xl border border-white/10 p-10 transition-all duration-300 
      hover:border-teal-400/70 hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]">
    <div className="flex items-center gap-4 mb-6">
      <img src={image} alt="icon" className="w-14 h-14 rounded-xl bg-[#283c3d] p-3" />
      <h3 className="text-2xl font-semibold text-white">Fabrication Teams</h3>
    </div>
    <p className="text-slate-300 leading-relaxed mb-8 text-base">
     Seamlessly transition from estimation to fabrication with detailed shop drawings and cutting lists.
    </p>
    <hr className="border-white/10 mb-6" />
    <h4 className="text-lg font-semibold text-white mb-4">Key Features</h4>
    <div className="grid grid-cols-2 gap-y-3 text-slate-300 text-base">
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Shop drawing generation</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Cutting optimization</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Material nesting reports</div>
      <div className="flex items-center gap-2"><span className="text-green-400 text-xl">✔</span> Production scheduling</div>
    </div>
  </div>

</div>


    {/* CTA */}
   <div className="text-center">
  <div className="flex items-center justify-center gap-10  rounded-2xl ">
    {/* Circles */}
    <div className="w-full flex justify-center">
  <div className="w-full max-w-4xl bg-[#0f0f0f] border border-[#2c3137] rounded-3xl px-8 py-6 flex items-center justify-between shadow-[0_0_30px_rgba(0,0,0,0.4)]">

    {/* LEFT PART — CIRCLES + TEXT */}
    <div className="flex items-center gap-6">
      
      {/* MERGED ALPHABET CIRCLES */}
      <div className="flex -space-x-3">
        {["A", "B", "C", "D", "E"].map((label) => (
          <div
            key={label}
            className="h-10 w-10 flex items-center justify-center rounded-full bg-teal-500 text-white font-semibold border-2 border-[#0f0f0f]"
          >
            {label}
          </div>
        ))}
      </div>

      {/* TEXT */}
      <div>
        <p className="text-white text-[18px] font-semibold leading-tight">
          Join 500+ enterprise teams
        </p>
        <p className="text-slate-400 text-[15px] ">
          Already transforming their estimation workflows
        </p>
      </div>
    </div>

    {/* RIGHT BUTTON */}
    <button className="px-10 py-3 rounded-xl bg-gradient-to-r from-[#41b8ac] to-[#22697e] text-white font-semibold shadow-lg hover:opacity-90 transition">
      Get Started
    </button>

  </div>
</div>


    {/* Text + Button */}
   
     
    
  </div>
</div>

  </div>
</section>

<section className="w-full bg-[#121212] py-20 px-4 flex justify-center">
  <div className="w-full max-w-6xl">
    {/* Header */}
    <div className="text-center mb-12">
      <div className="text-teal-400 font-semibold text-sm uppercase tracking-wide mb-2">Enterprise Ready</div>
     <h2 className="text-center text-[54px] font-bold leading-tight mb-5">
    Enterprises Readliness
    <br />
    <span className="text-[#38B9C8]"> & Integration</span>
  </h2>
      <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-3xl mx-auto">
        Built from the ground up to meet the security, compliance, and integration requirements of large organizations.
      </p>
    </div>

    {/* Security Features */}
    <div className="grid grid-cols-4 gap-6 max-w-6xl mx-auto mt-20">

    {/* Card 1 */}
   <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image18} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">SOC 2 Type II Certified</h3>

  <p className="text-gray-400">
    Annual third-party audits ensure our security controls meet the highest standards.
  </p>
</div>


    {/* Card 2 */}
    <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image19} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">End-to-End Encryption</h3>

  <p className="text-gray-400">
    All data encrypted in transit (TLS 1.3) and at rest (AES-256).
  </p>
</div>


    {/* Card 3 */}
    <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image20} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">SSO & SAML Support</h3>

  <p className="text-gray-400">
   Integrate with your existing identity provider—Okta, Azure AD, and more.
  </p>
</div>


    {/* Card 4 */}
    <div
  className="
    p-8 rounded-2xl text-white border border-transparent
    transition-all duration-300
    hover:border-teal-400/70
    hover:shadow-[0_0_25px_rgba(0,255,200,0.4)]
    hover:scale-[1.01]
  "
  style={{ backgroundColor: "#1f1f1f" }}
>
  {/* ICON BOX */}
  <div className="
      w-12 h-12 rounded-xl flex items-center justify-center mb-6
      bg-gradient-to-br from-[#45c2d5] to-[#2aa1b5]
    "
  >
    <img src={image21} className="w-6 h-6" />
  </div>

  <h3 className="text-xl font-semibold mb-3">GDPR Compliant</h3>

  <p className="text-gray-400">
    Full compliance with global data protection regulations.
  </p>
</div>


   
   


  </div>

    {/* Integration + Deployment */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16 mt-15">
      {/* Seamless Integrations */}
      <div className="bg-[#1f1f1f] rounded-2xl p-6 border border-white/10 shadow-md shadow-black/40">
        <h3 className="text-2xl font-semibold text-white mb-4">Seamless Integrations</h3>
        <p className="mb-4">Connect VizeEST with your existing tools and workflows. Pre-built connectors for industry-leading platforms.</p>
        <div className="grid grid-cols-2 sm:grid-cols-2 gap-4">
          {[
            { name: "SAP", tag: "ERP" },
            { name: "Oracle", tag: "ERP" },
            { name: "Microsoft Dynamics", tag: "ERP" },
            { name: "Procore", tag: "Project Mgmt" },
            { name: "Autodesk BIM 360", tag: "BIM" },
            { name: "Tekla", tag: "Detailing" },
            { name: "Revit", tag: "BIM" },
            { name: "Bluebeam", tag: "Markup" },
          ].map(({ name, tag }) => (
            <div key={name} className=" rounded-xl p-4 h-15 bg-[#2e2e2e] flex items-end justify-between text-white shadow-sm">
              <span className="text-sm font-medium">{name}</span>
              <span className="px-2 py-1 text-xs rounded bg-[#1f1f1f]">{tag}</span>
            </div>
          ))}
        </div>
        <p className="mt-4 text-slate-400 text-sm">
          Don’t see your system? Our REST API enables custom integrations with any platform.
        </p>
      </div>

      {/* Flexible Deployment */}
      <div className="bg-[#1f1f1f] rounded-2xl p-6 border border-white/10 shadow-md shadow-black/40">
        <h3 className="text-2xl font-semibold text-white mb-4">Flexible Deployment</h3>
        <p className="mb-4 text-#959ba6">Choose the deployment model that fits your organization's requirements and security policies.</p>
        <div className="space-y-4 grid grid-cols-2 sm:grid-cols-2 gap-4">
          {[
            {
              title: "Cloud (SaaS)",
              description: "Fully managed cloud deployment with 99.9% uptime SLA",
            },
            {
              title: "On-Premise",
              description: "Deploy in your own data center with full control",
            },
            {
              title: "Hybrid",
              description: "Combine cloud flexibility with on-premise security",
            },
            {
              title: "Private Cloud",
              description: "Dedicated cloud instance for maximum isolation",
            },
          ].map(({ title, description }) => (
            <div key={title} className="bg-[#2e2e2e] rounded-xl p-4 h-24 flex flex-col justify-between text-white shadow-sm">
              <span className="text-sm font-semibold">{title}</span>
              <span className="text-xs text-slate-300">{description}</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Compliance & Certifications */}
    <div className="text-center">
      <h4 className="text-lg font-semibold text-white mb-4">COMPLIANCE & CERTIFICATIONS</h4>
      <div className="flex flex-wrap justify-center gap-6">
        {["SOC 2", "ISO 27001", "GDPR", "CCPA", "HIPAA"].map((label) => (
          <div key={label} className="px-6 py-4 rounded-xl  bg-[#1f1f1f] border border-white/10 text-white text-sm font-medium">
            {label}
          </div>
        ))}
      </div>
    </div>
  </div>
</section>
<div className="w-full bg-[#1c1c1c] py-20 px-4 flex justify-center">
  <div className="w-full max-w-6xl">
    {/* Header */}
    <div className="text-center mb-12">
      <div className="text-teal-400 font-semibold text-sm uppercase tracking-wide mb-2">Quality Assurance</div>
      <h2 className="text-center text-[54px] font-bold leading-tight mb-5">
    Quality,Control 
    <br />
    <span className="text-[#38B9C8]"> Transparency</span>
  </h2>
      <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-3xl mx-auto">
        Trust but verify. VizeEST combines AI automation with human oversight to deliver results you can stand behind.
      </p>
    </div>

    {/* Feature Cards */}
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
  {[
    {
      title: "Accuracy Validation",
      description:
        "Multi-stage verification ensures every detected member is validated against drawing specifications.",
      stat: "98.5% Accuracy Rate",
      icon: image24, // ← your image
    },
    {
      title: "Full Audit Trail",
      description:
        "Complete history of all changes, approvals, and exports for compliance and accountability.",
      stat: "100% Traceability",
      icon: image25,
    },
    {
      title: "Conflict Detection",
      description:
        "Automatic identification of overlapping members, dimension conflicts, and specification mismatches.",
      stat: "Real-time Detection",
      icon: image26,
    },
    {
      title: "Manual Override",
      description:
        "Full control to adjust, add, or remove detected members with intuitive editing tools.",
      stat: "Full Control",
      icon: image24,
    },
  ].map(({ title, description, stat, icon }) => {
    const statParts = stat.split(" ");
    const statBig = statParts.shift();
    const statSmall = statParts.join(" ");

    return (
      <div
        key={title}
        className="
          rounded-xl bg-[#262626] border border-white/10 p-6 
          shadow-md shadow-black/40 flex flex-col
          transition-all duration-300 hover:-translate-y-2 hover:shadow-xl 
          hover:shadow-teal-500/20 hover:border-teal-400/40
        "
      >
        {/* ICON IMAGE */}
        <div className="w-10 h-10 rounded-xl bg-[#1ccde8] flex items-center justify-center mb-4 overflow-hidden">
          <img src={icon} alt="icon" className="w-6 h-6 object-contain" />
        </div>

        {/* TITLE + DESCRIPTION */}
        <h3 className="text-lg font-semibold text-white mb-1">{title}</h3>
        <p className="text-slate-300 text-sm leading-relaxed mb-4">
          {description}
        </p>

        {/* DIVIDER */}
        <div className="border-t border-white/10 my-3"></div>

        {/* STAT */}
        <div className="text-3xl font-bold text-teal-400">{statBig}</div>
        <div className="text-slate-400 text-sm -mt-1">{statSmall}</div>
      </div>
    );
  })}
</div>


    {/* Workflow Steps */}
    <div className="bg-[#242424] rounded-2xl p-6 border border-white/10 shadow-md shadow-black/40 mb-16">
      <h3 className="text-2xl font-semibold text-white text-center mb-8">Quality Control Workflow</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 text-center">
        {[
          { step: "Upload", desc: "Submit drawings for processing" },
          { step: "Detect", desc: "AI identifies all steel members" },
          { step: "Review", desc: "Human verification & adjustments" },
          { step: "Validate", desc: "Cross-reference with standards" },
          { step: "Approve", desc: "Manager sign-off workflow" },
          { step: "Export", desc: "Generate deliverables" },
        ].map(({ step, desc }, index) => (
          <div key={step} className=" rounded-xl p-4 shadow-sm">
            <div className="h-8 w-8 mx-auto mb-2 rounded-full bg-teal-500 text-white font-semibold flex items-center justify-center">
              {index + 1}
            </div>
            <div className="text-white text-sm font-medium">{step}</div>
            <div className="text-slate-300 text-xs mt-1">{desc}</div>
          </div>
        ))}
      </div>
    </div>

    {/* Performance Metrics */}
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
      {[
        { label: "Beams Processed", value: "10M+" },
        { label: "Uptime SLA", value: "99.9%" },
        { label: "Avg. Processing Time", value: "< 2min" },
        { label: "Support Available", value: "24/7" },
      ].map(({ label, value }) => (
        <div key={label}>
          <div className="text-white text-4xl font-bold mb-2">{value}</div>
          <div className="text-slate-300 text-sm">{label}</div>
        </div>
      ))}
    </div>
  </div>
</div>

<div className="w-full bg-[#121212] py-20 px-4 flex justify-center">
  <div className="w-full max-w-6xl">
    {/* VizeEST Advantage */}
    <div className="text-center mb-12">
      <div className="text-teal-400 font-semibold text-sm uppercase tracking-wide mb-2">✔ The VizeEST Advantage</div>
      <h2 className="text-center text-[54px] font-bold leading-tight mb-5">
    Why Enterprises
    <br />
    <span className="text-[#38B9C8]"> Choose VizeEST</span>
  </h2>
      <p className="mt-4 text-slate-300 text-base sm:text-lg max-w-3xl mx-auto">
        Join hundreds of leading steel fabricators, engineering firms, and general contractors who trust VizeEST for their most critical estimation workflows.
      </p>
    </div>

    {/* Advantage List */}
   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
  {[
    {
      title: "80% Faster Estimation",
      desc: "Reduce estimation time from days to hours. Process complex multi-story buildings in minutes, not weeks.",
      icon: image27,
    },
    {
      title: "98%+ Accuracy",
      desc: "AI-powered detection combined with human verification delivers industry-leading precision on every project.",
      icon:  image28,
    },
    {
      title: "Proven ROI",
      desc: "Our clients report 3–5x ROI within the first year through improved efficiency and bid accuracy.",
      icon:  image29,
    },
    {
      title: "Enterprise Scale",
      desc: "Handle projects of any size—from simple frames to complex multi-building campuses.",
      icon:  image30,
    },
    {
      title: "Security First",
      desc: "SOC 2 Type II certified with end-to-end encryption. Your sensitive project data is always protected.",
      icon:  image31,
    },
    {
      title: "Dedicated Support",
      desc: "24/7 enterprise support with dedicated account managers and custom onboarding programs.",
      icon:  image32,
    },
  ].map(({ title, desc, icon }) => (
    <div
      key={title}
      className="flex items-start gap-4 bg-[#121212] rounded-xl p-4  hover:border-white/20 transition-all duration-300"
    >
      {/* ICON BOX */}
      <div className="w-30 h-15 rounded-xl bg-[#1BD1F5]/10 flex items-center justify-center">
        <img src={icon} alt="" className="w-10 h-5 object-contain " />
      </div>

      {/* TEXT */}
      <div>
        <h3 className="text-lg font-semibold text-white">{title}</h3>
        <p className="text-slate-300 text-sm leading-relaxed mt-1">
          {desc}
        </p>
      </div>
    </div>
  ))}
</div>


    {/* Testimonials */}
    <div className="bg-[#1f1f1f] rounded-2xl mb-10 w-full py-10">
  {/* Container to center content */}
  <div className="max-w-7xl mx-auto px-4 text-center">
    <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight mb-12">
      Trusted by Industry Leaders
    </h3>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {[
        {
          quote: "VizeEST has transformed our estimation department. What used to take 3 days now takes 4 hours with better accuracy.",
          name: "Michael Chen",
          title: "VP of Estimating",
          company: "Pacific Steel Fabricators",
        },
        {
          quote: "The ROI was clear within the first month. We're now bidding on 40% more projects with the same team size.",
          name: "Sarah Martinez",
          title: "Director of Operations",
          company: "Midwest Structural Steel",
        },
        {
          quote: "Finally, a tool that understands the complexity of structural steel estimation. The accuracy is remarkable.",
          name: "James Wilson",
          title: "Chief Estimator",
          company: "Atlantic Heavy Industries",
        },
      ].map(({ quote, name, title, company }) => (
        <div
          key={name}
          className="bg-[#121212] rounded-xl p-6 border border-white/10 shadow-md shadow-black/40"
        >
          <div className="text-yellow-400 text-lg mb-2">★★★★★</div>
          <p className="text-slate-300 text-sm leading-relaxed mb-4">“{quote}”</p>
          <div className="text-white text-sm font-semibold">{name}</div>
          <div className="text-slate-400 text-xs">{title}</div>
          <div className="text-slate-400 text-xs">{company}</div>
        </div>
      ))}
    </div>
  </div>
</div>

    
  </div>
</div>
<div className="w-full bg-[#121212] py-10 px-4 flex justify-center">
  <div className="w-full max-w-7xl text-center">
    {/* Top CTA Section */}
    <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-4">
      Ready to Transform Your Estimation Process?
    </h2>
    <p className="text-slate-300 text-base sm:text-lg mb-8">
      Join 500+ enterprise teams who have already made the switch. Get a personalized demo and see how VizeEST can work for your organization.
    </p>
    <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
      <button className="px-6 py-3 rounded-full bg-teal-500 text-white font-semibold hover:bg-teal-400 transition">
        Schedule Demo →
      </button>
      <button className="px-6 py-3 rounded-full border border-white/10 text-white font-semibold hover:bg-slate-800 transition">
        Contact Sales
      </button>
    </div>

    {/* Bottom CTA Section */}
 <div className="w-full flex justify-center mt-10">
  <div className="
    w-full   /* full width */
    bg-gradient-to-r from-[#41b8ac] to-[#22697e]
    rounded-3xl 
    px-16 py-8
    flex flex-col lg:flex-row 
    items-center lg:items-center
    justify-between 
    gap-8
  ">

    {/* LEFT TEXT BLOCK */}
    <div className="flex flex-col text-center lg:text-left lg:max-w-3xl">
      <h2 className="text-4xl font-semibold text-white whitespace-nowrap overflow-hidden text-ellipsis">
        Ready to Transform Your Estimation Process?
      </h2>

      <p className="text-slate-200 text-lg mt-2 whitespace-nowrap overflow-hidden text-ellipsis">
        Join leading steel fabricators using VizeEST to save time and win more bids.
      </p>
    </div>

    {/* BUTTONS RIGHT SIDE */}
    <div className="flex gap-4 flex-shrink-0">
      <button className="px-8 py-3 rounded-xl bg-white text-[#22697e] font-semibold shadow hover:bg-slate-100 transition">
        Request Demo
      </button>
      <button className="px-8 py-3 rounded-xl border border-white/50 text-white font-semibold hover:bg-white/10 transition">
        Contact Sales
      </button>
    </div>

  </div>
</div>









  </div>
</div>

<footer className="w-full bg-[#121212] text-slate-300 px-6 py-16">
  <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-5 gap-10">
    {/* Logo + Description */}
    <div className="md:col-span-1">
      <div className="text-white text-xl font-bold mb-4">VizeEST</div>
      <p className="text-sm leading-relaxed">
        Enterprise-grade structural steel estimation platform. Automate takeoffs, validate designs, and generate deliverables with precision and speed.
      </p>
      <div className="flex gap-4 mt-6">
        {[
          { label: "Twitter", icon: "M22.46 6c-.77.35-1.6.58-2.46.69a4.3 4.3 0 001.88-2.37c-.83.5-1.75.86-2.72 1.05a4.28 4.28 0 00-7.3 3.9A12.14 12.14 0 013 4.8a4.28 4.28 0 001.32 5.7 4.24 4.24 0 01-1.94-.54v.05a4.28 4.28 0 003.43 4.2 4.3 4.3 0 01-1.93.07 4.28 4.28 0 004 2.97A8.6 8.6 0 012 19.54a12.1 12.1 0 006.56 1.92c7.88 0 12.2-6.53 12.2-12.2 0-.19 0-.38-.01-.57A8.7 8.7 0 0024 5.5a8.6 8.6 0 01-2.54.7z" },
          { label: "LinkedIn", icon: "M4 3a2 2 0 00-2 2v14a2 2 0 002 2h16a2 2 0 002-2V5a2 2 0 00-2-2H4zm4.5 6a1.5 1.5 0 110-3 1.5 1.5 0 010 3zM6 10h3v8H6v-8zm5 0h2.7v1.1h.04a3 3 0 012.66-1.46c2.85 0 3.37 1.88 3.37 4.33V18h-3v-3.6c0-.86-.02-1.97-1.2-1.97-1.2 0-1.38.94-1.38 1.9V18h-3v-8z" },
          { label: "GitHub", icon: "M12 2C6.48 2 2 6.58 2 12.26c0 4.52 2.87 8.36 6.84 9.72.5.1.68-.22.68-.48v-1.7c-2.78.61-3.37-1.36-3.37-1.36-.45-1.18-1.1-1.5-1.1-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.56 2.36 1.11 2.94.85.09-.67.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.7 0 0 .84-.27 2.75 1.05a9.3 9.3 0 015 0c1.9-1.32 2.74-1.05 2.74-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.64 1.03 2.76 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9v2.82c0 .26.18.58.69.48A10.26 10.26 0 0022 12.26C22 6.58 17.52 2 12 2z" },
        ].map(({ label, icon }) => (
          <a key={label} href="#" aria-label={label} className="text-white hover:text-teal-400">
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d={icon} />
            </svg>
          </a>
        ))}
      </div>
    </div>

    {/* Link Columns */}
    {[
      {
        title: "Product",
        links: ["Features", "Pricing", "Integrations", "API Documentation", "Release Notes"],
      },
      {
        title: "Solutions",
        links: ["Steel Fabricators", "Engineering Firms", "General Contractors", "Estimating Teams", "Enterprise"],
      },
      {
        title: "Company",
        links: ["About Us", "Careers", "Press", "Partners", "Contact"],
      },
      {
        title: "Resources",
        links: ["Documentation", "Help Center", "Blog", "Case Studies", "Webinars"],
      },
    ].map(({ title, links }) => (
      <div key={title}>
        <h4 className="text-white font-semibold mb-4">{title}</h4>
        <ul className="space-y-2 text-sm">
          {links.map((link) => (
            <li key={link}>
              <a href="#" className="hover:text-white transition">{link}</a>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>

  {/* Bottom Bar */}
  <div className="mt-12 border-t border-white/10 pt-6 text-sm text-slate-400 flex flex-col sm:flex-row justify-between items-center gap-4">
    <div>© 2025 VizeEST. All rights reserved.</div>
    <div className="flex gap-4">
      {["Privacy Policy", "Terms of Service", "Cookie Policy", "Security"].map((item) => (
        <a key={item} href="#" className="hover:text-white transition">{item}</a>
      ))}
    </div>
  </div>
</footer>


    </div>
  );
};


/* Components */
const Stat = ({ value, label }) => (
  <div>
    <p className="text-4xl font-bold">{value}</p>
    <p className="text-sm text-gray-400">{label}</p>
  </div>
);

const FeatureCard = ({ icon, title, text, bg }) => (
  <div
    className="border border-[#1f4144] rounded-2xl p-8 hover:border-[#2ea8b0] transition duration-300 cursor-pointer"
    style={{ backgroundColor: bg }}
  >
    <div className="text-[#38B9C8] text-4xl mb-6">{icon}</div>
    <h3 className="text-2xl font-semibold mb-4">{title}</h3>
    <p className="text-gray-400 leading-relaxed">{text}</p>
  </div>
);

export default Home;
