import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { CommandPalette } from './components/common/CommandPalette';
import { CapacityModule } from './components/modules/CapacityModule';
import { ProjectHubModule } from './components/modules/ProjectHubModule';
import { ArchitectureModule } from './components/modules/ArchitectureModule';
import { OperationsModule } from './components/modules/OperationsModule';
import { GovernanceModule } from './components/modules/GovernanceModule';

export default function App() {
  const [activeModule, setActiveModule] = useState<string>('capacity');
  const [activeSubTab, setActiveSubTab] = useState<string | undefined>(undefined);
  const [activeEntityId, setActiveEntityId] = useState<string | undefined>(undefined);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState<boolean>(false);

  // Global hotkey for Command Palette (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleNavigate = (module: string, subTab?: string, entityId?: string) => {
    setActiveModule(module);
    setActiveSubTab(subTab);
    setActiveEntityId(entityId);
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100 font-sans antialiased selection:bg-cyan-500 selection:text-white">
      {/* Global Command Palette */}
      <CommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onNavigate={handleNavigate}
      />

      {/* Main Sidebar */}
      <Sidebar
        activeModule={activeModule}
        onNavigate={handleNavigate}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed(prev => !prev)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 h-full overflow-hidden bg-slate-950">
        {/* Top Navbar */}
        <Navbar
          activeModule={activeModule}
          onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
          onNavigate={handleNavigate}
        />

        {/* Scrollable Module Workspace */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto pb-12">
            {activeModule === 'capacity' && <CapacityModule />}
            {activeModule === 'projects' && (
              <ProjectHubModule
                initialSubTab={activeSubTab}
                initialEntityId={activeEntityId}
              />
            )}
            {activeModule === 'architecture' && (
              <ArchitectureModule
                initialSubTab={activeSubTab}
                initialEntityId={activeEntityId}
              />
            )}
            {activeModule === 'operations' && (
              <OperationsModule
                initialSubTab={activeSubTab}
                initialEntityId={activeEntityId}
              />
            )}
            {activeModule === 'governance' && <GovernanceModule />}
          </div>
        </main>
      </div>
    </div>
  );
}
