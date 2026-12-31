import {Router} from "express";
import {eventParticipantsController} from "../../loader/dependencyLoader.js";
import {isAccessTokenActive, isDataValid} from "../../middleware/middleware.js";
import {eventParticipantsConfig} from "../../middleware/middlewareConfigs/eventParticipants.config.js";


export const eventParticipantsRouter = Router()


eventParticipantsRouter.get('/', isAccessTokenActive(),async (req,res,next)=> {
    await eventParticipantsController.getEventsInvites(req,res,next)
})
eventParticipantsRouter.patch('/accept',isDataValid(eventParticipantsConfig),isAccessTokenActive(), async (req,res,next)=> {
    await eventParticipantsController.acceptJoinRequest(req,res,next)
})
eventParticipantsRouter.delete('/reject', isDataValid(eventParticipantsConfig),isAccessTokenActive(),async (req,res,next)=> {
    await eventParticipantsController.rejectJoinRequest(req,res,next)
})
