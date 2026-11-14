import emitServer from "../../Lib/API/emitServer";
import type {PostData} from "../../Types/components/PostData";

export async function loadPosts() {
    try {
        const res = await emitServer('/api/posts/', 'GET');
        return res.data;
    } catch (error) {
        console.error(error);
    }
}
export async function loadPost(id: number): Promise<PostData | undefined> {
    const res = await emitServer<PostData>(`/api/posts/${id}`, 'GET');
    return res.data;
}