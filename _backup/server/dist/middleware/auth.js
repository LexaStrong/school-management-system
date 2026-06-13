"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = exports.authenticate = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const errorHandler_1 = require("./errorHandler");
const JWT_SECRET = process.env.JWT_SECRET || 'edumanager-secret-key-change-in-production';
const authenticate = (req, _res, next) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return next(new errorHandler_1.ApiError(401, 'Authentication required'));
    }
    try {
        const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        req.user = decoded;
        next();
    }
    catch {
        return next(new errorHandler_1.ApiError(401, 'Invalid or expired token'));
    }
};
exports.authenticate = authenticate;
const authorize = (...roles) => {
    return (req, _res, next) => {
        if (!req.user || !roles.includes(req.user.role)) {
            return next(new errorHandler_1.ApiError(403, 'Access denied'));
        }
        next();
    };
};
exports.authorize = authorize;
//# sourceMappingURL=auth.js.map