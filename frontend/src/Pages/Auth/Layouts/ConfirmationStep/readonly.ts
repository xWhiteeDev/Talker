

export const CONFIRMATION_BUTTONS = [
    {
        special_id: 0,
        special_type: 'resend',
        text: 'Resend code',
        backgroundColor: '#c6c6ca38',
        icon: 'arrow_flip',
    },
    {
        special_id: 1,
        special_type: 'confirmation',
        text: 'Confirm account',
        backgroundColor: '#43d14350',
        icon: 'accept',
    }
] as const;