import express from "express";
import workoutRoutes from "./routes/workoutRoutes.js";
import exerciseRoutes from "./routes/exerciseRoutes.js";
import wgerRoutes from "./routes/wgerRoutes.js";        //wger import
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import { connectDb } from "./db.js";
import session from "express-session";
import MongoStore from "connect-mongo";
import mongoose from "mongoose";
import { authRouter } from "./routes/authRoutes.js";
import helmet from "helmet";
import communityRoutes from "./routes/communityRoutes.js";

const app = express();
app.use(helmet());
app.set('trust proxy', 1);
const PORT = process.env.PORT || 4000;

if (!process.env.SESSION_SECRET) {
    console.error("SESSION_SECRET is not defined in the environment variables.");
    process.exit(1);
}

await connectDb();

app.use(express.json());
app.use(
        session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({
            client: mongoose.connection.getClient(),
            collectionName: "sessions",
        }),
        cookie: {
            httpOnly: true,
            sameSite: "lax",
            secure: process.env.NODE_ENV === "production",
        },
    })
);

app.get("/api/health", (req, res) => {
    const database = mongoose.STATES[mongoose.connection.readyState]
    const healthy = (database === 'connected');
    res.status(healthy ? 200 : 503).json({
        status: healthy ? 'ok' : 'unavailable',
        database
    });
});
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcome to the Workout API", 
    });
});

app.use("/api/workouts", workoutRoutes);
app.use("/api/exercises", exerciseRoutes);
app.use("/api/wger", wgerRoutes)    //external API route
app.use("/api/auth", authRouter)
app.use("/api/community", communityRoutes)
app.use(notFoundHandler);
app.use(errorHandler);

const server = app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
function shutDown(){
    console.log('Shutting down...')
    server.close(async () => {
        await mongoose.connection.close()
        process.exit(0)
    })
}
process.on('SIGTERM', shutDown)
process.on('SIGINT', shutDown)