import { useState, useEffect } from "react";
import EditorHeader from "../components/layout/editorheader";

import useAutoSave from "../hooks/useAutoSave";
import toast, { Toaster } from "react-hot-toast";

export default function EditorPage() {
    const [code, setCode] = useState("");
    const [isDirty, setIsDirty] = useState(false);
    const [saving, setSaving] = useState(false);

    // 🔥 Save Function
    const handleSave = async () => {
        if (!isDirty) return;

        setSaving(true);

        // simulate API/local save
        await new Promise((res) => setTimeout(res, 800));

        localStorage.setItem("code", code);

        setSaving(false);
        setIsDirty(false);

        toast.success("Saved successfully ✨");
    };

    // 🔥 Auto Save Hook
    useAutoSave({
        value: code,
        onSave: handleSave,
        delay: 12000,
    });

    // 🔥 Load saved code
    useEffect(() => {
        const saved = localStorage.getItem("code");
        if (saved) setCode(saved);
    }, []);

    // 🔥 Ctrl + S Support
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if ((e.ctrlKey || e.metaKey) && e.key === "s") {
                e.preventDefault();
                handleSave();
            }
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [code, isDirty]);

    return (
        <div className="h-screen bg-zinc-950 text-white flex flex-col">

            {/* Header */}
            <EditorHeader
                fileName="main.tsx"
                isDirty={isDirty}
                saving={saving}
                onSave={handleSave}
            />

            {/* Editor (replace with Monaco later if needed) */}
            <textarea
                value={code}
                onChange={(e) => {
                    setCode(e.target.value);
                    setIsDirty(true);
                }}
                className="flex-1 bg-zinc-950 p-4 outline-none font-mono text-sm"
                placeholder="Start coding..."
            />

            <Toaster position="bottom-right" />
        </div>
    );
}