# MEIHUA Y2K | 梅花易數

> 🔮 A Cyberpunk/Y2K styled implementation of the traditional Meihua Yishu divination system.
> 傳統梅花易數的賽博龐克風格演繹。

![Y2K Style](https://img.shields.io/badge/Style-Y2K%20%7C%20Cyberpunk-ff00ff)
![Tech](https://img.shields.io/badge/Tech-Next.js%20%7C%20TypeScript%20%7C%20Tailwind-00ffff)

## ⚡ Features (功能特色)

- **Cyberpunk UI**: High-contrast neon aesthetics with Y2K retro-futuristic vibes.
- **Dual Modes (雙模式起卦)**:
  - **Time-based (時間起卦)**: Automatically syncs with the temporal stream (current timestamp).
  - **Number-based (數字起卦)**: Input custom numeric sequences with robust validation.
    - Supports large numbers (up to `MAX_SAFE_INTEGER`).
    - Input validation for positive integers.
    - Error feedback system.
- **Visual Hexagrams (視覺化卦象)**: Dynamic rendering of Trigrams (Original/Mutual/Transformed).

## 🧬 Credits & References

This project allows the ancient wisdom of **Meihua Yishu (Plum Blossom Divination)** to meet the digital age.

Special thanks to **[muyen/meihua-yishu](https://github.com/muyen/meihua-yishu)** for providing the comprehensive core logic, algorithms, and the "Skill" framework concept that inspired this implementation.

## 🚀 Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Design**: Custom CSS for Neon/Glow effects

---

_Based on the philosophy of Change (I Ching). The digits evolve, but the Tao remains._
