import {Router} from "express";
import {eventParticipantsController} from "../../loader/dependencyLoader.js";
import {isAccessTokenActive, isDataValid} from "../../middleware/middleware.js";
import {eventParticipantsConfig} from "../../middleware/middlewareConfigs/eventParticipants.config.js";


export const eventParticipantsRouter = Router()

eventParticipantsRouter.post('/',isDataValid(eventParticipantsConfig),isAccessTokenActive(), async (req,res,next)=> {
    await eventParticipantsController.addParticipant(req,res,next)
})
eventParticipantsRouter.get('/', isAccessTokenActive(),async (req,res,next)=> {
    await eventParticipantsController.getEventsInvites(req,res,next)
})
eventParticipantsRouter.patch('/accept',isAccessTokenActive(), async (req,res,next)=> {
    await eventParticipantsController.acceptJoinRequest(req,res,next)
})
eventParticipantsRouter.delete('/reject', isAccessTokenActive(),async (req,res,next)=> {

    await eventParticipantsController.rejectJoinRequest(req,res,next)
})
