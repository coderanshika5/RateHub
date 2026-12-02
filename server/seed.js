import {db} from './db.js';
import {readFile} from 'node:fs/promises';
import bcrypt from 'bcryptjs';
try {await db.query(await readFile(new URL('./schema.sql',import.meta.url),'utf8')); if(!process.env.ADMIN_EMAIL||!process.env.ADMIN_PASSWORD) throw Error('Set admin credentials'); await db.query('INSERT INTO users(name,email,password_hash,address,role) VALUES($1,$2,$3,$4,$5) ON CONFLICT(email) DO NOTHING',['RateHub System Administrator',process.env.ADMIN_EMAIL.toLowerCase(),await bcrypt.hash(process.env.ADMIN_PASSWORD,12),'System administration','ADMIN']); console.log('Database initialized');} finally {await db.end();}
