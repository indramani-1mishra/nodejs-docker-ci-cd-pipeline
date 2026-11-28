import express from "express";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Node.js TypeScript CI/CD application is running",
    });
});
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        status: "healthy",
        timestamp: new Date(),
    });
});
export default app;
//# sourceMappingURL=app.js.map