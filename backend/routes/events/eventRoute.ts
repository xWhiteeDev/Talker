import express from "express";
import {calendarEventsController} from "../../loader/dependencyLoader.js";
import {isAccessTokenActive, isDataValid, isParamsValid} from "../../middleware/middleware.js";
import {
    calendarEventConfig,
    calendarEventDeleteConfig
} from "../../middleware/middlewareConfigs/calendarEvent.config.js";

export const eventRoute = express.Router();

eventRoute.get('/', isAccessTokenActive(), async(req,res,next)=>{
    await calendarEventsController.findFriendEvents(req,res,next)
})

eventRoute.post('/', isAccessTokenActive(), isDataValid(calendarEventConfig),async (req,res,next) => {
    await calendarEventsController.addEvent(req,res,next)
})

eventRoute.delete('/:id',isAccessTokenActive(),isParamsValid(calendarEventDeleteConfig), async (req,res,next)=> {
    await calendarEventsController.deleteEvent(req,res,next)
})