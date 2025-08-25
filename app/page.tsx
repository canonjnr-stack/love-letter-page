
// app/page.tsx
import Image from "next/image";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-pink-50 overflow-hidden text-center p-6">
      {/* Background faint overlay */}
      <div className="absolute inset-0 opacity-15 z-0">
        <Image
          src="/overlay.png" // <-- place your uploaded image here in /public as overlay.png
          alt="Background Overlay"
          fill
          className="object-cover"
          priority
        />
      </div>

      {/* Floating hearts animation */}
      <div className="absolute inset-0 z-10 pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-pink-400"
            initial={{ y: "100vh", opacity: 0 }}
            animate={{
              y: ["100vh", "-20vh"],
              opacity: [0, 1, 0],
              x: [Math.random() * window.innerWidth, Math.random() * window.innerWidth],
            }}
            transition={{
              duration: 10 + Math.random() * 10,
              repeat: Infinity,
              delay: Math.random() * 5,
            }}
          >
            ❤️
          </motion.div>
        ))}
      </div>

      {/* Content container */}
      <div className="relative z-20 bg-white/70 backdrop-blur-lg rounded-2xl shadow-lg p-6 max-w-lg">
        <h1 className="text-2xl font-bold text-pink-600 mb-4">💌 For My Likkle Spoon</h1>
        <p className="text-base text-gray-800 leading-relaxed whitespace-pre-line">
          My sweetest Likkle Spoon 🍍💜,{`

`}
          A whole year, can you believe it? 365 days of laughter, music,
          “purple pants,” endless Alabus, and a love that keeps growing kakhulu kaninzi 😍🥰.{`

`}
          From the very first moment, you’ve been my happiness, my peace, and my fire.
          I call you Likkle, GAT, my Spoon — but the truth is, you’re thee bestest in every way.{`

`}
          You’ve made me feel loved, appreciated, and seen in ways I never thought possible.
          You’re my safe place, my pineapple sunshine 💛, my forever purple heart when I miss you 💜,
          and my deepest red love ❤️.{`

`}
          MUSIC MONDAYS WITH LIKKLE & BIGG 🎶 will always be our soundtrack,
          but you are my favorite song, my forever playlist.
          Every note reminds me how lucky I am to have you.{`

`}
          Even with distance between us today, know that my heart is sitting right next to you —
          whispering Alabu… Alabu kakhulu kaninzi 🥹🥰.{`

`}
          Here’s to us, to year one, and to the lifetime we still have ahead.{`

`}
          Forever your Bigg, your Zen. ❤️💜💛
        </p>

        {/* Playlist embed */}
        <div className="mt-6">
          <iframe
            src="https://open.spotify.com/embed/playlist/4yQBqxCZQc0CV6JCVc0YH8?utm_source=generator"
            width="100%"
            height="152"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
            className="rounded-xl shadow"
          ></iframe>
        </div>
      </div>
    </div>
  );
}
