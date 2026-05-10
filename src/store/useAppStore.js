import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useAppStore = create(
  persist(
    (set) => ({
      apiKey: '',
      setApiKey: (key) => set({ apiKey: key }),
      
      currentView: 'home', // 'home', 'scanner', 'analyzing', 'results', 'settings'
      setCurrentView: (view) => set({ currentView: view }),
      
      selectedRoomType: 'wohnzimmer', // 'wohnzimmer', 'schlafzimmer', 'kueche', 'badezimmer'
      setSelectedRoomType: (type) => set({ selectedRoomType: type }),
      
      scanHistory: [],
      addScanResult: (result) => set((state) => ({ 
        scanHistory: [result, ...state.scanHistory] 
      })),
      
      currentScan: null,
      setCurrentScan: (scan) => set({ currentScan: scan }),
    }),
    {
      name: 'fengscan-storage',
      partialize: (state) => ({ apiKey: state.apiKey, scanHistory: state.scanHistory }),
    }
  )
);

export default useAppStore;
