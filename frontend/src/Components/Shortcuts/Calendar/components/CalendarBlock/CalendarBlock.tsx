import {useState} from "react";
import type {CalendarBlockProps} from "./types.ts";
import {CalendarLabel} from "../CalendarLabel/CalendarLabel.tsx";

export function CalendarBlock(props: CalendarBlockProps) {
    const [isHover,setIsHover] = useState<boolean>(false);
    return (
        <div key={props.num}  onMouseEnter={()=> {
            setIsHover(true)
        }} onMouseLeave={() => setIsHover(false)} style={{
            display: 'flex',
            alignItems: 'center',
            flexDirection: 'column',
            borderRadius: '5px',
            textAlign: 'center',
            margin: '1px',
            backgroundColor: '#0002',
            position:'relative',
            border: props.isToday ? '2px solid rgba(228, 88, 88, 0.84)' : 'none'
        }}>
            <span style={{fontWeight: '600'}}>{props.num}</span>
            <span style={{fontSize: '0.55rem', fontWeight: '600'}}>{props.name}</span>
            {
                isHover &&
                <div style={{position: 'absolute',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '4px',
                    }} >
                    {props.events && props.events.map((ev,i) => {
                        return <CalendarLabel key={i} isPast={props.isPast} day={ev.day_of_month} id={ev.event_id} avatar={ev.creator_avatar} name={`${ev.event_name}`}  created_by_name={ev.creator_name}/>
                    })}
                </div>
            }
            {
                props.events && <div  style={{backgroundColor:props.isPast ? 'black' : 'red',borderRadius:'50px', width:'5px', height:'5px'}}>

                </div>
            }

        </div>)
}
