import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// In-memory data persistence (simulating database state synced with localStorage on client)
const orders = [
  {
    id: 'ORD-8492',
    clientName: 'Sarah Jenkins',
    clientEmail: 'sarah@fintechsolutions.io',
    clientCompany: 'Fintech Solutions Inc.',
    clientPhone: '+1 (555) 234-5678',
    projectType: 'Fullstack Enterprise App',
    selectedStack: ['react', 'express', 'nodejs', 'mssql'],
    budgetRange: '$2,500 - $5,000',
    deadline: '3 weeks',
    projectScope: 'Real-time financial analytics dashboard with secure auth, SQL Server stored procedures, and Express REST API.',
    featuresRequested: ['Authentication & Auth Roles', 'Interactive Charts', 'MS SQL Database Schema', 'Admin Control Panel'],
    estimatedPrice: 3800,
    status: 'in_progress',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
    developerNotes: 'DB Schema drafted in MS SQL Server. Frontend React layout components in progress.'
  },
  {
    id: 'ORD-7201',
    clientName: 'Alex Rivera',
    clientEmail: 'alex.rivera@nexustechnologies.com',
    clientCompany: 'Nexus Tech',
    projectType: 'Firebase + React Web App',
    selectedStack: ['react', 'firebase', 'nodejs'],
    budgetRange: '$1,500 - $2,500',
    deadline: '2 weeks',
    projectScope: 'Collaborative task management web app using Firestore real-time snapshots and Firebase Auth.',
    featuresRequested: ['Firebase Auth', 'Firestore Real-time DB', 'Mobile Responsive Layout'],
    estimatedPrice: 1950,
    status: 'completed',
    createdAt: new Date(Date.now() - 86400000 * 7).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    developerNotes: 'Project completed and delivered to client with documentation.'
  }
];

