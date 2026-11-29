import type {ObjectRequirements} from "../Services/types";

export const POST_TEXT_MAX_LENGTH = Number(import.meta.env['POST_TEXT_MAX_LENGTH'] ?? 130);
export const POST_TOPIC_MAX_LENGTH = Number(import.meta.env['POST_TOPIC_MAX_LENGTH'] ?? 40);

export const POST_ACTIVITY_CREATION_CONFIG: ObjectRequirements = {
    text: {
        type: 'string',
        requirements: {
            minLength: Number(import.meta.env['POST_TEXT_MIN_LENGTH'] ?? 1),
            maxLength: POST_TEXT_MAX_LENGTH,
            canBeNull: false,
            trimmed: true
        }
    },
    topic: {
        type: 'string',
        requirements: {
            minLength: Number(import.meta.env['POST_TOPIC_MIN_LENGTH'] ?? 1),
            maxLength: POST_TOPIC_MAX_LENGTH,
            canBeNull: false,
            trimmed: true
        }
    },
    visible_for: {
        type: 'string',
        requirements: {
            expectedValues: ['public', 'friends', 'private'],
            canBeNull: false
        }
    }

} as const;

export const POST_ACTIVITY_COMMENT_CONFIG: ObjectRequirements = {
    text: {
        type: 'string',
        requirements: {
            minLength: Number(import.meta.env['POST_COMMENT_MIN_LENGTH'] ?? 1),
            maxLength: Number(import.meta.env['POST_COMMENT_MAX_LENGTH'] ?? 100),
            canBeNull: false,
            trimmed: true
        }
    }
} as const;

export const POST_ACTIVITY_SUB_COMMENT_CONFIG: ObjectRequirements = {
    text: {
        type: 'string',
        requirements: {
            minLength: Number(import.meta.env['POST_COMMENT_MIN_LENGTH'] ?? 1),
            maxLength: Number(import.meta.env['POST_COMMENT_MAX_LENGTH'] ?? 100),
            canBeNull: false,
            trimmed: true
        }
    },
    parent_id: {
        type: 'number',
        requirements: {
            canBeNull: false
        }
    },
    post_id: {
        type: 'number',
        requirements: {
            canBeNull: false
        }
    }
} as const;