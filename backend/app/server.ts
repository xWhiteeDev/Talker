import express from 'express';
import type {NextFunction, Request, Response} from 'express';
import dotEnv from 'dotenv';
import cors from 'cors';
import cookieparser from 'cookie-parser';
import {ErrorHandler} from '../handlers/errorHandler.js';
import {authRouter} from '../routes/auth/authRoute.js';
import {postRouter} from '../routes/post/postRoute.js';
import {commentReactionRouter, postReactionRouter} from '../routes/reaction/reactionRoute.js';
import {commentRouter} from '../routes/comment/commentRoute.js';
import {searchRouter} from '../routes/search/searchRoute.js';
import {friendsRouter} from '../routes/friends/friendsRoute.js';
import jwt from 'jsonwebtoken';
import {codeRouter} from '../routes/code/codeRoute.js';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import {profileRouter} from '../routes/profile/profileRoute.js';
import {shortcutsRouter} from "../routes/shortcuts/shortcutsRoute.js";
import {eventRoute} from "../routes/events/eventRoute.js";
import {eventParticipantsRouter} from "../routes/eventParticipants/eventParticipantsRoute.js";
import {suggestedUsersRouter} from "../routes/suggestedUsers/suggestedUsersRoute.js";
import {activeFriendsRouter} from "../routes/activeFriends/activeFriendsRoute.js";
dotEnv.config();


const cfg = {
  serverPort: process.env['TALKER_SERVER_PORT'] ?? 3000,
  connectionMessage: process.env['TALKER_SERVER_CONNECTION_SUCCEED'] ?? '✨ Connection established✨',
  connectionFaultMessage: process.env['TALKER_SERVER_CONNECTION_FAULT'] ?? '❌ Something went wrong with server connection ❌',
};

function globalMiddleware(err: Error, _req: Request, res: Response, _next: NextFunction) {
  if (err instanceof ErrorHandler) {
    if (!err.isOperational) {
      res.status(500).json({success: false, message: 'Internal server error'});
    } else {
      res.status(err.code).json({success: false, message: err.message});
    }
    return;
  }
  if (err instanceof jwt.TokenExpiredError || err instanceof jwt.JsonWebTokenError) {
    res.status(401).json({success: false, message: 'Invalid or expired token'});
    return;
  }
  res.status(500).json({success: false, message: 'Internal server error'});
}

const app = express();

const corsOptions = {
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true,
  methods: ['POST', 'GET', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Access-Control-Allow-Methods'],
  optionsSuccessStatus: 204,
};

const rateLimiter = rateLimit({
  windowMs: Number(process.env['TALKER_SERVER_RATE_LIMITER_WINDOW_MS'] ?? 900000),
  limit: Number(process.env['TALKER_SERVER_RATE_LIMITER_LIMIT'] ?? 2**53),
  standardHeaders: true,
  legacyHeaders: false,
  ipv6Subnet: 56,
});


app.use(rateLimiter);
app.use(cors(corsOptions));
app.use(helmet());
app.use(express.json());
app.use(cookieparser());
app.use('/api/auth', authRouter);
app.use('/api/posts', postRouter);
app.use('/api/postReactions', postReactionRouter);
app.use('/api/comments', commentRouter);
app.use('/api/commentReactions', commentReactionRouter);
app.use('/api/search', searchRouter);
app.use('/api/friends', friendsRouter);
app.use('/api/code', codeRouter);
app.use('/api/profile', profileRouter);
app.use('/api/shortcuts', shortcutsRouter);
app.use('/api/calendarEvents', eventRoute);
app.use('/api/eventParticipants', eventParticipantsRouter);
app.use('/api/suggestedUsers', suggestedUsersRouter)
app.use('/api/activeFriends', activeFriendsRouter)
app.use(globalMiddleware);


app.listen(cfg.serverPort, (err) => {
  if (err) {
    console.error(err);
    return;
  }
});
