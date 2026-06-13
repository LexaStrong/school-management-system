"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRouter = void 0;
const express_1 = require("express");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const auth_1 = require("../middleware/auth");
const prisma_1 = require("../lib/prisma");
const router = (0, express_1.Router)();
exports.authRouter = router;
const JWT_SECRET = process.env.JWT_SECRET || 'edumanager-secret-key-change-in-production';
const JWT_EXPIRES_IN = '24h';
const sanitizeUser = (user) => {
    const { passwordHash, twoFaSecret, ...rest } = user;
    return rest;
};
// POST /api/auth/register
router.post('/register', async (req, res, next) => {
    try {
        const { email, password, firstName, lastName, phone, role } = req.body;
        if (!email || !password || !firstName || !lastName) {
            return res.status(400).json({ success: false, message: 'Missing required fields' });
        }
        const existing = await prisma_1.prisma.user.findUnique({ where: { email } });
        if (existing) {
            return res.status(409).json({ success: false, message: 'Email already exists' });
        }
        const hashedPassword = await bcryptjs_1.default.hash(password, 12);
        const newUser = await prisma_1.prisma.user.create({
            data: {
                email,
                passwordHash: hashedPassword,
                role: role || 'student',
                firstName,
                lastName,
                phone,
            }
        });
        const token = jsonwebtoken_1.default.sign({ id: newUser.id, email: newUser.email, role: newUser.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
        res.status(201).json({ success: true, data: { user: sanitizeUser(newUser), token } });
    }
    catch (err) {
        next(err);
    }
});
// POST /api/auth/login
router.post('/login', async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await prisma_1.prisma.user.findUnique({ where: { email } });
        if (!user || !(await bcryptjs_1.default.compare(password, user.passwordHash))) {
            return res.status(401).json({ success: false, message: 'Invalid credentials' });
        }
        if (!user.isActive) {
            return res.status(403).json({ success: false, message: 'Account is deactivated' });
        }
        const token = jsonwebtoken_1.default.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
        res.json({ success: true, data: { user: sanitizeUser(user), token } });
    }
    catch (err) {
        next(err);
    }
});
// GET /api/auth/me
router.get('/me', auth_1.authenticate, async (req, res) => {
    try {
        const user = await prisma_1.prisma.user.findUnique({ where: { id: req.user?.id } });
        if (!user)
            return res.status(404).json({ success: false, message: 'User not found' });
        res.json({ success: true, data: sanitizeUser(user) });
    }
    catch (err) {
        res.status(500).json({ success: false, message: 'Server Error' });
    }
});
// POST /api/auth/logout
router.post('/logout', (_req, res) => {
    res.json({ success: true, message: 'Logged out' });
});
//# sourceMappingURL=auth.js.map