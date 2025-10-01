import vine from '@vinejs/vine'


export const createPostValidator = vine.compile(
  vine.object({
    name:vine.string().trim().minLength(3),
    email:vine.string().trim().email(),
    mobile:vine.string().fixedLength(10),
    dob:vine.string().fixedLength(10),
    address:vine.string().trim()
  })
)

export const updatePostValidator = vine.compile(
  vine.object({
    name:vine.string().trim().minLength(3).optional(),
    email:vine.string().trim().email().optional(),
    mobile:vine.string().fixedLength(10).optional(),
    dob:vine.string().fixedLength(10).optional(),
    address:vine.string().trim().optional()
  })
)