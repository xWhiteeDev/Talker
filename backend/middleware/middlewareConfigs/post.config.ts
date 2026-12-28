import type {ObjectRequirements} from "../../services/types.js";

export const postConfig: ObjectRequirements = {
    text: {
        type: 'string',
        requirements: {
            trimmed: true,
            minLength: Number(process.env['POSTS_CONTENT_MIN_LENGTH'] ?? 1),
            maxLength: Number(process.env['POSTS_CONTENT_MAX_LENGTH'] ?? 130),
        },
    },
    topic: {
        type: 'string',
        requirements: {
            trimmed: true,
            canBeNull:true,
            minLength: Number(process.env['POSTS_TOPIC_MIN_LENGTH'] ?? 1),
            maxLength: Number(process.env['POSTS_TOPIC_MAX_LENGTH'] ?? 40),
        }
    },
    visible_for: {
        type: 'string',
        requirements: {
            minLength: 5,
            maxLength: 8,
            expectedValues: ['public', 'private', 'friends']
        },
    },
};

export const specifiedPostRequestConfig:ObjectRequirements = {
    'id': {
        type:'number',
        requirements:{
            canBeNull:false
        }
    }
}
export const pinPostConfig:ObjectRequirements = {
    'post_id': {
        type:'number',
        requirements:{
            canBeNull:false
        }
    }
}
export const unpinPostConfig:ObjectRequirements = {
    'pinId': {
        type:'number',
        requirements:{
            canBeNull:false
        }
    }
}