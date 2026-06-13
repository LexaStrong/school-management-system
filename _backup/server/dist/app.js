"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const dotenv_1 = __importDefault(require("dotenv"));
const auth_1 = require("./routes/auth");
const students_1 = require("./routes/students");
const academics_1 = require("./routes/academics");
const finance_1 = require("./routes/finance");
const teachers_1 = require("./routes/teachers");
const timetable_1 = require("./routes/timetable");
const reports_1 = require("./routes/reports");
const errorHandler_1 = require("./middleware/errorHandler");
dotenv_1.default.config();
const app = (0, express_1.default)();
const PORT = process.env.PORT || 3001;
// Middleware
app.use((0, helmet_1.default)());
app.use((0, cors_1.default)({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use((0, morgan_1.default)('dev'));
app.use(express_1.default.json({ limit: '10mb' }));
app.use(express_1.default.urlencoded({ extended: true }));
app.use((0, cookie_parser_1.default)());
// Health check
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString(), version: '1.0.0' });
});
// Routes
app.use('/api/auth', auth_1.authRouter);
app.use('/api/students', students_1.studentRouter);
app.use('/api/academics', academics_1.academicsRouter);
app.use('/api/finance', finance_1.financeRouter);
app.use('/api/teachers', teachers_1.teacherRouter);
app.use('/api/timetable', timetable_1.timetableRouter);
app.use('/api/reports', reports_1.reportRouter);
// Error handler
app.use(errorHandler_1.errorHandler);
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
exports.default = app;
//# sourceMappingURL=app.js.map