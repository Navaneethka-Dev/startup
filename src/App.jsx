import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { useState, createContext, useContext } from 'react'
import LandingPage from './pages/LandingPage'
import CustomerApp from './pages/CustomerApp'
import RestaurantDetail from './pages/RestaurantDetail'
import Dashboard from './pages/Dashboard'
import QueueManagement from './pages/QueueManagement'
import MenuManagement from './pages/MenuManagement'
import Analytics from './pages/Analytics'
import TableManagement from './pages/TableManagement'
import Orders from './pages/Orders'
import Settings from './pages/Settings'
import { ToastProvider } from './components/Toast'
import './index.css'

// Create contexts for global state
export const AppContext = createContext()

// Sample restaurant data
const sampleRestaurants = [
  {
    id: 1,
    name: "The Golden Fork",
    cuisine: "Italian Fine Dining",
    rating: 4.8,
    waitTime: 25,
    status: "busy",
    distance: "0.5 km",
    priceRange: "$$$",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800",
    tables: [
      { id: 1, number: 1, seats: 2, status: "available" },
      { id: 2, number: 2, seats: 2, status: "occupied", timeLeft: 15 },
      { id: 3, number: 3, seats: 4, status: "occupied", timeLeft: 25 },
      { id: 4, number: 4, seats: 4, status: "available" },
      { id: 5, number: 5, seats: 6, status: "reserved" },
      { id: 6, number: 6, seats: 6, status: "occupied", timeLeft: 10 },
      { id: 7, number: 7, seats: 8, status: "available" },
      { id: 8, number: 8, seats: 2, status: "occupied", timeLeft: 20 },
      { id: 9, number: 9, seats: 4, status: "occupied", timeLeft: 5 },
      { id: 10, number: 10, seats: 4, status: "available" },
    ],
    menu: {
      starters: [
        { id: 1, name: "Bruschetta Trio", description: "Toasted bread with tomato, mushroom & olive tapenade", price: 12.99, image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400", prepTime: 10 },
        { id: 2, name: "Caprese Salad", description: "Fresh mozzarella, tomatoes, basil with balsamic glaze", price: 14.99, image: "https://images.unsplash.com/photo-1608897013039-887f21d8c804?w=400", prepTime: 8 },
        { id: 3, name: "Arancini", description: "Crispy risotto balls with marinara sauce", price: 11.99, image: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?w=400", prepTime: 12 },
      ],
      mains: [
        { id: 4, name: "Truffle Risotto", description: "Arborio rice with black truffle and parmesan", price: 28.99, image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400", prepTime: 25 },
        { id: 5, name: "Osso Buco", description: "Braised veal shanks with gremolata", price: 38.99, image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400", prepTime: 20 },
        { id: 6, name: "Lobster Linguine", description: "Fresh pasta with Maine lobster in tomato cream", price: 42.99, image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?w=400", prepTime: 22 },
        { id: 7, name: "Grilled Branzino", description: "Mediterranean sea bass with herbs and lemon", price: 34.99, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400", prepTime: 18 },
      ],
      desserts: [
        { id: 8, name: "Tiramisu", description: "Classic Italian coffee-flavored dessert", price: 10.99, image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400", prepTime: 5 },
        { id: 9, name: "Panna Cotta", description: "Vanilla cream with berry compote", price: 9.99, image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400", prepTime: 5 },
      ],
      drinks: [
        { id: 10, name: "Italian Espresso", description: "Double shot of premium espresso", price: 4.99, image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=400", prepTime: 3 },
        { id: 11, name: "Aperol Spritz", description: "Classic Italian cocktail", price: 12.99, image: "https://images.unsplash.com/photo-1560512823-829485b8bf24?w=400", prepTime: 5 },
      ]
    }
  },
  {
    id: 2,
    name: "Sakura Garden",
    cuisine: "Japanese • Sushi Bar",
    rating: 4.9,
    waitTime: 15,
    status: "open",
    distance: "0.8 km",
    priceRange: "$$$$",
    image: "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800",
    tables: [
      { id: 1, number: 1, seats: 2, status: "available" },
      { id: 2, number: 2, seats: 2, status: "available" },
      { id: 3, number: 3, seats: 4, status: "occupied", timeLeft: 20 },
      { id: 4, number: 4, seats: 4, status: "available" },
      { id: 5, number: 5, seats: 6, status: "occupied", timeLeft: 30 },
    ],
    menu: {
      starters: [
        { id: 1, name: "Edamame", description: "Steamed soybeans with sea salt", price: 6.99, image: "https://images.unsplash.com/photo-1564093497595-593b96d80180?w=400", prepTime: 5 },
        { id: 2, name: "Miso Soup", description: "Traditional Japanese soup with tofu and wakame", price: 5.99, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400", prepTime: 5 },
      ],
      mains: [
        { id: 3, name: "Dragon Roll", description: "Eel, cucumber, avocado with special sauce", price: 18.99, image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400", prepTime: 15 },
        { id: 4, name: "Omakase Platter", description: "Chef's selection of premium sushi", price: 68.99, image: "https://images.unsplash.com/photo-1553621042-f6e147245754?w=400", prepTime: 20 },
        { id: 5, name: "Wagyu Beef Set", description: "A5 Wagyu with seasonal vegetables", price: 89.99, image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=400", prepTime: 25 },
      ],
      desserts: [
        { id: 6, name: "Mochi Ice Cream", description: "Assorted flavors", price: 8.99, image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400", prepTime: 5 },
      ],
      drinks: [
        { id: 7, name: "Premium Sake", description: "Daiginjo-class sake", price: 24.99, image: "https://images.unsplash.com/photo-1516594915307-8f71d0e61c6c?w=400", prepTime: 3 },
      ]
    }
  },
  {
    id: 3,
    name: "Spice Route",
    cuisine: "Indian Fusion",
    rating: 4.6,
    waitTime: 35,
    status: "busy",
    distance: "1.2 km",
    priceRange: "$$",
    image: "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800",
    tables: [
      { id: 1, number: 1, seats: 2, status: "occupied", timeLeft: 10 },
      { id: 2, number: 2, seats: 4, status: "occupied", timeLeft: 25 },
      { id: 3, number: 3, seats: 4, status: "occupied", timeLeft: 15 },
      { id: 4, number: 4, seats: 6, status: "reserved" },
      { id: 5, number: 5, seats: 8, status: "occupied", timeLeft: 40 },
    ],
    menu: {
      starters: [
        { id: 1, name: "Samosa Chaat", description: "Crispy samosas with tangy chutneys", price: 9.99, image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400", prepTime: 10 },
      ],
      mains: [
        { id: 2, name: "Butter Chicken", description: "Creamy tomato-based curry", price: 18.99, image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=400", prepTime: 20 },
        { id: 3, name: "Biryani Royale", description: "Aromatic rice with lamb and saffron", price: 24.99, image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400", prepTime: 25 },
      ],
      desserts: [
        { id: 4, name: "Gulab Jamun", description: "Sweet milk dumplings in syrup", price: 7.99, image: "https://images.unsplash.com/photo-1666190094726-2a0a40d25444?w=400", prepTime: 5 },
      ],
      drinks: [
        { id: 5, name: "Mango Lassi", description: "Creamy yogurt drink", price: 5.99, image: "https://images.unsplash.com/photo-1527661591475-527312dd65f5?w=400", prepTime: 5 },
      ]
    }
  },
  {
    id: 4,
    name: "Le Petit Bistro",
    cuisine: "French Contemporary",
    rating: 4.7,
    waitTime: 0,
    status: "open",
    distance: "0.3 km",
    priceRange: "$$$",
    image: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800",
    tables: [
      { id: 1, number: 1, seats: 2, status: "available" },
      { id: 2, number: 2, seats: 2, status: "available" },
      { id: 3, number: 3, seats: 4, status: "available" },
      { id: 4, number: 4, seats: 4, status: "occupied", timeLeft: 45 },
    ],
    menu: {
      starters: [
        { id: 1, name: "French Onion Soup", description: "Classic soup with gruyère crouton", price: 12.99, image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400", prepTime: 10 },
      ],
      mains: [
        { id: 2, name: "Coq au Vin", description: "Braised chicken in red wine", price: 28.99, image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=400", prepTime: 25 },
        { id: 3, name: "Beef Bourguignon", description: "Slow-cooked beef stew", price: 32.99, image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400", prepTime: 30 },
      ],
      desserts: [
        { id: 4, name: "Crème Brûlée", description: "Vanilla custard with caramelized sugar", price: 11.99, image: "https://images.unsplash.com/photo-1470324161839-ce2bb6fa6bc3?w=400", prepTime: 5 },
      ],
      drinks: [
        { id: 5, name: "French Wine Selection", description: "Sommelier's choice", price: 18.99, image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400", prepTime: 3 },
      ]
    }
  }
]

// Sample queue data
const sampleQueue = [
  { id: 1, name: "John Smith", partySize: 4, waitTime: 5, phone: "***-***-1234", joinedAt: new Date(Date.now() - 25 * 60000) },
  { id: 2, name: "Sarah Johnson", partySize: 2, waitTime: 12, phone: "***-***-5678", joinedAt: new Date(Date.now() - 18 * 60000) },
  { id: 3, name: "Michael Chen", partySize: 6, waitTime: 18, phone: "***-***-9012", joinedAt: new Date(Date.now() - 12 * 60000) },
  { id: 4, name: "Emily Davis", partySize: 3, waitTime: 22, phone: "***-***-3456", joinedAt: new Date(Date.now() - 8 * 60000) },
  { id: 5, name: "Robert Wilson", partySize: 2, waitTime: 28, phone: "***-***-7890", joinedAt: new Date(Date.now() - 2 * 60000) },
]

function App() {
  const [restaurants] = useState(sampleRestaurants)
  const [queue, setQueue] = useState(sampleQueue)
  const [cart, setCart] = useState([])
  const [userQueueStatus, setUserQueueStatus] = useState(null)

  const addToCart = (item, restaurantId) => {
    const existingItem = cart.find(cartItem => cartItem.id === item.id && cartItem.restaurantId === restaurantId)
    if (existingItem) {
      setCart(cart.map(cartItem =>
        cartItem.id === item.id && cartItem.restaurantId === restaurantId
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      ))
    } else {
      setCart([...cart, { ...item, restaurantId, quantity: 1 }])
    }
  }

  const removeFromCart = (itemId, restaurantId) => {
    setCart(cart.filter(item => !(item.id === itemId && item.restaurantId === restaurantId)))
  }

  const updateCartQuantity = (itemId, restaurantId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId, restaurantId)
    } else {
      setCart(cart.map(item =>
        item.id === itemId && item.restaurantId === restaurantId
          ? { ...item, quantity }
          : item
      ))
    }
  }

  const joinQueue = (restaurantId, partySize, name, phone) => {
    const position = queue.length + 1
    const estimatedWait = position * 8 // Rough estimate: 8 mins per party
    const newEntry = {
      id: Date.now(),
      name,
      partySize,
      phone,
      waitTime: estimatedWait,
      joinedAt: new Date()
    }
    setQueue([...queue, newEntry])
    setUserQueueStatus({
      position,
      estimatedWait,
      restaurantId,
      partySize
    })
    return newEntry
  }

  const leaveQueue = () => {
    setUserQueueStatus(null)
  }

  const contextValue = {
    restaurants,
    queue,
    setQueue,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    userQueueStatus,
    joinQueue,
    leaveQueue
  }

  return (
    <AppContext.Provider value={contextValue}>
      <ToastProvider>
        <Router>
          <div className="app">
            <div className="app-background">
              <div className="floating-orb floating-orb-1"></div>
              <div className="floating-orb floating-orb-2"></div>
              <div className="floating-orb floating-orb-3"></div>
            </div>
            <Routes>
              {/* Landing & Customer Routes */}
              <Route path="/" element={<LandingPage />} />
              <Route path="/app" element={<CustomerApp />} />
              <Route path="/restaurant/:id" element={<RestaurantDetail />} />

              {/* Dashboard Routes */}
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/dashboard/queue" element={<QueueManagement />} />
              <Route path="/dashboard/tables" element={<TableManagement />} />
              <Route path="/dashboard/menu" element={<MenuManagement />} />
              <Route path="/dashboard/orders" element={<Orders />} />
              <Route path="/dashboard/analytics" element={<Analytics />} />
              <Route path="/dashboard/settings" element={<Settings />} />
            </Routes>
          </div>
        </Router>
      </ToastProvider>
    </AppContext.Provider>
  )
}

export default App
