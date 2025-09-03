User Authentication:

Login System: Secure login with email and password authentication
Hardcoded Credentials: Use test@test.com / 123456 for demo access
Session Persistence: Login state maintained using localStorage
Protected Routes: Automatic redirection to products page after successful login

Product Catalog:

Product Fetching: Dynamic product data retrieved from FakeStore API
Grid Layout: Responsive product grid displaying essential information
Product Details: Each product card shows image, title, price, and rating
Add to Cart: One-click addition of products to shopping cart

Shopping Cart:

Cart Management: Full CRUD operations for cart items
Quantity Control: Increase/decrease item quantities with intuitive buttons
Real-time Updates: Instant cart updates with visual feedback
Cart Summary: Order summary with subtotal, discounts, and total calculation
Clear Cart: One-click option to remove all items from cart

User Interface:

Responsive Design: Optimized for desktop, tablet, and mobile devices
Modern Styling: Clean, attractive interface built with Tailwind CSS
Visual Feedback: Toast notifications for all cart actions
Navigation: Persistent cart item count in navigation bar

Technology Stack:

Frontend Framework: React 18 with TypeScript
State Management: React Context API with useState and useEffect
Styling: Tailwind CSS for utility-first styling
HTTP Client: Fetch API for data retrieval
Icons: Lucide React for consistent iconography
Storage: Browser localStorage for persistence
