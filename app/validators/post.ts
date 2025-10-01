import vine from '@vinejs/vine'


export const validateMail = vine.compile(
    vine.object({
        email:vine.string().trim().email()
    })
)