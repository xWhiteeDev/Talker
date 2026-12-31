import {useState} from "react";
import type {CalendarInfo} from "./types.ts";
import {getDays} from "../../../Helpers/helper.ts";
import Window from "../../Window/Window.tsx";
import Button from "../../Button/Button.tsx";
import {CalendarBlock} from "./components/CalendarBlock/CalendarBlock.tsx";
import {CalendarManagerWindow} from "./components/CalendarManagerWindow/CalendarManagerWindow.tsx";
import {getEventsByDay} from "./calendarService.ts";
export default function Calendar(props: CalendarInfo) {
    const [isEventManagerActive, setEventManagerActive] = useState<boolean>(false);
    const currentDate = new Date().getDate()
    const days = getDays(new Date().getFullYear(), new Date().getMonth())

    return <Window withShadow={true} barColor={'rgb(229 50 50 / 0.76)'} onClick={props.onFocus} cursor={"pointer"} icon="events" flexDirection="column" display="flex" description="Calendar" width={"90%"} backgroundColor="white" minHeight={"26vh"} height={'26vh'} maxHeight={"26vh"}>
        <div style={{
            display: 'grid',
            gap: '2px',
            width: '100%',
            height: '100%',
            gridTemplateRows: 'repeat(6,1fr)',
            gridTemplateColumns: 'repeat(7,1fr)'
        }}>
            {
                days.map((e) =>
                    <CalendarBlock isToday={currentDate === e.num} isPast={e.num < currentDate} events={getEventsByDay(e.num, props.events)} key={e.num} num={e.num} name={e.name}/>
                )
            }
        </div>
        <Button backgroundColor={'rgb(229 50 50 / 0.56)'} onClick={() => setEventManagerActive((p => !p))}
                icon={'events'} text={'Add Event'} itemsAlignPosition={'center'} width={'fit-content'}
                withoutShadow={true} color={'#1F1F1F'} fontWeight={'600'} fontSize={'0.65rem'}/>
        {
            isEventManagerActive &&
            <CalendarManagerWindow showWindow={setEventManagerActive} handleAddEvent={props.handleAddEvent}/>
        }
    </Window>
}