import { useEffect } from "react";

export default function useAutoSave({
    value,
    onSave,
    delay = 12000, // 12 sec (between 10–15)
}: any) {
    useEffect(() => {
        if (!value) return;

        const handler = setTimeout(() => {
            onSave();
        }, delay);

        return () => clearTimeout(handler);
    }, [value]);
}