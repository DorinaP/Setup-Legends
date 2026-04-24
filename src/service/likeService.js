import { api } from '../utility/requester.js';
import { userUtil } from '../utility/userUtil.js';

const endPoints = {
    addLike: '/data/likes',
    likesById: (setupId) => `/data/likes?where=setupId%3D%22${setupId}%22&distinct=_ownerId&count`,
    likesByUser: (setupId, userId) => `/data/likes?where=setupId%3D%22${setupId}%22%20and%20_ownerId%3D%22${userId}%22&count`
}

async function postLike(data) {
    return await api.post(endPoints.addLike, data);
}

async function getLikesById(setupId) {
    const userData = userUtil.getUserData();

    const requests = [
        api.get(endPoints.likesById(setupId)) 
    ];

    if (userData) {
        requests.push(api.get(endPoints.likesByUser(setupId, userData._id)));
    }

    const [likes, hasLiked] = await Promise.all(requests);

    return { likes, hasLiked: hasLiked > 0 }; 
}


export const likesService = {
    postLike,
    getLikesById
}