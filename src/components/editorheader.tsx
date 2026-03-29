import SaveButton from "../components/ui/savebutton";

export default function EditorHeader({
    fileName,
    isDirty,
    saving,
    onSave,
}: any) {
    return (
        <div className="flex justify-between items-center px-4 py-2 border-b border-zinc-800 bg-zinc-900">

            {/* File name + unsaved indicator */}
            <div className="flex items-center gap-2 text-zinc-300">
                <span>{fileName}</span>
                {isDirty && <span className="text-orange-400">●</span>}
            </div>

            {/* Actions */}
            <SaveButton onSave={onSave} isDirty={isDirty} saving={saving} />
        </div>
    );
}