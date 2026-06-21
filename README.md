# 🎫 Playwright Ticket Booking Automation Framework

![Playwright](https://img.shields.io/badge/Playwright-Automation-green)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![POM](https://img.shields.io/badge/Framework-POM-orange)
![API Testing](https://img.shields.io/badge/API-Testing-blue)
![GitHub Actions](https://img.shields.io/badge/CI/CD-GitHub%20Actions-success)

---

## 📌 Project Overview

A robust End-to-End Test Automation Framework built using **Playwright** and **JavaScript** for automating ticket booking workflows in the EventHub application.

The framework follows the **Page Object Model (POM)** design pattern and covers complete business-critical scenarios including authentication, event booking, booking history validation, refund eligibility checks, API integration, and cross-browser execution.

---

## 🚀 Key Features

✅ API Authentication using Playwright APIRequestContext

✅ Token-Based Login using Local Storage

✅ Event Search & Navigation

✅ Ticket Booking Automation

✅ Booking History Validation

✅ Refund Eligibility Validation

✅ Page Object Model (POM)

✅ Reusable Components & Utilities

✅ Cross-Browser Testing

✅ GitHub Actions CI/CD Integration

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|----------|
| Playwright | UI Automation |
| JavaScript | Programming Language |
| Node.js | Runtime Environment |
| Git | Version Control |
| GitHub | Repository Management |
| GitHub Actions | CI/CD |
| REST API | Authentication |
| POM | Framework Design Pattern |

---

## 📂 Framework Structure

```text
playwright-ticket-booking-automation
│
├── pages
│   ├── LoginPage.js
│   ├── EventPage.js
│   ├── BookingPage.js
│   ├── OrdersPage.js
│   └── RefundPage.js
│
├── tests
│   ├── login.spec.js
│   ├── ticketBooking.spec.js
│   ├── bookingHistory.spec.js
│   ├── ticketRefundEligibility.spec.js
│   └── apiValidation.spec.js
│
├── utils
│   └── loginHelper.js
│
├── playwright.config.js
├── package.json
└── README.md
```

---

## 🎯 Automated Test Scenarios

### 🔐 Authentication

- Valid Login
- API Authentication
- Token-Based Login Validation

### 🎫 Event Management

- Event Navigation
- Event Selection
- Event Search Validation

### 🎟️ Ticket Booking

- Single Ticket Booking
- Multi-Ticket Booking
- Booking Confirmation Validation

### 📦 Booking History

- Booking History Validation
- Booking Details Verification
- Booking Reference Validation

### 💰 Refund Validation

- Single Ticket Refund Eligibility
- Group Ticket Non-Refund Eligibility
- Refund Response Verification

### 🌐 API Testing

- Login API Validation
- Authentication Token Generation
- API Response Validation

---

## ⚡ Playwright Features Implemented

### API Authentication

```javascript
const apiContext = await request.newContext();

const response = await apiContext.post(
  '/api/auth/login',
  {
    data: loginPayload
  }
);
```

### Token Injection

```javascript
await page.addInitScript(token => {
  window.localStorage.setItem(
    'eventhub_token',
    token
  );
}, token);
```

### Assertions

```javascript
await expect(
  refundResult
).toContainText(
  'Eligible for refund'
);
```

---

## ▶️ Installation

Clone Repository

```bash
git clone https://github.com/ShivaniNarayanan/playwright-ticket-booking-automation.git
```

Navigate to Project

```bash
cd playwright-ticket-booking-automation
```

Install Dependencies

```bash
npm install
```

Install Browsers

```bash
npx playwright install
```

---

## ▶️ Execute Tests

Run All Tests

```bash
npx playwright test
```

Run Specific Test

```bash
npx playwright test tests/ticketBooking.spec.js
```

Run in Headed Mode

```bash
npx playwright test --headed
```

Run Specific Browser

```bash
npx playwright test --project=chromium
```

---

## 📊 Reporting

### Open HTML Report

```bash
npx playwright show-report
```

### Includes

- HTML Reports
- Execution Logs
- Failure Screenshots
- Trace Viewer Support

---

## 🔥 Framework Highlights

- Industry Standard POM Framework
- API + UI Hybrid Testing
- Reusable Page Classes
- Clean Test Architecture
- Scalable Design
- Real-World Ticket Booking Workflow
- Cross-Browser Execution
- CI/CD Ready Framework

---

## 🔮 Future Enhancements

- Network Interception
- Data-Driven Testing
- Playwright Fixtures
- Parallel Execution
- Database Validation
- Docker Integration
- Advanced Reporting

---

## 👩‍💻 Author

### Shivani Narayanan

**QA Automation Engineer**

Skills:
- Playwright
- JavaScript
- API Testing
- SQL
- GitHub Actions
- CI/CD
- Manual Testing

GitHub:
https://github.com/ShivaniNarayanan

---

⭐ If you found this project useful, don't forget to star the repository.
