# E-Commerce Cake Shop - Sweet Delights

## 🎂 Project Overview

A fully functional e-commerce cake shop with Spring Boot backend and React/Next.js frontend, featuring:
- User authentication with JWT
- Advanced product filtering (by price, name, featured status, category)
- Shopping cart functionality
- Stripe payment integration
- Responsive design with Tailwind CSS

## 🚀 Live Demo

**Frontend (Deployed on Vercel):** https://agentic-33104419.vercel.app

## 🛠️ Technology Stack

### Backend (Spring Boot)
- Java 17
- Spring Boot 3.1.5
- Spring Security with JWT authentication
- Spring Data JPA
- H2 Database (in-memory)
- Stripe Java SDK for payments
- Maven

### Frontend (React/Next.js)
- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Stripe React Elements
- Axios for API calls
- Context API for state management

## 📋 Features

### Authentication System
- User registration with validation
- Secure login with JWT tokens
- Protected routes
- Role-based access control

### Product Management
- Browse all cakes with beautiful card layout
- Advanced filtering system:
  - Search by cake name
  - Filter by price range (min/max)
  - Filter by category
  - Filter featured products only
  - Sort by price or name (ascending/descending)
- Product details with images
- Stock availability tracking

### Shopping Cart
- Add/remove items
- Update quantities
- Persistent cart (localStorage)
- Real-time price calculations
- Shipping cost calculation

### Checkout & Payment
- Stripe payment integration
- Secure payment processing
- Order confirmation
- Customer information collection

## 🏗️ Project Structure

```
├── backend/                    # Spring Boot Backend
│   ├── src/main/java/com/cakeshop/
│   │   ├── config/            # Security, CORS, Data initialization
│   │   ├── controller/        # REST API endpoints
│   │   ├── dto/              # Data Transfer Objects
│   │   ├── model/            # JPA Entities
│   │   ├── repository/       # Data repositories
│   │   ├── security/         # JWT and authentication
│   │   ├── service/          # Business logic
│   │   └── specification/    # JPA Specifications for filtering
│   └── pom.xml
│
├── app/                       # Next.js Pages
│   ├── layout.tsx            # Root layout
│   ├── page.tsx              # Home page with products
│   ├── login/                # Login page
│   ├── signup/               # Registration page
│   ├── cart/                 # Shopping cart
│   ├── checkout/             # Checkout process
│   └── success/              # Payment success
│
├── components/               # React Components
│   ├── Navbar.tsx
│   ├── Hero.tsx
│   ├── CakeCard.tsx
│   ├── CakeFilters.tsx
│   └── CheckoutForm.tsx
│
├── context/                  # React Context
│   ├── AuthContext.tsx
│   └── CartContext.tsx
│
├── services/                 # API Services
│   └── api.ts
│
└── types/                    # TypeScript Types
    └── index.ts
```

## 🔧 Running Locally

### Backend Setup

1. Navigate to backend directory:
```bash
cd backend
```

2. Build and run with Maven:
```bash
mvn clean install
mvn spring-boot:run
```

The backend will start on http://localhost:8080

**Note:** The backend uses H2 in-memory database and includes sample data initialization.

### Frontend Setup

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
NEXT_PUBLIC_API_URL=http://localhost:8080
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

3. Run development server:
```bash
npm run dev
```

The frontend will start on http://localhost:3000

## 🎨 Sample Products

The application comes pre-loaded with 12 delicious cake varieties:
- Chocolate Delight
- Vanilla Dream
- Red Velvet Romance
- Strawberry Bliss
- Lemon Zest
- Tiramisu Tower
- Black Forest
- Carrot Cake
- Blueberry Cheesecake
- Caramel Macchiato
- Funfetti Birthday
- Triple Chocolate

## 🔐 API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user

### Cakes
- `GET /api/cakes` - Get all cakes
- `GET /api/cakes/{id}` - Get cake by ID
- `GET /api/cakes/featured` - Get featured cakes
- `POST /api/cakes/filter` - Filter cakes (advanced search)

### Payment
- `POST /api/payment/create-payment-intent` - Create Stripe payment
- `POST /api/payment/confirm/{paymentIntentId}` - Confirm payment

## 🎯 Key Features Implementation

### Advanced Filtering
The filtering system uses JPA Specifications to dynamically build queries:
- Name search with case-insensitive matching
- Price range filtering
- Featured products filter
- Category filtering
- Multiple sorting options

### JWT Authentication
- Secure token generation with HMAC SHA512
- Token validation on protected routes
- User details stored in security context

### Shopping Cart
- Client-side state management with React Context
- Persistent storage using localStorage
- Real-time cart updates

### Payment Processing
- Stripe Elements integration
- Secure payment intent creation
- Order tracking with payment status

## 🌐 Deployment

### Frontend (Vercel)
The frontend is deployed on Vercel and accessible at:
https://agentic-33104419.vercel.app

### Backend Deployment
For production, the Spring Boot backend should be deployed to:
- AWS (EC2, Elastic Beanstalk)
- Heroku
- Google Cloud Platform
- Azure

Update the frontend `NEXT_PUBLIC_API_URL` environment variable to point to your deployed backend.

## 📝 Notes

- **Database:** Currently uses H2 in-memory database. For production, switch to PostgreSQL or MySQL.
- **Stripe:** The app uses Stripe test mode. Configure production keys for live payments.
- **Images:** Product images are loaded from Unsplash CDN.
- **CORS:** Configured to allow both localhost and Vercel domains.

## 🔒 Security Considerations

- Passwords are hashed using BCrypt
- JWT tokens expire after 24 hours
- CORS is properly configured
- Input validation on all forms
- Protected API routes

## 🎓 Testing Users

You can create your own account or use test credentials after registration.

## 📄 License

This project is created for demonstration purposes.

---

Built with ❤️ using Spring Boot and Next.js
