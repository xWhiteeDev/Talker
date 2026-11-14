import {useState} from "react";
import Searchbar from "../../../../Components/Searchbar/Searchbar";

interface SearchProps {
    nav(to: string): void;
}

export default function Search(props: SearchProps) {
    const [text, setText] = useState<string | undefined>(undefined);

    const handleConfirmSearch = (value: string) => {
        const phrase = value.trim();
        if (phrase.length === 0) return;
        props.nav(`/search/${encodeURIComponent(phrase)}`);
    };

    return <div style={{position: 'relative'}}>
        <div style={{display: 'flex', position: 'relative', flexDirection: 'column', alignItems: 'flex-start', justifyContent: 'center', width: '18vw', height: 'auto', maxHeight: '35vh', minHeight: '7vh'}}>
            <Searchbar width="100%" icon="magnifier" height="5vh" placeholder="Search..." value={text} onInput={(v) => setText(v)} onConfirm={handleConfirmSearch} />
        </div>
    </div>;
}
