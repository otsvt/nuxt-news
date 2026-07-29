export type ViewMode = "grid" | "list";

const STORAGE_KEY = "news-view-mode";

export const useNewsViewStore = defineStore("news-view", () => {
  const viewMode = ref<ViewMode>("grid");

  const setViewMode = (mode: ViewMode) => {
    viewMode.value = mode;
    localStorage.setItem(STORAGE_KEY, mode);
  };

  const restoreViewMode = () => {
    const savedMode = localStorage.getItem(STORAGE_KEY);

    if (savedMode === "grid" || savedMode === "list") {
      viewMode.value = savedMode;
    }
  };

  return { viewMode, setViewMode, restoreViewMode };
});
