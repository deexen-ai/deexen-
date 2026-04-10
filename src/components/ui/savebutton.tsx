import { Save } from "lucide-react";

export default function SaveButton({ onSave, isDirty, saving }: any) {
    return (
        <button
            onClick={onSave}
            disabled={!isDirty || saving}
            className={`
        flex items-center gap-2 px-4 py-1.5 rounded-xl text-sm font-bold text-white
        transition-all duration-200
        ${isDirty
                    ? "bg-orange-500 hover:bg-orange-600 shadow-md shadow-orange-500/20"
                    : "bg-zinc-700 opacity-60 cursor-not-allowed"
                }
      `}
        >
            <Save size={16} />
            {saving ? "Saving..." : "Save"}
        </button>
    );
}