const contactMessages = [];

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes FIRST
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', uptime: process.uptime(), timestamp: new Date().toISOString() });
  });

  // Execute MSSQL Query against Server / Firebase State
  app.post('/api/mssql/query', (req, res) => {
    try {
      const { sql } = req.body;
      if (!sql || typeof sql !== 'string') {
        res.status(400).json({ error: 'SQL query string required.' });
        return;
      }

      const sqlUpper = sql.trim().toUpperCase();

      if (sqlUpper.startsWith('SELECT')) {
        if (sqlUpper.includes('INFORMATION_SCHEMA') || sqlUpper.includes('SYS.TABLES')) {
          res.json({
            columns: ['TABLE_NAME', 'TABLE_TYPE', 'DATABASE_ENGINE'],
            rows: [
              { TABLE_NAME: 'orders', TABLE_TYPE: 'BASE TABLE', DATABASE_ENGINE: 'Firebase Firestore / Memory Sync' },
              { TABLE_NAME: 'contact_messages', TABLE_TYPE: 'BASE TABLE', DATABASE_ENGINE: 'Firebase Firestore / Memory Sync' }
            ],
            rowsAffected: 2,
            message: 'Query executed successfully.'
          });
          return;
        }

        let filtered = [...orders];
        if (sqlUpper.includes("WHERE STATUS = 'PENDING'")) {
          filtered = filtered.filter(o => o.status === 'pending');
        } else if (sqlUpper.includes("WHERE STATUS = 'COMPLETED'")) {
          filtered = filtered.filter(o => o.status === 'completed');
        }

        res.json({
          columns: ['id', 'clientName', 'clientEmail', 'projectType', 'estimatedPrice', 'status', 'createdAt'],
          rows: filtered,
          rowsAffected: filtered.length,
          message: `(MSSQL) Query returned ${filtered.length} row(s).`
        });
        return;
      }

      if (sqlUpper.startsWith('UPDATE')) {
        // e.g., UPDATE orders SET status = 'in_progress' WHERE id = 'ORD-8492'
        const idMatch = sql.match(/WHERE\s+id\s*=\s*'([^']+)'/i);
        if (idMatch) {
          const targetId = idMatch[1];
          const ord = orders.find(o => o.id.toUpperCase() === targetId.toUpperCase());
          if (ord) {
            ord.status = 'in_progress';
            ord.developerNotes = 'Updated via MSSQL server query';
            res.json({ success: true, rowsAffected: 1, message: `Updated 1 row in orders (ID: ${targetId}).` });
            return;
          }
        }
        res.json({ success: true, rowsAffected: orders.length, message: `Updated ${orders.length} order(s).` });
        return;
      }

      res.json({ success: true, rowsAffected: 1, message: 'MSSQL command executed successfully.' });
    } catch (err) {
      console.error('Server MSSQL Query Error:', err);
      res.status(500).json({ error: 'MSSQL Execution Failed', details: err.message });
    }
  });

  // Get stats
  app.get('/api/stats', (_req, res) => {
    const totalOrders = orders.length;
    const completedOrders = orders.filter(o => o.status === 'completed').length;
    const activeOrders = orders.filter(o => ['pending', 'reviewed', 'in_progress', 'testing'].includes(o.status)).length;
    res.json({
      totalOrders,
      completedOrders,
      activeOrders,
      satisfactionRate: 100,
      techStack: ['React 19', 'Node.js', 'Express', 'Firebase', 'MS SQL']
    });
  });

  // Create Order
  app.post('/api/orders', (req, res) => {
    try {
      const {
        clientName,
        clientEmail,
        clientCompany,
        clientPhone,
        projectType,
        selectedStack,
        budgetRange,
        deadline,
        projectScope,
        featuresRequested,
        estimatedPrice
      } = req.body;

      if (!clientName || !clientEmail || !projectType || !projectScope) {
        res.status(400).json({ error: 'Missing required fields: name, email, project type, and project scope are required.' });
        return;
      }

      const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;
      const newOrder = {
        id: orderId,
        clientName,
        clientEmail,
        clientCompany: clientCompany || '',
        clientPhone: clientPhone || '',
        projectType,
        selectedStack: Array.isArray(selectedStack) ? selectedStack : ['react', 'nodejs', 'express'],
        budgetRange: budgetRange || 'Flexible',
        deadline: deadline || 'As soon as possible',
        projectScope,
        featuresRequested: Array.isArray(featuresRequested) ? featuresRequested : [],
        estimatedPrice: Number(estimatedPrice) || 1200,
        status: 'pending',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        developerNotes: 'Order received. Awaiting initial technical review.'
      };

      orders.unshift(newOrder);
      res.status(201).json({ success: true, order: newOrder, message: 'Order submitted successfully!' });
    } catch (err) {
      console.error('Error creating order:', err);
      res.status(500).json({ error: 'Internal server error processing order.' });
    }
  });

  // Get all orders (for Freelancer Admin view)
  app.get('/api/orders', (_req, res) => {
    res.json({ orders });
  });

  // Get single order by ID or Search by Email
  app.get('/api/orders/:id', (req, res) => {
    const searchId = req.params.id.trim().toUpperCase();
    const order = orders.find(o => o.id.toUpperCase() === searchId || o.clientEmail.toLowerCase() === searchId.toLowerCase());

    if (!order) {
      res.status(404).json({ error: `Order with ID or Email '${req.params.id}' not found.` });
      return;
    }

    res.json({ order });
  });

  // Update order status (Admin operation)
  app.patch('/api/orders/:id', (req, res) => {
    const { id } = req.params;
    const { status, developerNotes } = req.body;

    const orderIndex = orders.findIndex(o => o.id.toUpperCase() === id.toUpperCase());
    if (orderIndex === -1) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }

    if (status) orders[orderIndex].status = status;
    if (developerNotes !== undefined) orders[orderIndex].developerNotes = developerNotes;
    orders[orderIndex].updatedAt = new Date().toISOString();

    res.json({ success: true, order: orders[orderIndex] });
  });

  // Send Contact Message
  app.post('/api/contact', (req, res) => {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      res.status(400).json({ error: 'Name, email, and message are required.' });
      return;
    }

    const newMessage = {
      id: `MSG-${Date.now().toString().slice(-6)}`,
      name,
      email,
      subject: subject || 'General Inquiry',
      message,
      createdAt: new Date().toISOString()
    };

    contactMessages.unshift(newMessage);
    res.status(201).json({ success: true, message: 'Message sent successfully! I will get back to you within 2 hours.' });
  });

  // Vite middleware or production static server
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Freelancing Studio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
