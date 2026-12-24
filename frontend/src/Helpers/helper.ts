import type {DateDays} from "../Types/helpers/helpers.ts";

export function getBorderColor(value: number, min: number) {
    return value < min && value === 0 ? '#ff000069' : '#65d18e';
}
export function isGreaterThan(current: number, than: number) {
    return current > than;
};

export function updateObject<T>(Object: T, payload: Partial<T>) {
    const modifiedPayload: T = {
        ...Object,
        ...payload
    };
    return modifiedPayload;

}
export const debounce = async (ms: number) => {
    return new Promise((res) => setTimeout(res, ms));
};

export function reverseObject<T extends object>(obj: T): T {
  const result = {} as T;
  for (const key of (Object.keys(obj) as Array<keyof T>).toReversed()) {
    result[key] = obj[key];
  }
  return result;
}

export function getDaysInCurrentDate(year:number,month:number) {
    return new Date(year,month,0).getDate();
}

export function getDayName(year:number,month:number,day:number,locale = 'en-US') {
    return new Date(year,month+1,day+1).toLocaleDateString(locale,{weekday:'long'});
}

export function getDays(year:number,month:number):DateDays[] {
    const daysInCurrentMonth = getDaysInCurrentDate(year, month+1)
    const days:DateDays[] = []

    for (let i=1;i<=daysInCurrentMonth;i++) {
        days.push({
            num:i,
            name:getDayName(year,month+1,i).slice(0,3).toUpperCase()
        })
    }
    return days
}
