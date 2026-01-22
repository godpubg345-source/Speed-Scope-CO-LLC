# SpeedScope Logistics - Complete Enterprise ERP PRD
## Product Requirements Document v2.0

---

# 📋 TABLE OF CONTENTS

1. [Executive Summary](#1-executive-summary)
2. [System Architecture](#2-system-architecture)
3. [User Types & Portals](#3-user-types--portals)
4. [Module Breakdown (Complete)](#4-module-breakdown-complete)
5. [Database Schema](#5-database-schema)
6. [Technical Stack](#6-technical-stack)
7. [Implementation Phases](#7-implementation-phases)

---

# 1. EXECUTIVE SUMMARY

SpeedScope Logistics ERP is a **complete enterprise resource planning system** designed specifically for freight forwarding and logistics companies. It combines:

- **TMS** (Transportation Management System)
- **WMS** (Warehouse Management System)  
- **FMS** (Fleet Management System)
- **CRM** (Customer Relationship Management)
- **HRM** (Human Resource Management)
- **Finance & Accounting**
- **Procurement**
- **Asset Management**
- **Business Intelligence**

---

# 2. SYSTEM ARCHITECTURE

```
┌──────────────────────────────────────────────────────────────────────────┐
│                         SPEEDSCOPE LOGISTICS                              │
├────────────────────┬────────────────────┬────────────────────────────────┤
│   🌐 PUBLIC SITE   │  👤 CUSTOMER PORTAL │   🔐 ADMIN DASHBOARD (ERP)    │
│   (No Login)       │  (Customer Login)   │   (Staff Login)                │
│                    │                     │                                │
│ • Homepage         │ • My Dashboard      │ ┌─────────────────────────────┐│
│ • Services         │ • My Shipments      │ │  20+ ENTERPRISE MODULES     ││
│ • Track (Basic)    │ • My Invoices       │ │                             ││
│ • Quote Request    │ • My Documents      │ │  (Details Below)            ││
│ • Contact          │ • Support Tickets   │ │                             ││
│ • Careers          │ • Profile           │ └─────────────────────────────┘│
└────────────────────┴────────────────────┴────────────────────────────────┘
                                    │
                    ┌───────────────┴───────────────┐
                    │         BACKEND API           │
                    │    (Next.js + PostgreSQL)     │
                    └───────────────────────────────┘
```

---

# 3. USER TYPES & PORTALS

## 3.1 Public Website (No Login)
| Feature | URL |
|---------|-----|
| Homepage | `/` |
| Services | `/services/*` |
| Track Shipment | `/track` |
| Contact | `/contact` |
| Careers | `/careers` |
| Request Quote | `/quote` |

## 3.2 Customer Portal (`/portal/*`)
| Feature | Description |
|---------|-------------|
| Dashboard | Their KPIs, active shipments count |
| My Shipments | Track only their shipments |
| My Invoices | View & download their invoices |
| My Documents | BOL, customs docs, POD |
| New Booking | Request new shipment |
| Support | Raise tickets, live chat |
| Profile | Company info, users, settings |

## 3.3 Admin Dashboard (`/dashboard/*`)

### User Roles & Permissions
| Role | Access Level |
|------|--------------|
| **Super Admin** | Full system access |
| **Admin** | All modules except system config |
| **Finance Director** | Finance, AR, AP, Payroll, Reports |
| **Operations Manager** | Operations, Shipments, Fleet, Warehouse |
| **HR Manager** | HRM, Attendance, Payroll |
| **Sales Manager** | CRM, Quotes, Partners |
| **Warehouse Manager** | WMS only |
| **Customs Officer** | Customs module only |
| **Fleet Manager** | Fleet, Drivers, Maintenance |
| **Accountant** | Finance, basic reports |
| **Customer Service** | Shipments, Support tickets |
| **Driver** | Mobile app - POD, status updates |

---

# 4. MODULE BREAKDOWN (COMPLETE)

---

## 📊 MODULE 1: DASHBOARD HOME

| Sub-Module | Features |
|------------|----------|
| **KPI Cards** | Active Shipments, Today's Revenue, Pending Tasks, Overdue Invoices |
| **Charts** | Revenue Trend, Shipment Volume, Mode Distribution |
| **Activity Feed** | Recent bookings, payments, status changes |
| **Alerts** | Delayed shipments, low inventory, pending approvals |
| **Quick Actions** | New Booking, Add Customer, Generate Report |
| **Calendar Widget** | Upcoming deliveries, ETAs, meetings |
| **Performance Metrics** | On-time delivery %, Customer satisfaction score |

---

## 📦 MODULE 2: SHIPMENT MANAGEMENT (TMS Core)

### 2.1 Bookings
| Feature | Description |
|---------|-------------|
| New Booking | Multi-step form (shipper, consignee, cargo, mode) |
| Booking List | All bookings with filters |
| Draft Bookings | Incomplete bookings |
| Booking Templates | Save frequent routes |

### 2.2 Shipment Operations
| Feature | Description |
|---------|-------------|
| Shipment Timeline | Visual progress tracker |
| Status Updates | Picked up, In transit, Customs, Delivered |
| Milestones | ETD, ETA, ATD, ATA |
| Exceptions | Delays, damages, holds |

### 2.3 Documents
| Feature | Description |
|---------|-------------|
| Bill of Lading (BOL) | Generate, sign, issue |
| House/Master AWB | Air waybills |
| Commercial Invoice | Auto-generate from booking |
| Packing List | Itemized cargo |
| Certificate of Origin | For customs |
| Customs Declaration | Entry/Exit forms |
| Proof of Delivery (POD) | Digital signatures |

### 2.4 Mode-Specific
| Mode | Features |
|------|----------|
| **Air Freight** | Flight schedules, airline bookings, ULD management |
| **Sea Freight FCL** | Container tracking, vessel schedules, demurrage |
| **Sea Freight LCL** | Consolidation, deconsolidation |
| **Land Freight** | Truck assignment, border crossings |
| **Multimodal** | Combined mode planning |

### 2.5 Tracking & Visibility
| Feature | Description |
|---------|-------------|
| Real-time GPS | Live location (trucks, containers) |
| EDI Integration | Carrier system links |
| Customer Notifications | Email/SMS on status change |
| Public Tracking Link | Shareable tracking page |

---

## 🚛 MODULE 3: FLEET MANAGEMENT (FMS)

### 3.1 Vehicles
| Feature | Description |
|---------|-------------|
| Vehicle Registry | All trucks, vans, trailers |
| Vehicle Profile | Model, capacity, registration, insurance |
| GPS Tracking | Real-time location map |
| Utilization Report | Usage hours, idle time |

### 3.2 Drivers
| Feature | Description |
|---------|-------------|
| Driver Database | License, certifications, contact |
| Assignment | Assign drivers to vehicles |
| Performance | Deliveries completed, ratings |
| Mobile App | POD capture, status updates |

### 3.3 Maintenance
| Feature | Description |
|---------|-------------|
| Preventive Schedule | Oil change, tire rotation |
| Breakdown Log | Incident tracking |
| Service History | All repairs, costs |
| Vendor Assignments | Mechanic, service center |

### 3.4 Fuel Management
| Feature | Description |
|---------|-------------|
| Fuel Cards | Issue, track usage |
| Fuel Logs | Fill-up records |
| Consumption Reports | MPG, cost per km |
| Anomaly Detection | Unusual consumption alerts |

---

## 🏢 MODULE 4: WAREHOUSE MANAGEMENT (WMS)

### 4.1 Inventory
| Feature | Description |
|---------|-------------|
| Stock Levels | Real-time quantities |
| SKU Management | Item master data |
| Lot/Batch Tracking | Expiry, serial numbers |
| Stock Valuation | FIFO, LIFO, Average |

### 4.2 Receiving
| Feature | Description |
|---------|-------------|
| Inbound Planning | Expected arrivals |
| GRN | Goods Receipt Note |
| Quality Check | Inspection, rejection |
| Put-away | Bin/location assignment |

### 4.3 Storage
| Feature | Description |
|---------|-------------|
| Locations | Zones, aisles, racks, bins |
| Slotting | Optimize product placement |
| Cross-docking | Direct transfer |
| Storage Types | Ambient, cold, hazmat |

### 4.4 Order Fulfillment
| Feature | Description |
|---------|-------------|
| Pick Lists | Wave, batch, single picking |
| Packing | Cartonization, labeling |
| Staging | Ready for dispatch |
| Shipping Integration | Carrier labels, manifests |

### 4.5 Returns (Reverse Logistics)
| Feature | Description |
|---------|-------------|
| RMA | Return authorization |
| Receiving Returns | Inspection, restocking |
| Disposal | Write-offs, donations |

---

## 📋 MODULE 5: CUSTOMS & COMPLIANCE

### 5.1 Customs Brokerage
| Feature | Description |
|---------|-------------|
| HS Code Lookup | Tariff classification |
| Duty Calculator | Estimate import duties |
| Declaration Forms | SADAD, customs entries |
| Broker Assignment | Internal/external agents |

### 5.2 Documentation
| Feature | Description |
|---------|-------------|
| AES Filing | Export declarations |
| ISF Filing | Importer security (US) |
| Cargo Manifests | Vessel/airline manifests |
| Country Requirements | Specific forms per country |

### 5.3 Compliance
| Feature | Description |
|---------|-------------|
| Denied Party Screening | Sanction list checks |
| License Management | Import/export licenses |
| Audit Trail | All activities logged |
| Regulatory Updates | Law changes notifications |

---

## 👥 MODULE 6: HRM (Human Resources)

### 6.1 Employee Management
| Feature | Description |
|---------|-------------|
| Employee Database | All staff records |
| Employee Profile | Personal, job, documents |
| Org Chart | Hierarchy visualization |
| Department Management | Structure, managers |
| Designation/Position | Titles, grades |

### 6.2 Recruitment
| Feature | Description |
|---------|-------------|
| Job Postings | Open positions |
| Applications | Candidate tracking |
| Interview Scheduling | Calendar integration |
| Offer Letters | Template generation |
| Onboarding | Checklist, document collection |

### 6.3 Attendance & Time
| Feature | Description |
|---------|-------------|
| Check-in/Out | Biometric, mobile, web |
| Shift Management | Rosters, schedules |
| Overtime Tracking | Extra hours calculation |
| Late/Early Alerts | Policy violations |
| Attendance Reports | Monthly summaries |

### 6.4 Leave Management
| Feature | Description |
|---------|-------------|
| Leave Types | Annual, sick, unpaid, maternity |
| Leave Balance | Accruals, carry-forward |
| Leave Requests | Apply, approve workflow |
| Holiday Calendar | Public holidays |

### 6.5 Payroll
| Feature | Description |
|---------|-------------|
| Salary Structure | Basic, allowances, deductions |
| Payroll Run | Monthly processing |
| Payslips | Generation, distribution |
| Tax Calculations | Income tax, social security |
| Bank File | Payment file for banks |
| WPS | UAE Wage Protection System |

### 6.6 Performance
| Feature | Description |
|---------|-------------|
| KPIs | Individual goals |
| Appraisals | Annual/quarterly reviews |
| 360° Feedback | Peer reviews |
| Training Records | Courses, certifications |

### 6.7 Employee Self-Service
| Feature | Description |
|---------|-------------|
| My Profile | Update personal info |
| My Leaves | Apply, view balance |
| My Payslips | Download statements |
| My Documents | Contracts, letters |

---

## 💰 MODULE 7: FINANCE & ACCOUNTING

### 7.1 General Ledger
| Feature | Description |
|---------|-------------|
| Chart of Accounts | Assets, liabilities, equity, income, expense |
| Journal Entries | Manual entries |
| Account Balances | Real-time ledger |
| Period Close | Month/year end |

### 7.2 Accounts Receivable (AR)
| Feature | Description |
|---------|-------------|
| Customer Invoices | Generate from shipments |
| Invoice Aging | 30/60/90 day report |
| Payment Recording | Receipt matching |
| Credit Notes | Adjustments, refunds |
| Dunning | Payment reminders |
| Customer Statements | Account summary |

### 7.3 Accounts Payable (AP)
| Feature | Description |
|---------|-------------|
| Vendor Bills | Enter supplier invoices |
| Bill Matching | PO/GRN matching |
| Payment Scheduling | Due dates, priorities |
| Payment Processing | Check, bank transfer |
| Vendor Aging | Outstanding payables |

### 7.4 Cost Accounting
| Feature | Description |
|---------|-------------|
| Job Costing | Cost per shipment |
| Carrier Costs | Freight charges tracking |
| Direct Costs | Fuel, labor, handling |
| Overhead Allocation | Administrative costs |
| Profitability | Margin per shipment/customer |

### 7.5 Expense Management
| Feature | Description |
|---------|-------------|
| Employee Expenses | Claim submission |
| Approval Workflow | Manager approval |
| Reimbursement | Payment processing |
| Corporate Cards | Expense tracking |

### 7.6 Banking
| Feature | Description |
|---------|-------------|
| Bank Accounts | Multiple accounts |
| Bank Reconciliation | Statement matching |
| Cash Flow | Inflow/outflow tracking |
| LC Management | Letter of credit |

### 7.7 Tax
| Feature | Description |
|---------|-------------|
| VAT Calculation | Tax on invoices |
| Tax Returns | Quarterly/annual filing |
| Tax Reports | Input/output VAT |
| Withholding Tax | Deductions |

---

## 🛒 MODULE 8: PROCUREMENT

### 8.1 Purchase Requisitions
| Feature | Description |
|---------|-------------|
| PR Creation | Employee requests |
| Approval Workflow | Manager/finance approval |
| Budget Check | Against department budget |

### 8.2 Purchase Orders
| Feature | Description |
|---------|-------------|
| PO Generation | From approved PR |
| Vendor Selection | Quotes comparison |
| PO Tracking | Sent, acknowledged, received |
| Amendments | Change orders |

### 8.3 Vendor Management
| Feature | Description |
|---------|-------------|
| Vendor Database | All suppliers |
| Vendor Evaluation | Performance rating |
| Contracts | Terms, pricing agreements |
| Blacklist | Banned vendors |

### 8.4 Receiving
| Feature | Description |
|---------|-------------|
| GRN | Goods receipt against PO |
| Quality Inspection | Accept/reject |
| 3-Way Match | PO vs GRN vs Invoice |

---

## 🏢 MODULE 9: ASSET MANAGEMENT

### 9.1 Asset Registry
| Feature | Description |
|---------|-------------|
| Asset Categories | Vehicles, equipment, IT, furniture |
| Asset Profile | Serial, value, location, warranty |
| Asset Tagging | Barcode/QR labels |
| Photo Attachments | Visual records |

### 9.2 Lifecycle
| Feature | Description |
|---------|-------------|
| Acquisition | Purchase, donation, lease |
| Depreciation | Straight-line, reducing balance |
| Transfer | Between locations/departments |
| Disposal | Sale, write-off, donation |

### 9.3 Maintenance
| Feature | Description |
|---------|-------------|
| Preventive | Scheduled maintenance |
| Corrective | Repair requests |
| AMC | Annual maintenance contracts |
| Service History | Complete log |

### 9.4 Assignment
| Feature | Description |
|---------|-------------|
| To Employee | Laptop, phone, vehicle |
| To Department | Shared equipment |
| Check-in/Out | Borrowing system |

---

## 🤝 MODULE 10: PARTNERS & AGENTS

### 10.1 Carriers
| Feature | Description |
|---------|-------------|
| Carrier Database | Airlines, shipping lines, truckers |
| Contracts | Rate agreements |
| Performance | On-time %, damage rate |
| Space Booking | Capacity reservations |

### 10.2 Overseas Agents
| Feature | Description |
|---------|-------------|
| Agent Network | Partners per country |
| Communication | Shared workspace |
| Commission | Agent fee tracking |
| Consolidation | Joint shipments |

### 10.3 Service Providers
| Feature | Description |
|---------|-------------|
| Customs Brokers | External agents |
| Insurance | Cargo insurance providers |
| Surveyors | Inspection services |
| Trucking | Local transport vendors |

---

## 👤 MODULE 11: CRM (Customer Management)

### 11.1 Customer Database
| Feature | Description |
|---------|-------------|
| Company Profile | Name, address, contacts |
| Contact Persons | Multiple per company |
| Industry/Segment | Classification |
| Credit Limit | Payment terms |

### 11.2 Sales Pipeline
| Feature | Description |
|---------|-------------|
| Leads | New opportunities |
| Opportunities | Qualified prospects |
| Quotations | Proposals/offers |
| Won/Lost Analysis | Conversion tracking |

### 11.3 Contracts
| Feature | Description |
|---------|-------------|
| Service Agreements | Terms, SLAs |
| Rate Cards | Customer-specific pricing |
| Volume Commitments | Guaranteed volumes |
| Renewal Alerts | Expiry notifications |

### 11.4 Communication
| Feature | Description |
|---------|-------------|
| Email Log | All correspondence |
| Call Notes | Meeting records |
| Tasks | Follow-up actions |
| Activity Timeline | Full history |

---

## 💵 MODULE 12: QUOTATIONS & PRICING

### 12.1 Rate Management
| Feature | Description |
|---------|-------------|
| Carrier Rates | Buy rates from carriers |
| Selling Rates | Customer pricing |
| Surcharges | Fuel, peak, hazmat |
| Currency | Multi-currency support |

### 12.2 Quote Generator
| Feature | Description |
|---------|-------------|
| Online Calculator | Customer self-service |
| Manual Quote | Staff-prepared |
| Multi-option | Compare modes/carriers |
| Validity | Quote expiry |

### 12.3 Tender Management
| Feature | Description |
|---------|-------------|
| RFQ | Request for quotation |
| Bid Submission | Carrier responses |
| Comparison | Rate analysis |
| Award | Contract assignment |

---

## 📊 MODULE 13: REPORTS & ANALYTICS

### 13.1 Operational Reports
| Report | Description |
|--------|-------------|
| Shipment Status | Active, delivered, delayed |
| Volume by Mode | Air, sea, land breakdown |
| On-Time Performance | Delivery SLA |
| Exception Report | Delays, damages, claims |

### 13.2 Financial Reports
| Report | Description |
|--------|-------------|
| Profit & Loss | Income statement |
| Balance Sheet | Assets vs liabilities |
| Cash Flow | Money movement |
| Revenue by Customer | Top customers |
| Cost Analysis | Margin per shipment |

### 13.3 HR Reports
| Report | Description |
|--------|-------------|
| Headcount | Employee count |
| Turnover | Attrition rate |
| Leave Summary | Absence patterns |
| Payroll Summary | Monthly costs |

### 13.4 Custom Reports
| Feature | Description |
|---------|-------------|
| Report Builder | Drag-drop fields |
| Saved Reports | Favorites |
| Scheduled Reports | Auto-email |
| Export | PDF, Excel, CSV |

### 13.5 Dashboards
| Feature | Description |
|---------|-------------|
| Executive Dashboard | High-level KPIs |
| Operations Dashboard | Real-time monitoring |
| Sales Dashboard | Pipeline, conversions |
| Finance Dashboard | Revenue, cash position |

---

## 🔔 MODULE 14: NOTIFICATIONS & ALERTS

| Feature | Description |
|---------|-------------|
| Email Notifications | Status updates, approvals |
| SMS Alerts | Delivery confirmations |
| In-App Notifications | Real-time updates |
| Push Notifications | Mobile app alerts |
| Webhooks | External system triggers |
| Escalations | Overdue task alerts |

---

## 📝 MODULE 15: DOCUMENT MANAGEMENT

| Feature | Description |
|---------|-------------|
| Central Repository | All documents |
| Version Control | Track changes |
| Templates | Standard documents |
| Digital Signatures | E-sign integration |
| OCR | Extract data from scans |
| Retention Policies | Auto-archive, delete |

---

## 🔍 MODULE 16: AUDIT & COMPLIANCE

| Feature | Description |
|---------|-------------|
| Audit Trail | All system changes logged |
| User Activity Log | Who did what, when |
| Access Log | Login/logout records |
| Data Export | Compliance reports |
| GDPR Compliance | Data privacy tools |
| ISO Compliance | Quality system tracking |

---

## ⚙️ MODULE 17: SYSTEM SETTINGS

### 17.1 Company Configuration
| Feature | Description |
|---------|-------------|
| Company Profile | Logo, details, branches |
| Branches/Offices | Multi-location setup |
| Working Hours | Business calendar |
| Holidays | Annual holiday list |

### 17.2 User Management
| Feature | Description |
|---------|-------------|
| Users | Create, edit, deactivate |
| Roles | Define permissions |
| Permissions | Module-level access |
| Password Policy | Security rules |
| Two-Factor Auth | 2FA setup |

### 17.3 Master Data
| Feature | Description |
|---------|-------------|
| Countries | List maintenance |
| Ports | Seaports, airports |
| Currencies | Exchange rates |
| Units of Measure | Kg, CBM, pallets |
| HS Codes | Tariff database |

### 17.4 Integration
| Feature | Description |
|---------|-------------|
| API Keys | Third-party access |
| Webhooks | Event triggers |
| EDI Setup | Carrier connections |
| Payment Gateway | Credit card processing |

---

# 5. DATABASE SCHEMA (Core Tables)

```
CORE:
├── Users, Roles, Permissions, AuditLog, Notifications

HRM:
├── Employees, Departments, Designations
├── Attendance, LeaveTypes, LeaveRequests, LeaveBalance
├── PayrollPeriods, Payslips, SalaryComponents

OPERATIONS:
├── Bookings, Shipments, Milestones, Exceptions
├── Vehicles, Drivers, Maintenance, FuelLogs
├── Warehouses, Locations, Inventory, SKUs, Movements

FINANCE:
├── Accounts, JournalEntries, Transactions
├── Invoices, InvoiceItems, Payments
├── Bills, BillItems, Expenses
├── Budgets, BudgetLines

PROCUREMENT:
├── PurchaseRequisitions, PurchaseOrders, POItems
├── GoodsReceipts, Vendors, VendorRatings

ASSETS:
├── Assets, AssetCategories, Depreciation
├── AssetMaintenance, AssetAssignments

CRM:
├── Customers, Contacts, Leads, Opportunities
├── Quotations, QuoteItems, Contracts

PARTNERS:
├── Carriers, Agents, RateCards, Surcharges
```

---

# 6. TECHNICAL STACK

| Layer | Technology |
|-------|------------|
| **Frontend** | Next.js 14 (App Router), TypeScript |
| **UI** | Tailwind CSS, Shadcn/ui, Framer Motion |
| **Charts** | Recharts / ApexCharts |
| **Tables** | TanStack Table |
| **Forms** | React Hook Form + Zod |
| **State** | Zustand / TanStack Query |
| **Auth** | NextAuth.js / Clerk |
| **Database** | PostgreSQL / Supabase |
| **ORM** | Prisma |
| **File Storage** | AWS S3 / Cloudflare R2 |
| **Email** | Resend / SendGrid |
| **SMS** | Twilio |
| **Payments** | Stripe |
| **Maps** | Mapbox / Google Maps |
| **PDF** | React-PDF |

---

# 7. IMPLEMENTATION PHASES

## Phase 1: Foundation (2 Weeks)
- [ ] Authentication system
- [ ] Dashboard layout
- [ ] User & role management
- [ ] Basic settings

## Phase 2: Core Operations (4 Weeks)
- [ ] Shipment booking & tracking
- [ ] Documents generation
- [ ] Customer portal MVP
- [ ] Basic CRM

## Phase 3: HRM (3 Weeks)
- [ ] Employee management
- [ ] Attendance & Leave
- [ ] Payroll

## Phase 4: Finance (4 Weeks)
- [ ] Chart of accounts
- [ ] AR/AP
- [ ] Invoicing
- [ ] Expense management

## Phase 5: Extended Operations (3 Weeks)
- [ ] Fleet management
- [ ] Warehouse/inventory
- [ ] Customs module

## Phase 6: Advanced (3 Weeks)
- [ ] Procurement
- [ ] Asset management
- [ ] Partners & agents

## Phase 7: Analytics & Polish (2 Weeks)
- [ ] Reports & dashboards
- [ ] Notifications
- [ ] Audit trail
- [ ] Performance optimization

---

# 8. NEXT STEPS

1. ✅ **PRD Approved** → Proceed to development
2. 🎯 **Start with MVP** → Dashboard + Shipments + Basic CRM
3. 📱 **Mobile App** → Driver app for POD
4. 🔗 **Integrations** → Carrier APIs, payment gateways

---

> **Document Version:** 2.0  
> **Created:** January 19, 2026  
> **Author:** SpeedScope Development Team

---

**Reply "GO" to start building the MVP Dashboard!** 🚀
