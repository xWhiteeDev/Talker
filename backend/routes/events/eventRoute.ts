import express from "express";
import {calendarEventsController} from "../../loader/dependencyLoader.js";
import {isAccessTokenActive, isDataValid} from "../../middleware/middleware.js";
import {calendarEventConfig} from "../../middleware/middlewareConfigs/calendarEvent.config.js";

export const eventRoute = express.Router();

eventRoute.get('/', isAccessTokenActive(), async(req,res,next)=>{
    await calendarEventsController.findFriendEvents(req,res,next)
})

eventRoute.post('/', isDataValid(calendarEventConfig) ,isAccessTokenActive() ,async (req,res,next) => {
    await calendarEventsController.addEvent(req,res,next)
})

eventRoute.delete('/:id', async (req,res,next)=> {
    await calendarEventsController.deleteEvent(req,res,next)
})