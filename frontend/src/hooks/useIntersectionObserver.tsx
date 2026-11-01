import {useEffect, useRef, useState} from "react";

export default function useIntersectionObserver(cb: IntersectionObserverCallback, options: IntersectionObserverInit) {
    const observerReference = useRef<HTMLDivElement | null>(null);
    const scrollReference = useRef(null);
    const [isNextListEmpty, setIsListEmpty] = useState<boolean>(false);
    useEffect(() => {

        const observer = new IntersectionObserver(cb, {...options, root: scrollReference.current});
        if (isNextListEmpty && observerReference.current) {
            observer.unobserve(observerReference.current);
            return;
        }
        if (!observerReference.current) {
            console.error('Couldnt find an observer element');
            return;
        }

        observer.observe(observerReference.current);
        return () => {
            if (observerReference.current) {
                observer.unobserve(observerReference.current);
            }
            observer.disconnect();
        };
    }, [cb]);
    
    return {observerReference, scrollReference, setIsListEmpty,isNextListEmpty};
}