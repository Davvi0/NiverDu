import { motion, useReducedMotion } from "framer-motion";
const lines = [
  "M91 222 C89 190 84 164 91 137 C96 113 98 95 94 79",
  "M91 184 C67 183 51 167 46 149 C66 151 82 164 91 184",
  "M88 162 C106 157 120 141 120 125 C102 133 92 144 88 162",
  "M91 212 C108 201 119 189 120 173 C101 181 92 195 91 212",
  "M94 86 C77 84 61 74 57 60 C54 49 57 38 62 31 C68 46 80 56 94 68",
  "M94 86 C107 84 122 74 128 62 C134 49 130 37 124 29 C120 46 108 58 96 68",
  "M94 81 C82 69 79 47 84 31 C87 22 92 15 97 11 C99 31 107 49 104 65 C102 74 99 80 94 81",
  "M94 84 C79 96 57 97 42 89 C35 86 31 80 28 74 C48 80 58 64 73 67 C84 69 91 76 94 84",
  "M96 84 C110 97 130 98 145 91 C153 87 157 81 160 74 C139 79 131 65 116 68 C106 70 99 77 96 84",
  "M94 83 C83 92 78 107 83 120 C86 128 92 132 96 135 C95 119 111 109 105 96 C103 90 99 85 94 83",
  "M94 82 C85 74 74 65 67 49",
  "M97 80 C107 71 116 60 122 43",
  "M95 75 C94 57 93 42 96 25",
  "M85 83 C67 83 52 88 40 81",
  "M105 84 C119 85 136 91 149 82",
  "M95 91 C90 103 93 116 95 124",
  "M93 81 L81 54",
  "M95 80 L101 48",
  "M97 82 L114 57",
  "M80 52 C74 48 77 45 82 48 C87 51 85 55 80 52",
  "M100 47 C96 42 100 39 104 43 C108 47 104 50 100 47",
  "M114 56 C111 51 115 48 119 52 C122 56 118 59 114 56",
  "M91 181 C79 168 66 160 53 155",
  "M90 158 C101 147 109 138 116 131",
  "M92 208 C103 198 111 188 117 179",
  "M95 115 C67 119 50 111 39 97",
  "M69 116 C57 119 46 117 39 110 C52 106 62 109 69 116",
  "M95 113 C118 119 136 110 146 99",
  "M120 114 C132 118 144 115 151 107 C136 105 126 108 120 114",
];
export function Lilies({
  className = "",
  animate = false,
}: {
  className?: string;
  animate?: boolean;
}) {
  const reduced = useReducedMotion();
  return (
    <svg
      className={className}
      viewBox="0 0 185 235"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="1.05"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {lines.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          initial={animate && !reduced ? { pathLength: 0, opacity: 0 } : false}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: reduced ? 0 : 1.2,
            delay: reduced ? 0 : 0.35 + i * 0.022,
            ease: "easeOut",
          }}
        />
      ))}
      <circle cx="86" cy="74" r=".7" fill="currentColor" />
      <circle cx="102" cy="75" r=".7" fill="currentColor" />
      <circle cx="89" cy="65" r=".6" fill="currentColor" />
      <circle cx="108" cy="82" r=".6" fill="currentColor" />
    </svg>
  );
}
