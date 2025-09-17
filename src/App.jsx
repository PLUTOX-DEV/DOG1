// src/App.jsx
import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Rocket,
  Zap,
  Users,
  Shield,
  Map,
  Copy,
  Check,
  Twitter,
  Send,
  Coins,
  Image as ImageIcon,
} from "lucide-react";

export default function App() {
  const wallet = "H1LJXXSRBjcaNEFSj645JzcQYeYNUGfanBd75ZaVNdPE";
  const [copied, setCopied] = useState(false);

  const copyWallet = async () => {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(wallet);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // Card wrapper with glow
  const Card = ({ children, className = "", ...props }) => (
    <motion.div
      {...props}
      className={`rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg shadow-xl hover:shadow-[0_0_25px_rgba(168,85,247,0.4)] hover:scale-[1.02] transition ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      {children}
    </motion.div>
  );

  const visionPoints = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Empower Holders",
      text: "Governance rights and DAO-driven decisions for true decentralization.",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Leverage Solana",
      text: "Fast, scalable, and low-fee transactions ⚡ on Solana.",
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Transparency",
      text: "Community trust through open communication and fair practices.",
    },
  ];

  const roadmap = [
    {
      step: "Launch & Community",
      icon: <Rocket className="w-4 h-4" />,
      done: true,
      detail: "Social channels, airdrops, early partnerships.",
    },
    {
      step: "Ecosystem Expansion",
      icon: <Coins className="w-4 h-4" />,
      done: false,
      detail: "Staking, NFTs, and DAO governance.",
    },
    {
      step: "Regulatory Advocacy",
      icon: <Shield className="w-4 h-4" />,
      done: false,
      detail: "Promoting fair and responsible crypto regulation.",
    },
    {
      step: "Future Growth",
      icon: <Zap className="w-4 h-4" />,
      done: false,
      detail: "Cross-chain expansion, partnerships, more utility.",
    },
  ];

  const gallery = ["/gallery1.jpg", "/gallery2.jpg", "/gallery3.jpg", "/gallery4.jpg"];

  return (
    <div className="relative flex flex-col min-h-screen bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 text-white overflow-hidden">
      {/* Background Orbs */}
      <motion.div
        className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-purple-600/30 blur-3xl"
        animate={{ x: [0, 40, -40, 0], y: [0, 30, -30, 0] }}
        transition={{ repeat: Infinity, duration: 18, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-[-150px] right-[-120px] w-[500px] h-[500px] rounded-full bg-cyan-400/20 blur-3xl"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ repeat: Infinity, duration: 14, ease: "easeInOut" }}
      />

      {/* Hero */}
      <header className="relative z-10 flex items-center justify-center text-center py-20 px-6">
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl px-8 py-12 rounded-3xl border border-white/10 backdrop-blur-xl bg-black/40 relative overflow-hidden"
        >
          {/* Animated Solana-style bars */}
          <motion.div
            className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-purple-400 via-pink-400 to-cyan-400 opacity-20 blur-2xl rounded-full"
            animate={{ rotate: [0, 360] }}
            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          />
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight bg-gradient-to-r from-purple-400 via-pink-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-[0_0_15px_rgba(192,132,252,0.6)]">
            DOG1 🚀🐕
          </h1>
          <p className="mt-4 text-lg text-neutral-200">
            Community-powered Solana token for the underdogs. Fast ⚡, fun 🎉, and built for the future.
          </p>
        </motion.div>
      </header>

      <main className="relative z-10 max-w-6xl w-full mx-auto px-6 pb-24">
        {/* Overview */}
        <Card>
          <h2 className="text-2xl font-bold flex items-center gap-2 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            <Rocket /> Overview
          </h2>
          <p className="mt-4 text-neutral-200 leading-relaxed">
            DOG1 is not just a meme token — it’s a movement. Every cycle has its underdog, and DOG1 aims to empower its
            community through innovation, growth, and responsible decentralization.
          </p>
        </Card>

        {/* Vision */}
        <section className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {visionPoints.map((v, i) => (
            <Card key={i}>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 rounded-lg bg-gradient-to-r from-purple-400 to-cyan-400 text-black shadow-md">
                  {v.icon}
                </div>
                <h3 className="font-semibold text-lg">{v.title}</h3>
              </div>
              <p className="text-neutral-300 text-sm">{v.text}</p>
            </Card>
          ))}
        </section>

        {/* Roadmap */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-6 flex items-center gap-2">
            <Map /> Roadmap
          </h2>
          <div className="space-y-6 relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-400 to-cyan-400" />
            {roadmap.map((r, i) => (
              <motion.div
                key={i}
                className="flex items-start gap-4 relative"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div
                  className={`w-8 h-8 flex items-center justify-center rounded-full border-2 ${
                    r.done
                      ? "bg-gradient-to-r from-purple-400 to-cyan-400 border-transparent"
                      : "bg-neutral-800 border-neutral-600"
                  }`}
                >
                  {r.icon}
                </div>
                <div>
                  <h3 className={`font-semibold ${r.done ? "text-cyan-300" : "text-neutral-200"}`}>{r.step}</h3>
                  <p className="text-neutral-400 text-sm">{r.detail}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Gallery */}
        <section className="mt-12">
          <h2 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-6 flex items-center gap-2">
            <ImageIcon /> Community Gallery
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {gallery.map((src, i) => (
              <motion.div
                key={i}
                className="overflow-hidden rounded-xl border border-white/10 relative group"
                whileHover={{ scale: 1.05 }}
              >
                <img src={src} alt={`Gallery ${i + 1}`} className="w-full h-52 object-cover transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center text-lg font-bold text-white">
                  🚀 Meme {i + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Wallet + CTA */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-3">
              Join the Movement
            </h2>
            <p className="text-neutral-200 text-sm">
              Be part of the DOG1 fam. Join the Telegram, follow on X, and spread the word 🐕🔥.
            </p>
            <div className="mt-4 flex gap-3">
              <a
                href="https://t.me/DOG1_Sol"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-400 to-cyan-400 text-black font-bold flex items-center gap-2 animate-pulse"
              >
                <Send className="w-4 h-4" /> Telegram
              </a>
              <a
                href="https://x.com/dogwifbritain?s=21"
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-pink-400 to-purple-400 text-black font-bold flex items-center gap-2 hover:scale-105 transition"
              >
                <Twitter className="w-4 h-4" /> X
              </a>
            </div>
          </Card>

          <Card>
            <p className="text-xs text-neutral-400">Wallet Address</p>
            <div className="mt-2 flex items-center gap-3">
              <div className="flex-1 rounded-xl bg-black/40 border border-white/10 p-3 text-sm break-all">
                {wallet}
              </div>
              <button
                onClick={copyWallet}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-purple-400 text-black font-semibold hover:scale-105 transition"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copied ? "Copied!" : "Copy"}
              </button>
            </div>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-6 text-center text-sm text-neutral-400">
        © {new Date().getFullYear()} DOG1 — Made with ❤️ & ⚡ on{" "}
        <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent font-semibold">
          Solana
        </span>
      </footer>
    </div>
  );
}
