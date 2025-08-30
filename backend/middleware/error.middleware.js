export const errorHandler = (err, req, res, next) => {
    console.error("❌ Error:", err);

    res.status(err.status || 500).json({
        error: true,
        message: err.message || "Internal server error",
        stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
    });
};