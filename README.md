# Housing Market Trends - Visualization Dashboard

## 📋 Project Overview

**Visualizing Housing Market Trends** is an interactive web-based dashboard application that analyzes and visualizes housing data to help users understand the factors influencing house prices and sales trends. This Flask-based application provides comprehensive insights into the housing market using interactive visualizations and data-driven narratives.

## 🎯 Objectives

- Address challenges in understanding factors that influence house prices
- Analyze comprehensive housing data including:
  - Total sales by years since renovation
  - House age distribution
  - Price trends and patterns
- Visualize and interpret market patterns to inform strategic decisions
- Optimize pricing strategies based on data insights
- Provide an interactive user interface for exploring housing market trends

## ✨ Features

- **Interactive Dashboard**: Explore housing market data through interactive visualizations
- **Sales Trends Analysis**: Visualize sales patterns over time
- **Price Analysis**: Understand pricing factors and trends
- **Responsive Design**: Mobile-friendly interface using Bootstrap 5
- **Real-time Data Visualization**: Dynamic charts and graphs
- **Navigation Structure**: Easy-to-navigate website with multiple sections:
  - Home Section
  - About Section
  - Dashboard Section
  - Story/Insights Section

## 🏗️ Project Structure

```
Flask/
├── app.py                          # Main Flask application
├── static/
│   ├── css/
│   │   └── main.css               # Custom styling for the application
│   ├── img/                        # Image assets
│   │   └── [housing images]
│   └── js/
│       ├── main.js                # Main JavaScript functionality
│       └── herobiz.js             # Hero section interactions
└── template/
    └── index.html                 # Main HTML template
```

## 🛠️ Technology Stack

- **Backend**: Flask (Python)
- **Frontend**: HTML5, CSS3, JavaScript
- **UI Framework**: Bootstrap 5.3.3
- **Animations**: AOS (Animate On Scroll)
- **Additional Libraries**:
  - GLightbox (lightbox gallery)
  - Swiper (carousel)
  - Bootstrap Icons

## 📊 Data Source

- **Dataset**: `Transformed_Housing_Data2.csv`
- Located in: `DataSet/` folder
- Contains comprehensive housing market data for analysis

## 🚀 Installation & Setup

### Prerequisites

- Python 3.7 or higher
- Flask installed

### Steps

1. **Clone or Download the Project**
   ```bash
   cd your-project-directory
   cd "6.Project Development/Flask"
   ```

2. **Install Dependencies**
   ```bash
   pip install flask
   ```

3. **Run the Application**
   ```bash
   python app.py
   ```

4. **Access the Dashboard**
   - Open your web browser
   - Navigate to: `http://localhost:5000`

## 📁 File Descriptions

### `app.py`
- Flask application entry point
- Defines routes and server configuration
- Renders the main HTML template at the root URL (`/`)

### `template/index.html`
- Main HTML structure of the dashboard
- Includes header with navigation
- Contains hero section with call-to-action
- Sections for About, Dashboard, and Story
- Integrates Bootstrap and custom CSS/JS

### `static/css/main.css`
- Custom styling for the application
- Color scheme with primary color: #ff6b21 (orange)
- Responsive design rules
- Header and navigation styling
- Custom animations and transitions

### `static/js/main.js`
- Main JavaScript functionality
- Handles interactive features

### `static/js/herobiz.js`
- Hero section specific interactions
- Smooth scrolling and animations

## 🎨 Design Features

- **Color Scheme**:
  - Primary: #ff6b21 (Orange)
  - Dark: #0b1220 (Navy)
  - Muted: #6c757d (Gray)

- **Typography**: Poppins font family for headers, Source Sans 3 for body text

- **Responsive Design**: Mobile-first approach with Bootstrap

## 📈 Key Insights Provided

- Sales trends over time
- Impact of house age on pricing
- Years since renovation analysis
- Price distribution patterns
- Market insights for strategic decision-making

## 🎬 Demo & Video Link

Watch a complete demonstration of the Housing Market Trends dashboard:

**📹 Demo Video**: [https://drive.google.com/file/d/1lHwoOJOIMzm8XGPtY1TJun1UqBI6XELi/view?usp=sharing](https://drive.google.com/file/d/1lHwoOJOIMzm8XGPtY1TJun1UqBI6XELi/view?usp=sharing)

The demo showcases:
- Dashboard interface and navigation
- Interactive data visualizations
- How to explore housing market trends
- Key features and functionality

## 🔧 Future Enhancements

- Advanced data filtering options
- Export reports functionality
- Real-time data updates
- Machine learning predictions
- Additional market analysis tools
- User authentication system

## 📝 Notes

- Ensure all CSV data files are properly placed in the `DataSet/` directory
- The application runs in debug mode by default for development
- Modify `app.run()` parameters for production deployment

## 🤝 Contributing

This project is part of the "Visualizing Housing Market Trends" project team initiative. Contributions from all team members are welcome.

## 📧 Support

For questions or issues, please contact the project team or refer to the project documentation in the root directory.

---

**Created**: 2026 | **Technology**: Flask & Web Technologies




  git config --global user.email "anuraggupta9811751067@gmail.com"
  git config --global user.name "anurag9811"