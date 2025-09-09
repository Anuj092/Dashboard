import { create } from 'zustand';
import dashboardData from '../data/dashboardData.json';

const useDashboardStore = create((set, get) => ({
  // Initial state
  categories: dashboardData.categories,
  availableWidgets: dashboardData.availableWidgets,
  searchQuery: '',
  isAddWidgetModalOpen: false,
  selectedWidgets: [],

  // Actions
  setSearchQuery: (query) => set({ searchQuery: query }),

  toggleAddWidgetModal: () => set((state) => ({ 
    isAddWidgetModalOpen: !state.isAddWidgetModalOpen 
  })),

  addWidgetToCategory: (categoryId, widgetId) => {
    const { categories, availableWidgets } = get();
    const widget = availableWidgets.find(w => w.id === widgetId);
    
    if (!widget) return;

    const updatedCategories = categories.map(category => {
      if (category.id === categoryId) {
        // Check if widget already exists in this category
        const widgetExists = category.widgets.some(w => w.id === widgetId);
        if (!widgetExists) {
          // Create widget data based on type
          let widgetData = { ...widget };
          
          // Add sample data based on widget type
          if (widget.type === 'donut') {
            widgetData.data = {
              total: Math.floor(Math.random() * 1000) + 100,
              segments: [
                { label: "Active", value: Math.floor(Math.random() * 500) + 50, color: "#3B82F6" },
                { label: "Inactive", value: Math.floor(Math.random() * 500) + 50, color: "#E5E7EB" }
              ]
            };
          } else if (widget.type === 'horizontal-bar') {
            widgetData.data = {
              title: `${Math.floor(Math.random() * 1000) + 100} Total items`,
              segments: [
                { label: "Critical", value: Math.floor(Math.random() * 50), color: "#EF4444" },
                { label: "High", value: Math.floor(Math.random() * 100), color: "#F97316" },
                { label: "Medium", value: Math.floor(Math.random() * 200), color: "#EAB308" },
                { label: "Low", value: Math.floor(Math.random() * 300), color: "#FDE047" },
                { label: "Info", value: Math.floor(Math.random() * 150), color: "#93C5FD" }
              ]
            };
          } else if (widget.type === 'no-data') {
            widgetData.data = {
              message: "No Graph data available!"
            };
          }

          return {
            ...category,
            widgets: [...category.widgets, widgetData]
          };
        }
      }
      return category;
    });

    set({ categories: updatedCategories });
  },

  removeWidgetFromCategory: (categoryId, widgetId) => {
    const { categories } = get();
    
    const updatedCategories = categories.map(category => {
      if (category.id === categoryId) {
        return {
          ...category,
          widgets: category.widgets.filter(widget => widget.id !== widgetId)
        };
      }
      return category;
    });

    set({ categories: updatedCategories });
  },

  toggleWidgetSelection: (widgetId) => {
    const { selectedWidgets } = get();
    const isSelected = selectedWidgets.includes(widgetId);
    
    if (isSelected) {
      set({ selectedWidgets: selectedWidgets.filter(id => id !== widgetId) });
    } else {
      set({ selectedWidgets: [...selectedWidgets, widgetId] });
    }
  },

  clearSelectedWidgets: () => set({ selectedWidgets: [] }),

  addSelectedWidgetsToCategory: (categoryId) => {
    const { selectedWidgets, addWidgetToCategory, clearSelectedWidgets } = get();
    
    selectedWidgets.forEach(widgetId => {
      addWidgetToCategory(categoryId, widgetId);
    });
    
    clearSelectedWidgets();
  },

  getFilteredAvailableWidgets: () => {
    const { availableWidgets, searchQuery } = get();
    
    if (!searchQuery) return availableWidgets;
    
    return availableWidgets.filter(widget =>
      widget.name.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }
}));

export default useDashboardStore;
