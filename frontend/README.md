# 🏢 Uponly Real Estate CRM Platform

A comprehensive real estate Customer Relationship Management (CRM) platform built with modern web technologies. This application provides end-to-end solutions for real estate businesses including lead management, property inventory, sales tracking, and customer relationship management.

## 📋 Table of Contents

- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Project Architecture](#-project-architecture)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Development Workflow](#-development-workflow)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [Support](#-support)
- [License](#-license)

## ✨ Features

### 🏠 **Core CRM Modules**

#### **Lead Management (PreSales)**

- **Lead Capture & Processing**: Multi-channel lead intake with automated assignment
- **Lead Lifecycle Management**: Track leads from acquisition to conversion
- **Bulk Lead Import**: CSV-based bulk lead upload with validation
- **Advanced Filtering**: Dynamic filters for lead segmentation and analysis
- **Lead Reassignment**: Flexible lead redistribution with audit trails
- **Communication Tracking**: Call logs, email history, and interaction timeline
- **Calendar Integration**: Schedule and manage lead follow-ups and meetings

#### **Property Inventory Management (PostSales)**

- **Property Portfolio Management**: Comprehensive property and project management
- **Apartment/Flat Management**: Floor-wise apartment organization and booking
- **Wing & Building Structure**: Multi-level property hierarchy management
- **Parking Slot Management**: Dedicated parking allocation and booking system
- **Payment Plan Management**: Flexible payment schemes and installment tracking
- **Booking Management**: End-to-end booking process with documentation
- **Document Management**: Secure document upload and management system

#### **Customer Relationship Management**

- **Customer Profiles**: 360-degree customer view with complete history
- **Co-Purchaser Management**: Multiple buyer coordination and documentation
- **Address & Contact Management**: Comprehensive contact information system
- **Broker Integration**: Broker network management and commission tracking
- **Customer Journey Tracking**: Complete customer interaction history

#### **Financial Management**

- **Transaction Recording**: Comprehensive payment and transaction management
- **Demand Letter Generation**: Automated payment demand generation
- **Welcome Letter System**: Automated customer communication
- **Payment Plan Tracking**: Installment scheduling and monitoring
- **Commission Management**: Broker and agent commission calculations

### 📊 **Analytics & Reporting**

#### **Comprehensive Reporting Suite**

- **Lead Status Reports**: Lead conversion analytics and pipeline tracking
- **Employee Performance**: Individual and team performance metrics
- **Booking Reports**: Property booking analysis and trends
- **Broker Performance**: Broker network performance analytics
- **Call Reports**: Communication effectiveness and call analytics
- **Property-wise Analysis**: Property performance and inventory analysis
- **Project-level Reports**: Project-specific analytics and insights
- **Campaign Analytics**: Marketing campaign performance tracking

#### **Advanced Analytics Dashboard**

- **Real-time Metrics**: Live performance indicators and KPIs
- **Interactive Charts**: Dynamic data visualization with Chart.js and Recharts
- **Custom Date Ranges**: Flexible reporting periods and comparisons
- **Export Capabilities**: Excel and PDF export functionality
- **Mobile-responsive Dashboards**: Cross-device analytics access

### 🎯 **Additional Features**

#### **Communication & Collaboration**

- **Integrated Calling System**: Built-in telephony with call recording
- **Notification System**: Real-time alerts and notifications
- **Concern Management**: Issue tracking and resolution system
- **Comment System**: Contextual comments and notes on leads/properties

#### **Configuration & Administration**

- **User Management**: Role-based access control and permissions
- **Lead Configuration**: Customizable lead fields and status workflows
- **Property Configuration**: Property types, categories, and amenities setup
- **System Settings**: Global configurations and business rules
- **Multi-level Permissions**: Granular access control for different modules

#### **Modern UI/UX**

- **Responsive Design**: Mobile-first responsive interface
- **Material-UI Components**: Professional and consistent UI components
- **Dark/Light Theme Support**: User preference-based theming
- **Progressive Web App**: PWA capabilities for mobile experience
- **Real-time Updates**: Live data updates using WebSocket integration

## 🛠 Technology Stack

### **Frontend Technologies**

```javascript
{
  "framework": "React 18.3.1",
  "buildTool": "Vite 5.3.1",
  "stateManagement": "Redux Toolkit 2.3.0 + Redux Persist",
  "uiLibrary": "Material-UI v6.4.5 + Emotion",
  "routing": "React Router DOM 7.1.1",
  "httpClient": "Axios 1.7.7",
  "dateHandling": "Day.js + Date-fns",
  "charts": "Chart.js 4.4.4 + Recharts 2.12.7 + MUI Charts",
  "fileHandling": "React Dropzone + PapaParse + XLSX",
  "pdfGeneration": "jsPDF 2.5.2 + React PDF 9.2.1",
  "calendar": "React Big Calendar 1.15.0",
  "maps": "Leaflet 1.9.4 + React Leaflet",
  "notifications": "React Hot Toast + Notistack",
  "animations": "Framer Motion 12.4.1 + Lottie",
  "icons": "Phosphor Icons + Lucide React + React Icons",
  "styling": "Aphrodite 2.4.0 + CSS Modules"
}
```

### **Backend Technologies**

- **Server**: PHP-based REST API
- **Database**: MySQL (inferred from API structure)
- **Authentication**: JWT-based authentication system
- **File Storage**: Server-side file management with CDN integration
- **API Architecture**: RESTful API design with standardized endpoints

### **Development & Build Tools**

- **Package Manager**: npm
- **Bundler**: Vite with React plugin
- **Legacy Support**: Vite Legacy Plugin for older browser compatibility
- **Code Quality**: ESLint with React-specific rules
- **Hot Reload**: Vite HMR for development efficiency

## 🏗 Project Architecture

### **Directory Structure**

```
src/
├── Pages/                      # Feature-based page components
│   ├── Actions/               # Bulk operations and actions
│   ├── Activity/              # Activity tracking and productivity
│   ├── ChannelPartner/        # Partner management
│   ├── Configuration/         # System configuration modules
│   │   ├── AdminConfiguration/ # Admin-level settings
│   │   ├── GlobalSetting/     # Global system settings
│   │   └── ModuleLevelConfig/ # Module-specific configurations
│   ├── CrmMenu/               # CRM modules (Loan, Investment, Insurance)
│   ├── Customer/              # Customer dashboard and analytics
│   ├── LMS/                   # Lead Management System
│   ├── LoginPage/             # Authentication
│   ├── Nudges/                # Communication and nudging system
│   ├── OverviewAgent/         # Agent performance and overview
│   ├── Partner/               # Partner management
│   ├── PreSales/              # Lead management and pre-sales
│   ├── Reports/               # Analytics and reporting modules
│   ├── SalesPost/             # Post-sales management
│   └── postSales/             # Property and inventory management
├── component/                  # Reusable UI components
├── common_component/           # Shared utility components
├── call_api/                  # API configuration and services
├── context/                   # React Context providers
├── redux/                     # State management
├── hooks/                     # Custom React hooks
├── utils/                     # Utility functions
└── constants/                 # Application constants
```

### **State Management Architecture**

```javascript
// Redux Store Structure
{
  user: {
    profile: {},
    permissions: {},
    preferences: {}
  },
  notifications: {
    list: [],
    unreadCount: 0,
    settings: {}
  },
  property: {
    inventory: [],
    selectedProperty: {},
    filters: {}
  }
}
```

### **API Integration Pattern**

```javascript
// Service Layer Example
import { post, get, put } from "../call_api/Services";
import API from "../call_api/BaseURL";

export const leadService = {
  getAllLeads: (params) => get(API.getLead, params),
  addLead: (leadData) => post(API.addLead, leadData),
  updateLead: (leadData) => put(API.updateLead, leadData),
};
```

## 📋 Prerequisites

### **System Requirements**

- **Node.js**: v16.0.0 or higher
- **npm**: v7.0.0 or higher
- **Modern Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Operating System**: Windows 10+, macOS 10.15+, or Linux

### **Development Tools (Recommended)**

- **IDE**: Visual Studio Code with React extensions
- **Version Control**: Git
- **API Testing**: Postman or similar
- **Database Management**: phpMyAdmin or MySQL Workbench

## 🚀 Installation

### **1. Clone the Repository**

```bash
git clone https://github.com/your-username/realestate_demo.git
cd realestate_demo
```

### **2. Install Dependencies**

```bash
# Install all project dependencies
npm install

# For specific dependency issues, try:
npm install --legacy-peer-deps
```

### **3. Environment Setup**

```bash
# The project uses environment-specific configurations in BaseURL.jsx
# No additional .env file is required for basic setup
```

### **4. Start Development Server**

```bash
# Start the development server
npm run dev

# The application will be available at:
# http://localhost:5173 (default Vite port)
```

### **5. Build for Production**

```bash
# Create production build
npm run build

# Preview production build locally
npm run preview
```

## ⚙️ Configuration

### **API Configuration**

The API endpoints are configured in `src/call_api/BaseURL.jsx`:

```javascript
// Development API
const testing_url =
  "https://www.uponlytech.com/uponly_one_realestate_uat_backend/api/";

// Asset paths
const assetPath =
  "https://www.uponlytech.com/uponly_one_demo_realestate/images/";
const ProfileImagePath =
  "https://uponlytech.com/uponly_one_demo_realestate/Upload/";

// Router configuration
const routerLink = "/uponly_one_demo_realestate";
```

### **Environment-Specific Setup**

```javascript
// For different environments, update BaseURL.jsx:
// Development
const testing_url = "http://localhost:3000/api/";

// Staging
const testing_url = "https://staging.yourdomain.com/api/";

// Production
const testing_url = "https://api.yourdomain.com/";
```

### **Theme Configuration**

Customize the application theme in `src/common_component/Theme.jsx`:

```javascript
import { createTheme } from "@mui/material";

const theme = createTheme({
  color: "#fff",
  background: "#6E76E5",
  fontfamily: "Lato",
  // Add your custom theme properties
});
```

### **Vite Configuration**

The build configuration in `vite.config.js`:

```javascript
export default defineConfig({
  plugins: [react(), legacy()],
  base: API.routerLink || "/",
  optimizeDeps: {
    include: ["@emotion/react", "@emotion/styled", "swiper/react"],
  },
});
```

## 📖 Usage

### **User Authentication**

1. Navigate to the login page
2. Enter your credentials
3. The system supports role-based access control
4. Different user roles have access to different modules

### **Lead Management Workflow**

```
Lead Capture → Lead Assignment → Follow-up → Qualification → Conversion
```

1. **Capture Leads**: Import via CSV or manual entry
2. **Assign Leads**: Automatic or manual assignment to agents
3. **Track Progress**: Monitor lead status and interactions
4. **Convert**: Move qualified leads to booking process

### **Property Management Workflow**

```
Property Setup → Inventory Management → Booking → Documentation → Handover
```

1. **Add Properties**: Set up property projects and units
2. **Manage Inventory**: Track available units and pricing
3. **Process Bookings**: Handle customer bookings and payments
4. **Generate Documents**: Create demand letters and agreements

### **Reporting & Analytics**

1. Navigate to Reports section
2. Select report type and date range
3. Apply filters as needed
4. Export reports in Excel or PDF format

## 📚 API Documentation

### **Authentication Endpoints**

```javascript
// Login
POST / login_maker_1_user_type_web.php;
Body: {
  username, password, user_type;
}

// Bypass Login (Development)
POST / auth / app.php;
```

### **Lead Management Endpoints**

```javascript
// Get Leads
GET /leads/list.php?page=1&limit=50&status=active

// Add Lead
POST /leads/add_lead_new.php
Body: { name, phone, email, source, property_interest, ... }

// Update Lead
PUT /leads/update_lead_disposition.php
Body: { lead_id, status, remarks, next_followup, ... }

// Search Leads
POST /leads/search_lead.php
Body: { search_query, filters: { status, source, date_range } }
```

### **Property Management Endpoints**

```javascript
// Get Properties
GET /inventory/properties/list.php

// Add Property
POST /inventory/properties/add_property.php
Body: { name, location, type, category, pricing, ... }

// Get Apartment Details
GET /inventory/flat/grid_view.php?property_id=123&wing_id=456
```

### **Booking & Customer Endpoints**

```javascript
// Book Flat
POST /customer/bookFlat.php
Body: {
  customer_details: {},
  flat_details: {},
  payment_plan: {},
  documents: []
}

// Record Transaction
POST /payment/insert_transaction.php
Body: { booking_id, amount, payment_mode, transaction_date, ... }
```

### **Reporting Endpoints**

```javascript
// Employee Performance Report
GET /reports/employee_wise_booking_report.php?employee_id=123&date_range=last_month

// Lead Status Report
GET /reports/employee_lead_status.php?date_from=2024-01-01&date_to=2024-01-31

// Call Report
GET /reports/call_report.php?agent_id=456&period=weekly
```

### **Configuration Endpoints**

```javascript
// Lead Configuration
GET /configuration/lead_configuration.php
POST /configuration/lead_configuration.php

// User Management
GET /configuration/user_cards.php
POST /configuration/user/add.php
DELETE /configuration/user/delete.php
```

## 🔄 Development Workflow

### **Branch Strategy**

```
main
├── dev (Development environment)
├── test (Testing environment)
└── prod (Production environment)
```

### **Branch Naming Convention**

```bash
# Format: [your_name]-[feature_name]-[date_of_start]
# Example:
git checkout -b john-lead-management-20241201
git checkout -b sarah-property-booking-20241202
```

### **Development Process**

#### **1. Feature Development**

```bash
# Create feature branch
git checkout -b your-name-feature-name-date

# Make changes and commit
git add .
git commit -m "feat: implement lead assignment feature"

# Push to remote
git push origin your-branch-name
```

#### **2. Code Review Process**

1. Create Pull Request to `dev` branch
2. Add description of changes and screenshots
3. Request review from team members
4. Address review comments
5. Merge after approval

#### **3. Testing Flow**

```bash
# Merge dev → test for testing
git checkout test
git merge dev

# After testing, merge test → prod for production
git checkout prod
git merge test
```

#### **4. Post-Development Cleanup**

```bash
# Delete feature branch after merge
git branch -d your-branch-name
git push origin --delete your-branch-name
```

### **Code Quality Standards**

#### **Component Structure**

```javascript
// Standard React component structure
import React, { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Material-UI components } from '@mui/material';

const ComponentName = ({ prop1, prop2 }) => {
  // Hooks
  const [localState, setLocalState] = useState('');
  const globalState = useSelector(state => state.slice);
  const dispatch = useDispatch();

  // Effects
  useEffect(() => {
    // Side effects
  }, []);

  // Event handlers
  const handleEvent = () => {
    // Handle events
  };

  // Render
  return (
    <div>
      {/* JSX content */}
    </div>
  );
};

export default ComponentName;
```

#### **API Service Pattern**

```javascript
// services/leadService.js
import { get, post, put } from "../call_api/Services";
import API from "../call_api/BaseURL";

export const leadService = {
  fetchLeads: async (params) => {
    try {
      const response = await get(API.getLead, params);
      return response;
    } catch (error) {
      console.error("Lead fetch error:", error);
      throw error;
    }
  },

  createLead: async (leadData) => {
    try {
      const response = await post(API.addLead, leadData);
      return response;
    } catch (error) {
      console.error("Lead creation error:", error);
      throw error;
    }
  },
};
```

## 🚀 Deployment

### **Build Configuration**

#### **Development Build**

```bash
# Development server with hot reload
npm run dev

# Accessible at: http://localhost:5173
```

#### **Production Build**

```bash
# Create optimized production build
npm run build

# Build output will be in 'dist' folder
# Files are minified and optimized for production
```

#### **Build Optimization**

The build process includes:

- **Code Splitting**: Automatic code splitting for optimal loading
- **Tree Shaking**: Dead code elimination
- **Minification**: JavaScript and CSS minification
- **Asset Optimization**: Image and asset optimization
- **Legacy Support**: Polyfills for older browsers

### **Deployment Options**

#### **Option 1: Static Hosting (Recommended)**

```bash
# Build the project
npm run build

# Deploy 'dist' folder to:
# - Netlify
# - Vercel
# - AWS S3 + CloudFront
# - Azure Static Web Apps
# - GitHub Pages
```

#### **Option 2: Traditional Web Server**

```bash
# Build the project
npm run build

# Copy 'dist' folder contents to web server
# Configure web server for SPA routing (important!)
```

#### **Option 3: Docker Deployment**

```dockerfile
# Dockerfile example
FROM node:18-alpine AS build
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/nginx.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

### **Environment-Specific Deployments**

#### **Development Deployment**

- **Purpose**: Development and testing
- **API**: Development backend
- **Features**: All debugging tools enabled
- **URL**: `dev.yourdomain.com`

#### **Staging Deployment**

- **Purpose**: Pre-production testing
- **API**: Staging backend with production-like data
- **Features**: Production build with testing tools
- **URL**: `staging.yourdomain.com`

#### **Production Deployment**

- **Purpose**: Live application
- **API**: Production backend
- **Features**: Optimized build, analytics, monitoring
- **URL**: `www.yourdomain.com`

### **Post-Deployment Checklist**

- [ ] Verify all API endpoints are accessible
- [ ] Test authentication flow
- [ ] Check responsive design on different devices
- [ ] Validate all forms and user interactions
- [ ] Test file upload functionality
- [ ] Verify report generation and exports
- [ ] Check notification system
- [ ] Validate payment integration (if applicable)
- [ ] Test user roles and permissions
- [ ] Monitor application performance

## 🤝 Contributing

### **Getting Started**

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Write/update tests if applicable
5. Submit a pull request

### **Code Style Guidelines**

- Use functional components with hooks
- Follow Material-UI design patterns
- Maintain consistent naming conventions
- Add JSDoc comments for complex functions
- Keep components small and focused

### **Pull Request Process**

1. Update the README.md with details of changes if needed
2. Ensure all tests pass
3. Get approval from code maintainers
4. Squash commits when merging

## 📞 Support

### **Documentation**

- [Client Deployment Timeline](./CLIENT_DEPLOYMENT_TIMELINE.md)
- [API Reference](./API_DOCUMENTATION.md) (if exists)

### **Getting Help**

- **Issues**: Report bugs or request features via GitHub Issues
- **Discussions**: Use GitHub Discussions for questions
- **Email**: [support@yourdomain.com]

### **Troubleshooting**

#### **Common Issues**

```bash
# Node modules issues
rm -rf node_modules package-lock.json
npm install

# Build issues
npm run build --verbose

# Port conflicts
npm run dev -- --port 3001
```

#### **Browser Compatibility**

- **Minimum Requirements**: Chrome 90+, Firefox 88+, Safari 14+
- **IE Support**: Not supported (modern browsers only)
- **Mobile**: iOS Safari 14+, Android Chrome 90+

## 📄 License

This project is proprietary software. All rights reserved.

---

## 📊 Project Statistics

- **Total Components**: 200+ React components
- **API Endpoints**: 80+ REST endpoints
- **Features**: 15+ major feature modules
- **Pages**: 50+ application pages
- **Languages**: JavaScript, JSX, CSS, PHP
- **Dependencies**: 80+ npm packages

---

**Last Updated**: August 29, 2025  
**Version**: 1.0.0  
**Maintained by**: Development Team

For the most up-to-date information, please refer to the [CLIENT_DEPLOYMENT_TIMELINE.md](./CLIENT_DEPLOYMENT_TIMELINE.md) file.
