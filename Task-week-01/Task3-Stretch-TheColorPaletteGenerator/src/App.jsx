import { useState } from "react";

function generateRandomColor() {
  const chars = "0123456789ABCDEF";
  let color = "#";

  for (let i = 0; i < 6; i++) {
    color += chars[Math.floor(Math.random() * 16)];
  }

  return color;
}

function createPalette(count = 4) {
  const newPalette = [];

  for (let i = 0; i < count; i++) {
    newPalette.push(generateRandomColor());
  }

  return newPalette;
}

export default function App() {
  const [colors, setColors] = useState(() => createPalette());
  const [copiedColor, setCopiedColor] = useState("");

  function generatePalette() {
    setColors(createPalette());
    setCopiedColor("");
  }

  async function copyToClipboard(color) {
    try {
      await navigator.clipboard.writeText(color);
      setCopiedColor(color);

      setTimeout(() => {
        setCopiedColor("");
      }, 1500);
    } catch (error) {
      console.error("Failed to copy color:", error);
    }
  }

  return (
    <div className="min-h-screen bg-slate-100 px-6 py-10">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-slate-800">
            Color Palette Generator
          </h1>
          <p className="mt-2 text-slate-600">
            Generate random colors and click any swatch to copy its hex code.
          </p>
        </div>

        <div className="mb-8 flex justify-center">
          <button
            onClick={generatePalette}
            className="rounded-xl bg-slate-800 px-6 py-3 text-white transition hover:bg-slate-700"
          >
            Generate Palette
          </button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {colors.map((color, index) => (
            <div
              key={index}
              onClick={() => copyToClipboard(color)}
              className="cursor-pointer overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className="relative flex h-52 w-full flex-col items-center justify-center text-center text-white"
                style={{ backgroundColor: color }}
              >
                <span className="text-lg font-semibold drop-shadow-md">
                  {color}
                </span>

                {copiedColor === color && (
                  <span className="absolute bottom-4 rounded-full bg-white/90 px-3 py-1 text-xs text-slate-800 shadow">
                    Copied!
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}