const express = require('express');
const cors = require('cors');
const path = require('path');
const { Low, JSONFile } = require('lowdb');

const app = express();
app.use(cors());
app.use(express.json());

const file = path.join(__dirname, 'db.json');
const adapter = new JSONFile(file);
const db = new Low(adapter);

async function init() {
  await db.read();
  db.data = db.data || { menu: [], orders: [], reservations: [] };
  await db.write();
}
init();

// Helpers
function id(){return Date.now().toString();}

// --- Menu endpoints ---
app.get('/api/menu', async (req,res)=>{ await db.read(); res.json(db.data.menu); });
app.post('/api/menu', async (req,res)=>{ const {name,price} = req.body; if(!name) return res.status(400).json({error:'name required'}); const item = { id: id(), name, price: Number(price)||0 }; db.data.menu.push(item); await db.write(); res.status(201).json(item); });
app.put('/api/menu/:id', async (req,res)=>{ const {id} = req.params; const {name,price} = req.body; await db.read(); const idx = db.data.menu.findIndex(m=>m.id===id); if(idx===-1) return res.status(404).json({error:'not found'}); db.data.menu[idx] = {...db.data.menu[idx], name: name ?? db.data.menu[idx].name, price: price ?? db.data.menu[idx].price}; await db.write(); res.json(db.data.menu[idx]); });
app.delete('/api/menu/:id', async (req,res)=>{ const {id} = req.params; await db.read(); db.data.menu = db.data.menu.filter(m=>m.id!==id); await db.write(); res.status(204).end(); });

// --- Orders endpoints ---
app.get('/api/orders', async (req,res)=>{ await db.read(); res.json(db.data.orders); });
app.post('/api/orders', async (req,res)=>{ const {note,status='pending'} = req.body; if(!note) return res.status(400).json({error:'note required'}); const order = { id: id(), note, status }; db.data.orders.unshift(order); await db.write(); res.status(201).json(order); });
app.put('/api/orders/:id', async (req,res)=>{ const {id} = req.params; const {status} = req.body; await db.read(); const idx = db.data.orders.findIndex(o=>o.id===id); if(idx===-1) return res.status(404).json({error:'not found'}); db.data.orders[idx].status = status ?? db.data.orders[idx].status; await db.write(); res.json(db.data.orders[idx]); });
app.delete('/api/orders/:id', async (req,res)=>{ const {id} = req.params; await db.read(); db.data.orders = db.data.orders.filter(o=>o.id!==id); await db.write(); res.status(204).end(); });

// --- Reservations endpoints ---
app.get('/api/reservations', async (req,res)=>{ await db.read(); res.json(db.data.reservations); });
app.post('/api/reservations', async (req,res)=>{ const {name,people=1} = req.body; if(!name) return res.status(400).json({error:'name required'}); const r = { id: id(), name, people: Number(people)||1 }; db.data.reservations.unshift(r); await db.write(); res.status(201).json(r); });
app.delete('/api/reservations/:id', async (req,res)=>{ const {id} = req.params; await db.read(); db.data.reservations = db.data.reservations.filter(r=>r.id!==id); await db.write(); res.status(204).end(); });

// Debug endpoint: get full db
app.get('/api/db', async (req,res)=>{ await db.read(); res.json(db.data); });

const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=>console.log(`Server listening on http://localhost:${PORT}`));
