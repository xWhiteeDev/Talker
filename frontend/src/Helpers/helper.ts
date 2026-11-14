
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