import emitServer from "../../lib/API/emitServer";

export async function loadPosts() {
    try {
        const res = await emitServer('/api/posts/', 'GET');
        return res.data;
    } catch (error) {
        console.error(error);
    }
}
