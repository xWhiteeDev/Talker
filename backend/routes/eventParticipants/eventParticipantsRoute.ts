import {Router} from "express";
import {eventParticipantsController} from "../../loader/dependencyLoader.js";
import {isAccessTokenActive} from "../../middleware/middleware.js";


export const eventParticipantsRouter = Router()


eventParticipantsRouter.get('/', isAccessTokenActive(),async (req,res,next)=> {
    await eventParticipantsController.getEventsInvites(req,res,next)
})
eventParticipantsRouter.patch('/accept',isAccessTokenActive(), async (req,res,next)=> {
    await eventParticipantsController.acceptJoinRequest(req,res,next)
})
eventParticipantsRouter.delete('/reject', isAccessTokenActive(),async (req,res,next)=> {
    await eventParticipantsController.rejectJoinRequest(req,res,next)
})
