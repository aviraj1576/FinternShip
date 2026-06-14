import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  User,
  Clock,
  ArrowRight,
  MessageSquare,
  Send,
  Image as ImageIcon,
  BarChart3,
  TrendingUp,
  Bot,
  Activity,
  ChevronDown,
  Database,
  Link as LinkIcon,
  CheckCircle2
} from 'lucide-react';
import {
  BarChart,
  Bar,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area
} from 'recharts';

export default function App() {
  const [activeTab, setActiveTab] = useState('Automation'); // Set default to Automation for the video start
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#FCFDFD] text-[#2A2A2A] font-sans relative overflow-hidden selection:bg-[#D4AF37]/20 selection:text-[#967520]">

      {/* Subtle Ambient Light Orbs for depth */}
      <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-[#EADDCD]/30 blur-[120px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[40%] h-[50%] rounded-full bg-[#D4AF37]/5 blur-[100px] pointer-events-none" />

      { }
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-2xl border-b border-[#EADDCD]/60">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-6">

          <div className="flex items-center gap-4">
            <div className="relative flex items-center justify-center w-12 h-12 rounded-full border border-[#D4AF37]/30 bg-gradient-to-br from-white to-[#FDFBF7] shadow-[0_4px_20px_rgba(212,175,55,0.15)]">
              <Sparkles className="text-[#CFA052] w-5 h-5" strokeWidth={1.5} />
            </div>
            <div className="flex flex-col">
              <h1 className="text-2xl font-serif text-[#1A1A1A] tracking-wide">
                Dhera Singh
              </h1>
              <span className="text-[0.65rem] uppercase tracking-[0.3em] text-[#CFA052] font-semibold mt-0.5">
                Jewellers
              </span>
            </div>
          </div>

          {/* Elegant Pill Navigation */}
          <nav className="flex items-center bg-[#F8F7F5] p-1.5 rounded-full border border-[#EADDCD]/60 shadow-inner">
            {['Dashboard', 'Automation', 'tips'].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-8 py-2.5 text-xs uppercase tracking-[0.15em] transition-all duration-500 rounded-full ${activeTab === tab
                    ? 'text-white font-medium bg-[#2A2A2A] shadow-[0_4px_15px_rgba(0,0,0,0.1)]'
                    : 'text-[#8A8A8A] hover:text-[#2A2A2A] hover:bg-white/50'
                  }`}
              >
                {tab}
              </button>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3 px-5 py-2 rounded-full border border-[#D4AF37]/30 bg-white shadow-sm">
            <div className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#CFA052] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#CFA052]"></span>
            </div>
            <span className="text-xs uppercase tracking-[0.15em] text-[#8A8A8A] font-medium">Agent Active</span>
          </div>

        </div>
      </header>

      {/* Content Canvas */}
      <main className="max-w-6xl mx-auto px-6 py-12 pb-24 relative z-10">
        {activeTab === 'Dashboard' && <DashboardTab />}
        {activeTab === 'Automation' && <AutomationTab />}
        {activeTab === 'tips' && <TipsTab />}
      </main>
    </div>
  );
}

function AutomationTab() {
  return (
    <div className="max-w-5xl mx-auto py-4">

      {/* Cinematic Header for Video Hook */}
      <div className="mb-20 text-center relative">
        <div className="inline-flex items-center justify-center gap-3 mb-6">
          <span className="h-[1px] w-12 bg-[#D4AF37]/50"></span>
          <span className="text-[#CFA052] font-semibold text-xs uppercase tracking-[0.3em]">Knowledge Base</span>
          <span className="h-[1px] w-12 bg-[#D4AF37]/50"></span>
        </div>
        <h2 className="text-4xl md:text-5xl font-serif text-[#1A1A1A] tracking-wide mb-4">
          Automated Agent Training
        </h2>
        <p className="text-[#8A8A8A] font-light text-sm max-w-xl mx-auto leading-relaxed">
          Seamlessly integrate new collections, keywords, and promotional content into your AI concierge's active memory bank.
        </p>
      </div>

      {/* The "Golden Thread" Pipeline Layout */}
      <div className="relative">

        {/* Vertical Connection Line */}
        <div className="absolute left-[24px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-[#EADDCD] via-[#CFA052] to-transparent md:-translate-x-1/2"></div>

        <div className="space-y-16">

          {/* Step 01: Context */}
          <div className="relative flex flex-col md:flex-row items-center md:justify-between group">
            <div className="hidden md:block md:w-[45%] text-right pr-12 relative">
              <span className="absolute -right-8 top-1/2 -translate-y-1/2 text-[120px] font-serif text-[#F8F7F5] font-bold z-0 pointer-events-none select-none">01</span>
              <h3 className="text-2xl font-serif text-[#1A1A1A] relative z-10 mb-2">Add Context</h3>
              <p className="text-sm text-[#8A8A8A] tracking-wide">Define semantic triggers</p>
            </div>

            {/* Center Node */}
            <div className="absolute left-0 md:left-1/2 w-12 h-12 rounded-full bg-white border border-[#CFA052] shadow-[0_0_20px_rgba(212,175,55,0.2)] md:-translate-x-1/2 flex items-center justify-center z-10">
              <Database className="text-[#CFA052] w-5 h-5" strokeWidth={1.5} />
            </div>

            <div className="w-full pl-20 md:pl-0 md:w-[45%]">
              <div className="bg-white p-6 rounded-2xl border border-[#EADDCD] shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(212,175,55,0.08)] transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent to-[#CFA052] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <label className="block text-xs uppercase tracking-[0.2em] text-[#CFA052] mb-3 font-semibold md:hidden">01. Context</label>
                <div className="flex items-center gap-4">
                  <span className="text-[#8A8A8A] font-light italic shrink-0">Keywords:</span>
                  <input
                    type="text"
                    placeholder="e.g. Polki, Choker, Bridal..."
                    className="w-full bg-transparent border-b border-[#EADDCD] p-2 text-[#2A2A2A] focus:outline-none focus:border-[#CFA052] placeholder:text-[#D1D1D1] font-light transition-colors"
                  />
                  <ArrowRight className="text-[#D1D1D1] group-hover:text-[#CFA052] transition-colors shrink-0" size={20} strokeWidth={1.5} />
                </div>
              </div>
            </div>
          </div>

          {/* Step 02: Explanation */}
          <div className="relative flex flex-col md:flex-row-reverse items-center md:justify-between group">
            <div className="hidden md:block md:w-[45%] text-left pl-12 relative">
              <span className="absolute -left-8 top-1/2 -translate-y-1/2 text-[120px] font-serif text-[#F8F7F5] font-bold z-0 pointer-events-none select-none">02</span>
              <h3 className="text-2xl font-serif text-[#1A1A1A] relative z-10 mb-2">Explain Addition</h3>
              <p className="text-sm text-[#8A8A8A] tracking-wide">Provide AI reasoning</p>
            </div>

            {/* Center Node */}
            <div className="absolute left-0 md:left-1/2 w-12 h-12 rounded-full bg-white border border-[#CFA052] shadow-[0_0_20px_rgba(212,175,55,0.2)] md:-translate-x-1/2 flex items-center justify-center z-10">
              <MessageSquare className="text-[#CFA052] w-5 h-5" strokeWidth={1.5} />
            </div>

            <div className="w-full pl-20 md:pl-0 md:w-[45%] text-right">
              <div className="bg-white p-6 rounded-2xl border border-[#EADDCD] shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(212,175,55,0.08)] transition-all duration-500 relative overflow-hidden text-left">
                <div className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent to-[#CFA052] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <label className="block text-xs uppercase tracking-[0.2em] text-[#CFA052] mb-3 font-semibold md:hidden">02. Explain Addition</label>
                <div className="relative">
                  <textarea
                    placeholder="Type your explanation here to train the agent..."
                    rows="3"
                    className="w-full bg-[#FBFBFA] border border-[#EADDCD] rounded-xl p-4 text-[#2A2A2A] focus:outline-none focus:border-[#CFA052] focus:ring-1 focus:ring-[#CFA052] placeholder:text-[#D1D1D1] font-light resize-none transition-all shadow-inner"
                  />
                  <div className="absolute bottom-4 right-4 bg-white rounded-full p-2 shadow-sm border border-[#EADDCD]">
                    <ArrowRight className="text-[#D1D1D1] group-hover:text-[#CFA052] transition-colors" size={16} strokeWidth={2} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Step 03: Product Details */}
          <div className="relative flex flex-col md:flex-row items-center md:justify-between group">
            <div className="hidden md:block md:w-[45%] text-right pr-12 relative">
              <span className="absolute -right-8 top-1/2 -translate-y-1/2 text-[120px] font-serif text-[#F8F7F5] font-bold z-0 pointer-events-none select-none">03</span>
              <h3 className="text-2xl font-serif text-[#1A1A1A] relative z-10 mb-2">Product Sync</h3>
              <p className="text-sm text-[#8A8A8A] tracking-wide">Link inventory or media</p>
            </div>

            {/* Center Node */}
            <div className="absolute left-0 md:left-1/2 w-12 h-12 rounded-full bg-[#2A2A2A] border border-[#2A2A2A] shadow-[0_0_20px_rgba(0,0,0,0.2)] md:-translate-x-1/2 flex items-center justify-center z-10">
              <LinkIcon className="text-white w-5 h-5" strokeWidth={1.5} />
            </div>

            <div className="w-full pl-20 md:pl-0 md:w-[45%]">
              <div className="bg-white p-6 rounded-2xl border border-[#EADDCD] shadow-[0_10px_40px_rgba(0,0,0,0.03)] hover:shadow-[0_10px_40px_rgba(212,175,55,0.08)] transition-all duration-500 relative overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent to-[#2A2A2A] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <label className="block text-xs uppercase tracking-[0.2em] text-[#CFA052] mb-3 font-semibold md:hidden">03. Product/Reel Details</label>

                <div className="flex flex-col gap-5">
                  <div className="flex items-center gap-4">
                    <input
                      type="text"
                      placeholder="Title / MetaData"
                      className="flex-1 bg-transparent border-b border-[#EADDCD] p-2 text-[#2A2A2A] focus:outline-none focus:border-[#2A2A2A] placeholder:text-[#D1D1D1] font-light transition-colors"
                    />
                    <ArrowRight className="text-[#D1D1D1] group-hover:text-[#2A2A2A] transition-colors shrink-0" size={18} strokeWidth={1.5} />
                  </div>
                  <div className="flex items-center gap-4">
                    <input
                      type="text"
                      placeholder="Asset ID (e.g. SKU-1049)"
                      className="w-1/2 bg-transparent border-b border-[#EADDCD] p-2 text-[#2A2A2A] focus:outline-none focus:border-[#2A2A2A] placeholder:text-[#D1D1D1] font-light transition-colors"
                    />
                    <ArrowRight className="text-[#D1D1D1] group-hover:text-[#2A2A2A] transition-colors shrink-0" size={18} strokeWidth={1.5} />
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Final Action Button */}
      <div className="mt-20 flex justify-center">
        <button className="group relative px-10 py-4 bg-[#2A2A2A] text-white rounded-full overflow-hidden shadow-[0_10px_30px_rgba(0,0,0,0.15)] hover:shadow-[0_10px_40px_rgba(212,175,55,0.3)] transition-all duration-500">
          <div className="absolute inset-0 bg-gradient-to-r from-[#CFA052] to-[#D4AF37] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <span className="relative z-10 flex items-center gap-3 text-sm uppercase tracking-[0.2em] font-medium">
            <Sparkles size={16} /> Update Knowledge Base
          </span>
        </button>
      </div>

    </div>
  );
}

function DashboardTab() {
  const volumeData = [
    { day: 'Mon', queries: 120 }, { day: 'Tue', queries: 165 },
    { day: 'Wed', queries: 140 }, { day: 'Thu', queries: 210 },
    { day: 'Fri', queries: 180 }, { day: 'Sat', queries: 320 }, { day: 'Sun', queries: 90 }
  ];

  const latencyData = [
    { time: '09:00', latency: 1.2 }, { time: '12:00', latency: 1.5 },
    { time: '15:00', latency: 0.8 }, { time: '18:00', latency: 1.4 },
    { time: 'Now', latency: 1.1 }
  ];

  const interactions = [
    {
      time: "2 mins ago",
      aiTime: "1.1s",
      query: "What is the price of your gold bangles set? Do you have a 22-karat option with polki work?",
      answer: "Sat Sri Akal! 🙏 Our 22-karat gold bangle sets with polki work start from ₹48,000. We have 6 designs currently in stock — ranging from classic Punjabi kara-style to intricate meenakari pairs. Shall I share photos or book a showroom visit for you?"
    },
    {
      time: "18 mins ago",
      aiTime: "0.9s",
      query: "Can I get a ring resized? My finger size changed after pregnancy.",
      answer: "Of course! Dhera Singh Jewellers offers ring resizing for most designs. The service takes 3–5 working days and starts at ₹350. Please bring the ring to our shop with your purchase receipt if available. Want to schedule a drop-off time?"
    },
    {
      time: "45 mins ago",
      aiTime: "1.7s",
      query: "Do you make custom bridal jewellery sets? We have a wedding in February and need a full paranda, tikka, and necklace set.",
      answer: "Vadhayian! What a beautiful occasion 💛 Yes, we specialise in full bridal sets — paranda, maang tikka, necklace, earrings, kaleere and more. For a February wedding we'd recommend starting the design process now. I'm connecting you with our senior designer Gurpreet ji for a consultation. Shall I share her calendar?"
    }
  ];

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 border border-[#EADDCD] shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-xl">
          <p className="text-[10px] text-[#8A8A8A] uppercase tracking-wider font-semibold mb-1">{label}</p>
          <p className="text-sm text-[#CFA052] font-bold">
            {payload[0].value} {payload[0].name === 'latency' ? 'sec' : 'queries'}
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="space-y-12">

      {/* Metric Cards - Enhanced Styling */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard
          title="AI Answered Questions"
          value="1,492"
          icon={<Bot size={22} className="text-[#CFA052]" strokeWidth={1.5} />}
        />
        <StatCard
          title="Pending Human Interactions"
          value="08"
          icon={<User size={22} className="text-[#D9534F]" strokeWidth={1.5} />}
          alert
        />
        <StatCard
          title="Average Answering Time"
          value="1.4s"
          icon={<Clock size={22} className="text-[#CFA052]" strokeWidth={1.5} />}
        />
      </div>

      {/* Contextual Data - Intuitive Interactive Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

        {/* Interactive Bar Chart */}
        <div className="lg:col-span-2 bg-gradient-to-b from-white to-[#FDFBF7] rounded-3xl p-8 border border-[#EADDCD]/60 shadow-sm relative group flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm uppercase tracking-[0.2em] text-[#8A8A8A] font-medium flex items-center gap-3">
              <BarChart3 size={16} className="text-[#CFA052]" /> Query Volume
            </h3>
          </div>
          <div className="h-64 mt-6 w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={volumeData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0EBE1" />
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8A8A8A', fontWeight: 500 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8A8A8A' }} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F8F7F5', radius: 4 }} />
                <Bar dataKey="queries" radius={[4, 4, 0, 0]} maxBarSize={40}>
                  {volumeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 5 ? '#D4AF37' : '#EADDCD'} className="transition-all duration-300 hover:opacity-80" />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Interactive Area Chart */}
        <div className="lg:col-span-3 bg-gradient-to-b from-white to-[#FDFBF7] rounded-3xl p-8 border border-[#EADDCD]/60 shadow-sm relative group flex flex-col">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm uppercase tracking-[0.2em] text-[#8A8A8A] font-medium flex items-center gap-3">
              <Activity size={16} className="text-[#CFA052]" /> Response Latency
            </h3>
            <span className="text-[10px] uppercase tracking-widest text-[#2A2A2A] border border-[#EADDCD] bg-white px-4 py-1.5 rounded-full font-medium shadow-sm">Real-time</span>
          </div>
          <div className="h-64 mt-6 w-full relative z-10">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={latencyData} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLatency" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#CFA052" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#CFA052" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F0EBE1" />
                <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8A8A8A', fontWeight: 500 }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#8A8A8A' }} />
                <Tooltip content={<CustomTooltip />} />
                <Area
                  type="monotone"
                  dataKey="latency"
                  stroke="#CFA052"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorLatency)"
                  activeDot={{ r: 6, fill: '#CFA052', stroke: '#fff', strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Rich Threaded Interaction Log */}
      <div className="bg-white rounded-3xl border border-[#EADDCD]/60 shadow-[0_15px_50px_rgba(0,0,0,0.02)] p-8 md:p-12 relative overflow-hidden">

        {/* Subtle Watermark */}
        <div className="absolute -right-10 -top-10 text-[150px] font-serif text-[#F8F7F5] font-bold pointer-events-none select-none">Log</div>

        <h3 className="text-2xl font-serif text-[#1A1A1A] flex items-center gap-4 mb-12 relative z-10">
          <span className="w-10 h-[1px] bg-[#CFA052]"></span>
          Live Activity Feed
        </h3>

        <div className="pl-6 md:pl-10 border-l-2 border-[#EADDCD]/50 space-y-14 relative z-10">

          {interactions.map((log, index) => (
            <div key={index} className="relative">
              {/* Timeline Node */}
              <div className="absolute -left-[31px] md:-left-[47px] top-1 w-4 h-4 rounded-full bg-white border-[3px] border-[#CFA052] shadow-[0_0_12px_rgba(212,175,55,0.3)]" />

              <div className="flex flex-col gap-5">

                {/* User Query Box */}
                <div className="bg-[#FBFBFA] border border-[#EADDCD] p-6 md:p-7 rounded-2xl rounded-tl-none shadow-sm relative hover:border-[#CFA052]/40 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#2A2A2A] flex items-center justify-center shadow-md">
                        <User size={18} className="text-white" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-[#2A2A2A] uppercase tracking-wider">Customer</span>
                        <span className="block text-[11px] text-[#8A8A8A] mt-0.5">{log.time}</span>
                      </div>
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-[#8A8A8A] bg-white border border-[#EADDCD] px-3 py-1.5 rounded-full font-semibold shadow-sm">Query</span>
                  </div>
                  <p className="text-[#1A1A1A] font-serif text-lg md:text-xl leading-relaxed">
                    "{log.query}"
                  </p>
                </div>

                {/* AI Answer Box */}
                <div className="bg-gradient-to-br from-white to-[#FDFBF7] border border-[#CFA052]/30 p-6 md:p-7 rounded-2xl rounded-bl-none shadow-[0_8px_30px_rgba(212,175,55,0.06)] relative ml-4 md:ml-12 hover:border-[#CFA052]/60 transition-colors">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4AF37] to-[#CFA052] flex items-center justify-center shadow-md">
                        <Bot size={18} className="text-white" />
                      </div>
                      <div>
                        <span className="block text-xs font-bold text-[#CFA052] uppercase tracking-wider">AI Agent</span>
                        <span className="block text-[11px] text-[#8A8A8A] mt-0.5">{log.time} • <span className="text-[#CFA052] font-medium">{log.aiTime}</span></span>
                      </div>
                    </div>
                    <span className="text-[10px] uppercase tracking-widest text-[#10B981] bg-[#10B981]/10 border border-[#10B981]/20 px-3 py-1.5 rounded-full font-bold flex items-center gap-1.5">
                      <CheckCircle2 size={12} strokeWidth={2.5} /> Answered
                    </span>
                  </div>
                  <p className="text-[#4A4A4A] font-light text-base md:text-lg leading-relaxed">
                    {log.answer}
                  </p>
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>

    </div>
  );
}

function TipsTab() {
  return (
    <div className="max-w-5xl mx-auto h-[80vh] flex flex-col relative z-10">

      <div className="flex-1 bg-white rounded-[2rem] border border-[#EADDCD] flex flex-col overflow-hidden relative shadow-[0_30px_60px_rgba(0,0,0,0.05)]">

        {/* Premium Light Chat Header */}
        <div className="bg-[#FBFBFA] border-b border-[#EADDCD] p-6 flex items-center justify-between shrink-0 relative z-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center border border-[#EADDCD] shadow-sm">
              <Sparkles className="text-[#CFA052]" size={20} />
            </div>
            <div>
              <h3 className="text-[#1A1A1A] font-serif text-xl tracking-wide">Marketing Concierge</h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF50] animate-pulse"></span>
                <span className="text-[#8A8A8A] text-[10px] uppercase tracking-widest font-semibold">Online & Ready</span>
              </div>
            </div>
          </div>
        </div>

        {/* Chat Canvas */}
        <div className="flex-1 overflow-y-auto p-6 md:p-10 space-y-10 relative z-10 custom-scrollbar bg-gradient-to-b from-white to-[#FCFDFD]">

          {/* AI Message 1 */}
          <div className="flex items-end gap-4 w-full">
            <div className="w-8 h-8 rounded-full bg-[#F8F7F5] border border-[#EADDCD] flex items-center justify-center shrink-0 mb-1">
              <Sparkles className="text-[#CFA052] w-3 h-3" />
            </div>
            <div className="bg-[#FBFBFA] border border-[#EADDCD] p-6 rounded-2xl rounded-bl-sm max-w-[80%] text-[#2A2A2A] text-sm md:text-base font-light leading-relaxed shadow-sm">
              Hi, Dhera Singh Jewellers, Are you ready to post a post/reel/story?
            </div>
          </div>

          {/* Human Message 1 */}
          <div className="flex items-end gap-4 flex-row-reverse w-full">
            <div className="w-8 h-8 rounded-full bg-[#2A2A2A] flex items-center justify-center shrink-0 mb-1 shadow-md">
              <User className="text-white w-4 h-4" />
            </div>
            <div className="bg-[#2A2A2A] border border-[#1A1A1A] p-6 rounded-2xl rounded-br-sm max-w-[80%] flex flex-col gap-5 shadow-lg">
              <span className="text-white font-light text-sm md:text-base">Yes, let's put a post on a very beautiful bracelet.</span>

              {/* Premium Image Framing - Clean & Crisp */}
              <div className="relative group overflow-hidden rounded-xl p-1 bg-white">
                <img
                  src="image_d31833.png"
                  alt="Luxury Diamond and Gold Bracelet"
                  className="w-full sm:w-96 max-h-80 object-cover rounded-lg"
                />
              </div>
            </div>
          </div>

          {/* AI Message 2 */}
          <div className="flex items-end gap-4 w-full">
            <div className="w-8 h-8 rounded-full bg-[#F8F7F5] border border-[#EADDCD] flex items-center justify-center shrink-0 mb-1">
              <Sparkles className="text-[#CFA052] w-3 h-3" />
            </div>
            <div className="bg-[#FBFBFA] border border-[#EADDCD] p-6 rounded-2xl rounded-bl-sm max-w-[80%] shadow-sm">
              <p className="text-[#2A2A2A] text-sm md:text-base font-light leading-relaxed">
                Now we are talking. This is a beautiful piece which is just too good not to showcase.
                <br /><br />
                Although these tips that I'm suggesting will help you in posting this:
                <span className="block mt-5 pl-5 border-l-2 border-[#CFA052] bg-white p-4 rounded-r-lg text-[#4A4A4A] italic text-sm shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                  {/* Now we are talking! 🔥 This bracelet is too good not to post. Here's everything you need: */}
                  📸 Camera & Recording

                  Lay the bracelet flat on dark velvet and shoot from directly above with portrait mode — let the gold catch the light. For the reel, open with a close-up and slowly pull back to reveal the full piece. Keep it 7–15 seconds, shoot in natural light or a warm ring light.
                  🎵 Punjabi Songs

                  Laung Laachi – Mannat Noor / Nach Punjaban – Harrdy Sandhu / Koka – Karan Aujla
                  ✍️ Caption

                  Some things fade. A Dhera Singh bracelet doesn't. 💛 Handcrafted for the ones who deserve only gold. DM us to make it yours.
                  📝 Reel Text

                  "When the gold speaks..." → "You listen 👑" → "Handcrafted. One of a kind." → "Dhera Singh Jewellers, Ludhiana" → "DM us 💛"
                  # Hashtags

                  #DheraSinghJewellers #PunjabiJewellery #GoldBracelet #BridalJewelry #LudhianaJewellers #22KaratGold #HandcraftedJewellery #DesiGlam #PunjabiBride #JewelleryLover #WeddingJewellery #BraceletGoals #LudhianaFashion #PunjabiWedding #TraditionMeetsStyle
                </span>
              </p>
            </div>
          </div>
        </div>

        {/* Clean Input Area */}
        <div className="p-4 md:p-6 bg-white border-t border-[#EADDCD] flex gap-4 items-center shrink-0 relative z-10">
          <button className="p-3 text-[#8A8A8A] hover:text-[#CFA052] transition-colors rounded-full hover:bg-[#F8F7F5]">
            <ImageIcon size={22} strokeWidth={1.5} />
          </button>
          <div className="flex-1 relative">
            <input
              type="text"
              placeholder="Type your message..."
              className="w-full bg-[#FBFBFA] border border-[#EADDCD] rounded-full px-6 py-4 text-sm focus:outline-none focus:border-[#CFA052] text-[#2A2A2A] placeholder:text-[#A1A1A1] font-light transition-all shadow-inner"
              readOnly
            />
          </div>
          <button className="p-4 bg-[#2A2A2A] text-white rounded-full hover:bg-[#1A1A1A] transition-colors shadow-md">
            <Send size={18} className="ml-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, alert = false }) {
  return (
    <div className={`relative p-6 md:p-8 rounded-3xl border shadow-sm group overflow-hidden transition-all duration-500 hover:-translate-y-1 ${alert
        ? 'bg-gradient-to-br from-white to-red-50/40 border-red-100 hover:border-red-200 hover:shadow-[0_10px_30px_rgba(217,83,79,0.1)]'
        : 'bg-gradient-to-br from-white to-[#F8F7F5] border-[#EADDCD]/60 hover:border-[#CFA052]/40 hover:shadow-[0_10px_30px_rgba(212,175,55,0.08)]'
      }`}>

      <div className="flex justify-between items-start mb-8 relative z-10">
        <div className={`p-3 rounded-2xl border shadow-sm ${alert ? 'bg-red-50 border-red-100' : 'bg-white border-[#EADDCD]'}`}>
          {icon}
        </div>
        {alert && (
          <span className="text-[9px] uppercase tracking-widest text-red-600 bg-red-50 border border-red-100 px-3 py-1.5 rounded-full font-bold animate-pulse">
            Attention Needed
          </span>
        )}
      </div>

      <div className="relative z-10">
        <div className="flex items-end gap-3 mb-1">
          <span className="text-4xl md:text-5xl font-serif text-[#1A1A1A]">{value}</span>
        </div>
        <h4 className="text-[#8A8A8A] font-medium text-[10px] md:text-xs uppercase tracking-[0.2em] mt-3">{title}</h4>
      </div>
    </div>
  );
}