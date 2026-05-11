import { HanoiDisk } from "./HanoiDisk";

interface HanoiTowerProps {
    disks: number[];
    onClick: () => void;
    isSelected: boolean;
}

export function HanoiTower({
    disks,
    onClick,
    isSelected,
}: HanoiTowerProps) {
    return (
        <button
            onClick={onClick}
            className={`
        relative
        flex
        h-72
        w-[30%]
        min-w-25
        max-w-45
        flex-col-reverse
        items-center
        rounded-3xl
        border-4
        bg-white
        p-2
        transition-all
        duration-200

        ${isSelected
                    ? "scale-105 border-blue-500"
                    : "border-slate-200"
                }
      `}
        >
            {/* rúd */}
            <div
                className="
          absolute
          bottom-8
          h-44
          w-3
          rounded-full
          bg-slate-400
        "
            />

            {/* talp */}
            <div
                className="
          absolute
          bottom-4
          h-4
          w-[80%]
          rounded-full
          bg-slate-500
        "
            />

            {/* korongok */}
            <div className="absolute bottom-8 flex flex-col-reverse items-center gap-2">
                {disks.map((disk) => (
                    <HanoiDisk
                        key={disk}
                        size={disk}
                    />
                ))}
            </div>
        </button>
    );
}