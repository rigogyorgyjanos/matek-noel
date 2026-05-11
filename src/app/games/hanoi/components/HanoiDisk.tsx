interface HanoiDiskProps {
  size: number;
}

const widthMap: Record<number, string> = {
  1: "w-10 sm:w-16",
  2: "w-16 sm:w-24",
  3: "w-24 sm:w-32",
  4: "w-28 sm:w-40",
  5: "w-32 sm:w-48",
  6: "w-36 sm:w-56",
};

const colorMap: Record<number, string> = {
  1: "bg-red-400",
  2: "bg-blue-400",
  3: "bg-green-400",
  4: "bg-yellow-400",
  5: "bg-pink-400",
  6: "bg-purple-400",
};

export function HanoiDisk({
  size,
}: HanoiDiskProps) {
  return (
    <div
      className={`
        ${widthMap[size]}
        ${colorMap[size]}

        h-6
        sm:h-8

        rounded-full
        shadow-md

        transition-all
        duration-200
      `}
    />
  );
}