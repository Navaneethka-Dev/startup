# QDine - Smart Restaurant Queue Management System 🍽️

> Transform the dining experience with AI-powered queue management, real-time table tracking, and seamless pre-ordering.

![QDine Banner](https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200)

## 🌟 Features

### For Customers
- **Live Table Map**: Real-time visualization of table availability with intuitive color coding
- **AI Wait Predictions**: Smart algorithms predict wait times based on order patterns
- **Virtual Queue**: Join from anywhere and get notified when your table is ready
- **Pre-Order Menu**: Browse and order ahead to minimize waiting time

### For Restaurant Managers
- **Dashboard Analytics**: Comprehensive insights to optimize operations
- **Floor Management**: Bird's-eye view of restaurant with AI predictions
- **Queue Management**: Efficient handling of waiting customers
- **Order Integration**: Pre-orders go directly to kitchen

## 🚀 Tech Stack

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **Framer Motion** for animations
- **Recharts** for analytics visualization
- **Lucide React** for icons

### Backend
- **Node.js** with Express
- **PostgreSQL** database
- **JWT** authentication
- RESTful API architecture

### Deployment
- **Railway** for database hosting
- **Docker** containerization
- **Nginx** for production serving

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- PostgreSQL (or Docker)

### Frontend Setup

```bash
# Navigate to project directory
cd Qdine-pe

# Install dependencies
npm install

# Start development server
npm run dev
```

### Backend Setup

```bash
# Navigate to server directory
cd server

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Update DATABASE_URL in .env with your PostgreSQL connection

# Run migrations
npm run db:migrate

# Seed sample data
npm run db:seed

# Start server
npm run dev
```

### Docker Setup (Recommended)

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

## 🔧 Environment Variables

### Frontend (.env)
```
VITE_API_URL=http://localhost:3001
```

### Backend (server/.env)
```
PORT=3001
NODE_ENV=development
DATABASE_URL=postgresql://postgres:password@localhost:5432/qdine
JWT_SECRET=your-secret-key
FRONTEND_URL=http://localhost:5173
```

## 🌐 API Endpoints

### Restaurants
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/restaurants` | Get all restaurants |
| GET | `/api/restaurants/:id` | Get restaurant by ID |
| POST | `/api/restaurants` | Create restaurant |
| PUT | `/api/restaurants/:id` | Update restaurant |

### Queue
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/queue/restaurant/:id` | Get queue for restaurant |
| POST | `/api/queue/join` | Join queue |
| PUT | `/api/queue/:id/seat` | Seat customer |
| PUT | `/api/queue/:id/cancel` | Cancel queue entry |

### Tables
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tables/restaurant/:id` | Get all tables |
| PUT | `/api/tables/:id/status` | Update table status |
| GET | `/api/tables/:id/prediction` | Get AI prediction |

### Menu
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/menu/restaurant/:id` | Get menu (grouped) |
| POST | `/api/menu/items` | Add menu item |
| PUT | `/api/menu/items/:id` | Update menu item |

### Orders
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/orders` | Create order |
| GET | `/api/orders/:id` | Get order with items |
| PUT | `/api/orders/:id/status` | Update order status |

### Analytics
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/analytics/restaurant/:id/overview` | Get overview stats |
| GET | `/api/analytics/restaurant/:id/revenue` | Get revenue data |
| GET | `/api/analytics/restaurant/:id/top-items` | Get top dishes |

## 🚢 Deployment

### Railway Deployment

1. Create a new project on [Railway](https://railway.app)
2. Add a PostgreSQL database
3. Deploy the server:
   ```bash
   cd server
   railway up
   ```
4. Set environment variables in Railway dashboard

### Vercel Deployment (Frontend)

1. Connect your GitHub repository to [Vercel](https://vercel.com)
2. Set `VITE_API_URL` environment variable
3. Deploy

## 📱 Screenshots

### Landing Page
Beautiful landing page with feature highlights and call-to-action

### Customer App
- Restaurant discovery with live availability
- Real-time table map visualization
- Menu browsing and pre-ordering

### Restaurant Dashboard
- Floor management with AI predictions
- Queue management interface
- Analytics and insights

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern SaaS applications
- Icons by [Lucide](https://lucide.dev)
- Charts by [Recharts](https://recharts.org)

---

**Built with ❤️ for better dining experiences**
