import {useState} from "react";
import FlexContainer from "../../../../FlexContainer/FlexContainer.tsx";
import Input from "../../../../Input/Input.tsx";
import Button from "../../../../Button/Button.tsx";
import type {CalendarInputs, CalendarManagerWindowProps} from "./types.ts";
import Window from "../../../../Window/Window.tsx";

export function CalendarManagerWindow(props: CalendarManagerWindowProps) {
    const [calendarInput, setCalendarInput] = useState<CalendarInputs>({name: undefined, date: undefined})
    return <Window position={'absolute'} withShadow={true} left={'25%'} transform={'translateX(-25%)'}
                   backgroundColor={'rgb(245 245 245 / 0.95)'} icon={'settings'} description={'Event Manager'}
                   barColor={'rgb(229 50 50 / 0.56)'} width={"20vw"} height={"18%"}>
        <FlexContainer width={'100%'} direction={'column'} height={'90%'} gap={'0.5rem'} justifyContent={'center'}
                       alignItems={'center'}>
            <Input placeholder={'Name'} value={calendarInput.name} onInput={(v) => setCalendarInput((p => ({...p, name: v})))}
                   type={'text'} backgroundColor={'rgba(253, 253, 253, 0.9)'} height={'25%'} width={'75%'}/>
            <Input backgroundColor={'rgba(253, 253, 253, 0.9)'} fontWeight={'600'} value={calendarInput.date}
                   onInput={(v) => setCalendarInput((p => ({...p, date: v})))} type={'date'} height={'15%'} width={'75%'}/>
            <Button onClick={async() => {
                if (!calendarInput.name || !calendarInput.date) return
                const result = await props.handleAddEvent({name: calendarInput.name, date: calendarInput.date})
                if (result) {
                    props.showWindow(false)
                }
            }} backgroundColor={'rgb(229 50 50 / 0.76)'} text={'Add event'} icon={'normal_plus'} padding={'0.6rem'}
                    fontWeight={'600'} itemsAlignPosition={'center'}/>
        </FlexContainer>
    </Window>
}