import React, { useState, useEffect } from 'react';
import { FileCode, Search, GitBranch, Settings, Sparkles } from 'lucide-react';
import { cn } from '@/utils/cn';
import FileExplorer from '@/components/file-explorer/FileExplorer';
import CodeEditor from '@/components/editor/CodeEditor';
import Terminal from '@/components/terminal/Terminal';
import AIPanel from '@/components/ai-panel/AIPanel';
import { useFileStore, getFileBreadcrumbs } from '@/stores/useFileStore';



export default function WorkspacePage() {
    const [activeSidebarView, setActiveSidebarView] = useState('explorer');
    const [leftPanelWidth, setLeftPanelWidth] = useState(240);
    const [rightPanelWidth, setRightPanelWidth] = useState(320);
    const [terminalHeight, setTerminalHeight] = useState(200);
    const [isDragging, setIsDragging] = useState<'left' | 'right' | 'terminal' | null>(null);
    const [showRightPanel, setShowRightPanel] = useState(true);

    const { files, activeFileId, projectName } = useFileStore();
    const activeFilePath = activeFileId ? getFileBreadcrumbs(files, activeFileId) : null;

    useEffect(() => {
        if (activeSidebarView === 'ai') {
            setShowRightPanel(true);
        }
    }, [activeSidebarView]);

    const startResize = (direction: 'left' | 'right' | 'terminal') => (e: React.MouseEvent) => {
        e.preventDefault();
        setIsDragging(direction);
    };

    useEffect(() => {
        if (!isDragging) return;

        const onMouseMove = (e: MouseEvent) => {
            if (isDragging === 'left') {
                const newWidth = e.clientX - 48;
                if (newWidth > 150 && newWidth < 400) setLeftPanelWidth(newWidth);
            } else if (isDragging === 'right') {
                const newWidth = window.innerWidth - e.clientX;
                if (newWidth > 200 && newWidth < 500) setRightPanelWidth(newWidth);
            } else if (isDragging === 'terminal') {
                const newHeight = window.innerHeight - e.clientY - 22;
                if (newHeight > 100 && newHeight < window.innerHeight - 200) setTerminalHeight(newHeight);
            }
        };

        const onMouseUp = () => setIsDragging(null);

        window.addEventListener('mousemove', onMouseMove);
        window.addEventListener('mouseup', onMouseUp);
        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mouseup', onMouseUp);
        };
    }, [isDragging]);

    return (
        <div className={cn(
            "h-screen w-screen flex flex-col bg-[var(--bg-canvas)] overflow-hidden text-white font-sans",
            isDragging && "cursor-grabbing select-none"
        )}>
            {/* Luxury Title Bar */}
            <div className="h-[52px] flex-shrink-0 bg-transparent flex items-center px-6 text-xs select-none backdrop-blur-sm">
                <div className="flex items-center space-x-3 w-1/3">
                    <img src="/deexenlogo.png" alt="Deexen" className="h-6 filter drop-shadow-[0_0_8px_rgba(255,255,255,0.2)]" />
                    <span className="text-white font-bold text-sm tracking-wide">Deexen Workspace</span>
                </div>
                <div className="flex-1 flex items-center justify-center">
                    <div className="flex items-center space-x-2 bg-[var(--bg-surface)] px-5 py-1.5 rounded-full border border-[var(--border-default)] shadow-[0_4px_12px_rgba(0,0,0,0.2)] glass-panel">
                        <span className="text-[var(--text-secondary)] font-medium">{projectName}</span>
                        {activeFilePath && (
                            <>
                                <span className="text-[var(--border-default)]">/</span>
                                <span className="text-white font-medium">{activeFilePath}</span>
                            </>
                        )}
                    </div>
                </div>
                <div className="w-1/3 flex justify-end space-x-4 pr-2">
                    {/* Placeholder for top right actions */}
                </div>
            </div>

            {/* Main Layout Area - Floating Panels */}
            <div className="flex-1 flex overflow-hidden p-3 pt-0 gap-3">
                {/* Left Navigation (Activity Bar & Sidebar combined visually) */}
                <div className="flex h-full gap-3">
                    {/* Activity Bar - Floating */}
                    <div className="w-14 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl flex flex-col items-center py-4 shadow-[0_8px_24px_rgba(0,0,0,0.3)] glass-panel overflow-hidden">
                        {[
                            { id: 'explorer', icon: FileCode, label: 'Explorer' },
                            { id: 'search', icon: Search, label: 'Search' },
                            { id: 'git', icon: GitBranch, label: 'Source Control' },
                            { id: 'ai', icon: Sparkles, label: 'AI Assistant' },
                        ].map(item => (
                            <button
                                key={item.id}
                                onClick={() => setActiveSidebarView(item.id)}
                                title={item.label}
                                className={cn(
                                    "w-10 h-10 mb-2 rounded-xl flex items-center justify-center relative transition-all duration-300 group",
                                    activeSidebarView === item.id
                                        ? "bg-[rgba(45,91,117,0.3)] text-white shadow-inner"
                                        : "text-[var(--text-tertiary)] hover:bg-[var(--bg-surface-hover)] hover:text-white"
                                )}
                            >
                                {activeSidebarView === item.id && (
                                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 rounded-r-full bg-[var(--color-primary)] shadow-[0_0_8px_var(--color-primary)]" />
                                )}
                                <item.icon className={cn("w-5 h-5 transition-transform duration-300", activeSidebarView === item.id ? "scale-110" : "group-hover:scale-110")} />
                            </button>
                        ))}
                        
                        <div className="flex-1" />
                        
                        <button title="Settings" className="w-10 h-10 rounded-xl flex items-center justify-center text-[var(--text-tertiary)] hover:bg-[var(--bg-surface-hover)] hover:text-white transition-all duration-300 group">
                            <Settings className="w-5 h-5 group-hover:rotate-90 transition-transform duration-500" />
                        </button>
                    </div>

                    {/* Left Sidebar - Floating */}
                    <div
                        style={{ width: leftPanelWidth }}
                        className="flex-shrink-0 flex flex-col bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.3)] glass-panel relative overflow-hidden"
                    >
                        {/* Sidebar Header */}
                        <div className="h-12 flex items-center px-5 text-sm font-bold text-[var(--text-primary)] border-b border-[var(--border-muted)] bg-gradient-to-r from-[rgba(255,255,255,0.02)] to-transparent">
                            {activeSidebarView === 'explorer' && 'Explorer'}
                            {activeSidebarView === 'search' && 'Search'}
                            {activeSidebarView === 'git' && 'Source Control'}
                            {activeSidebarView === 'ai' && 'AI Assistant'}
                        </div>

                        {/* Sidebar Content */}
                        <div className="flex-1 overflow-auto p-2">
                            {activeSidebarView === 'explorer' && <FileExplorer />}
                            {activeSidebarView === 'search' && (
                                <div className="p-3">
                                    <div className="relative group">
                                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] group-focus-within:text-[var(--color-primary)] transition-colors" />
                                        <input
                                            className="w-full h-10 pl-9 pr-3 bg-[rgba(0,0,0,0.2)] border border-[var(--border-default)] rounded-xl text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-1 focus:ring-[var(--color-primary)] transition-all shadow-inner"
                                            placeholder="Search code..."
                                        />
                                    </div>
                                </div>
                            )}
                            {activeSidebarView === 'git' && (
                                <div className="p-4 text-sm text-[var(--text-tertiary)] flex flex-col items-center justify-center h-full">
                                    <div className="w-16 h-16 rounded-full bg-[rgba(0,0,0,0.2)] border border-[var(--border-muted)] flex items-center justify-center mb-4">
                                        <GitBranch className="w-8 h-8 opacity-50" />
                                    </div>
                                    <span className="font-medium">No pending changes</span>
                                </div>
                            )}
                            {activeSidebarView === 'ai' && (
                                <div className="p-4 text-sm text-[var(--text-tertiary)] flex flex-col items-center justify-center h-full">
                                    <div className="w-16 h-16 rounded-full bg-[rgba(0,0,0,0.2)] border border-[var(--border-muted)] flex items-center justify-center mb-4 relative overflow-hidden">
                                        <div className="absolute inset-0 bg-[var(--color-primary)] opacity-10 animate-pulse" />
                                        <Sparkles className="w-8 h-8 opacity-70 text-[var(--color-primary)]" />
                                    </div>
                                    <span className="font-medium">AI panel active on right →</span>
                                </div>
                            )}
                        </div>

                        {/* Resize Handle */}
                        <div
                            className="absolute top-0 bottom-0 -right-1.5 w-3 cursor-col-resize z-10 flex justify-center items-center group"
                            onMouseDown={startResize('left')}
                        >
                            <div className="h-10 w-1 rounded-full bg-[var(--color-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                    </div>
                </div>

                {/* Center Area (Editor & Terminal) */}
                <div className="flex-1 flex flex-col min-w-0 gap-3">
                    {/* Editor - Floating */}
                    <div className="flex-1 min-h-0 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl shadow-[0_8px_32px_rgba(0,0,0,0.4)] overflow-hidden glass-panel flex flex-col relative workspace-glow">
                        <CodeEditor />
                    </div>

                    {/* Terminal - Floating */}
                    <div style={{ height: terminalHeight }} className="flex-shrink-0 bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.3)] glass-panel relative overflow-hidden flex flex-col">
                        {/* Terminal Resize Handle */}
                        <div
                            className="absolute -top-1.5 h-3 left-0 right-0 cursor-row-resize z-20 flex justify-center items-center group"
                            onMouseDown={startResize('terminal')}
                        >
                            <div className="w-10 h-1 rounded-full bg-[var(--color-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <Terminal />
                    </div>
                </div>

                {/* Right Panel (AI) - Floating */}
                {showRightPanel && (
                    <div style={{ width: rightPanelWidth }} className="flex-shrink-0 flex flex-col bg-[var(--bg-surface)] border border-[var(--border-default)] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.3)] glass-panel relative overflow-hidden">
                        {/* Resize Handle */}
                        <div
                            className="absolute -left-1.5 w-3 top-0 bottom-0 cursor-col-resize z-10 flex justify-center items-center group"
                            onMouseDown={startResize('right')}
                        >
                            <div className="h-10 w-1 rounded-full bg-[var(--color-primary)] opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <AIPanel onClose={() => {
                            setShowRightPanel(false);
                            setActiveSidebarView('explorer');
                        }} />
                    </div>
                )}
            </div>

            {/* Floating Status Bar */}
            <div className="h-8 mx-3 mb-3 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-default)] flex items-center px-4 text-[11px] font-bold text-[var(--text-secondary)] justify-between select-none shadow-[0_4px_12px_rgba(0,0,0,0.2)] glass-panel">
                <div className="flex items-center space-x-6">
                    <span className="flex items-center hover:text-white transition-colors cursor-pointer bg-[rgba(0,0,0,0.2)] px-2 py-0.5 rounded-md">
                        <GitBranch className="w-3 h-3 mr-1.5 text-[var(--color-primary)]" />
                        main
                    </span>
                    <span className="flex items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2 shadow-[0_0_8px_rgba(16,185,129,0.8)]" />
                        0 errors, 0 warnings
                    </span>
                </div>
                <div className="flex items-center space-x-6 text-[var(--text-tertiary)]">
                    <span className="hover:text-white transition-colors cursor-pointer">Ln 42, Col 18</span>
                    <span className="hover:text-white transition-colors cursor-pointer">UTF-8</span>
                    <span className="hover:text-white transition-colors cursor-pointer">TypeScript React</span>
                    <span className="flex items-center text-[var(--color-primary)] bg-[rgba(45,91,117,0.15)] px-2 py-0.5 rounded-md border border-[var(--color-primary)]">
                        <Sparkles className="w-3 h-3 mr-1.5 animate-pulse" />
                        AI Active
                    </span>
                </div>
            </div>
        </div>
    );
}
