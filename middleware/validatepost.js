export function validatePost(req, res, next) {
    const { title, content, author } = req.body

    if (
        typeof title !== 'string' || title.trim() === '' ||
        typeof content !== 'string' || content.trim() === '' ||
        typeof author !== 'string' || author.trim() === ''
    ) {
        return res.status(400).json({
            error: 'Title, content and author are required'
        })
    }

    next()
}


export function validateUpdate(req, res, next) {
    const { title, content, author } = req.body

    if (
        (title !== undefined && (typeof title !== 'string' || title.trim() === '')) ||
        (content !== undefined && (typeof content !== 'string' || content.trim() === '')) ||
        (author !== undefined && (typeof author !== 'string' || author.trim() === ''))
    ) {
        return res.status(400).json({
            error: 'Provided fields must not be empty'
        })
    }

    if (
        title === undefined &&
        content === undefined &&
        author === undefined
    ) {
        return res.status(400).json({
            message: 'Provide at least one field to update'
        })
    }

    next()
}




