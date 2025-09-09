# Dynamic Dashboard Application

A modern, responsive dashboard application built with React that allows users to dynamically add and remove widgets across different categories. This project demonstrates dynamic widget management with local state management using Zustand.

## Features

- **Dynamic Widget Management**: Add and remove widgets from different dashboard categories
- **Multiple Widget Types**: Support for donut charts, horizontal bar charts, and no-data widgets
- **Category-based Organization**: Organize widgets into CSPM, CWPP, Image, and Ticket categories
- **Search Functionality**: Search through available widgets in the Add Widget modal
- **Responsive Design**: Modern UI that works on desktop and mobile devices
- **Local State Management**: Uses Zustand for efficient state management
- **Real-time Updates**: Widgets update immediately when added or removed

## Technology Stack

- **React 18**: Modern React with hooks
- **Zustand**: Lightweight state management
- **Recharts**: Chart library for data visualization
- **CSS3**: Modern styling with flexbox and grid
- **JSON**: Configuration-driven widget structure

## Project Structure

```
src/
├── components/
│   ├── widgets/
│   │   ├── DonutChart.js          # Donut chart widget component
│   │   ├── HorizontalBarChart.js  # Horizontal bar chart widget
│   │   ├── NoDataWidget.js        # No data placeholder widget
│   │   └── Widget.js              # Main widget wrapper component
│   ├── AddWidgetModal.js          # Modal for adding widgets
│   └── Dashboard.js               # Main dashboard component
├── data/
│   └── dashboardData.json         # JSON configuration for categories and widgets
├── store/
│   └── dashboardStore.js          # Zustand store for state management
├── App.js                         # Main app component
├── App.css                        # Main styles
├── index.js                       # App entry point
└── index.css                      # Global styles
```

## Installation & Setup

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Steps to Run Locally

1. **Clone or download the project**
   ```bash
   # If you have the project files, navigate to the project directory
   cd Dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   - The application will automatically open at `http://localhost:3000`
   - If it doesn't open automatically, manually navigate to the URL

5. **Build for production (optional)**
   ```bash
   npm run build
   ```

## How to Use

### Adding Widgets

1. Click the **"Add Widget +"** button in the top navigation
2. Select a category tab (CSPM, CWPP, Image, or Ticket)
3. Use the search bar to filter available widgets
4. Check the widgets you want to add
5. Select the target category from the dropdown
6. Click **"Confirm"** to add the selected widgets

### Removing Widgets

1. Click the **"×"** icon in the top-right corner of any widget
2. The widget will be immediately removed from the dashboard

### Widget Types

- **Donut Charts**: Display data with segments and totals
- **Horizontal Bar Charts**: Show data distribution with colored bars
- **No Data Widgets**: Placeholder widgets for empty states

## Configuration

The dashboard is configured through `src/data/dashboardData.json`:

- **Categories**: Define dashboard sections
- **Widgets**: Configure widget data and appearance
- **Available Widgets**: List of widgets that can be added

## Key Features Implemented

✅ **JSON Structure**: Dynamic dashboard built from JSON configuration  
✅ **Widget Management**: Add/remove widgets from any category  
✅ **Search Functionality**: Search through available widgets  
✅ **Category Tabs**: Organize widgets by category  
✅ **Responsive Design**: Works on all device sizes  
✅ **State Management**: Local state management with Zustand  
✅ **Modern UI**: Clean, professional interface  

## Development Requirements Met

- ✅ Built with React
- ✅ Uses local state management (Zustand)
- ✅ Dynamic widget addition/removal
- ✅ Search functionality for widgets
- ✅ Cross icon for widget removal
- ✅ Category-based organization
- ✅ Responsive design

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Common Issues

1. **Port already in use**
   ```bash
   # Kill the process using port 3000
   npx kill-port 3000
   # Then restart the app
   npm start
   ```

2. **Dependencies not installing**
   ```bash
   # Clear npm cache and reinstall
   npm cache clean --force
   rm -rf node_modules package-lock.json
   npm install
   ```

3. **Build errors**
   ```bash
   # Ensure all dependencies are installed
   npm install
   # Try building again
   npm run build
   ```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is created for educational purposes as part of a frontend development assignment.
