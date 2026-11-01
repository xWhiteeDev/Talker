import type {IObjectRequirements} from "../../../../../../../../services/types";
import type {ICreatorContentIconData} from "../../../../../../../Components/Creator/types";

export const postValidateConfiguration: IObjectRequirements = {
    text: {
        type: 'string',
        requirements: {
            minLength: Number(import.meta.env['POST_TEXT_MIN_LENGTH'] ?? 1),
            maxLength: Number(import.meta.env['POST_TEXT_MAX_LENGTH'] ?? 300),
            canBeNull: false,
            trimmed: true
        }
    },
    topic: {
        type: 'string',
        requirements: {
            minLength: Number(import.meta.env['POST_TOPIC_MIN_LENGTH'] ?? 1),
            maxLength: Number(import.meta.env['POST_TOPIC_MAX_LENGTH'] ?? 30),
            canBeNull: false,
            trimmed: true
        }
    },
    visibleFor: {
        type: 'string',
        requirements: {
            expectedValues: ['public', 'friends', 'private'],
            canBeNull: false
        }
    }

} as const;


export const dataIcons: ICreatorContentIconData[] = [{iconName: 'global', data: 'public'}, {iconName: 'group', data: 'friends'}, {iconName: 'locked', data: 'private'}] as const;
