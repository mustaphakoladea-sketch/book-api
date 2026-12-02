import express from 'express'
// import { getAllposts, writeposts } from '../db.js'
import { validatePost, validateUpdate } from '../middleware/validatepost.js'
import { readposts, writeposts } from '../db.js'
// import { validatePost, validateUpdate } from '../middleware/validatePost.js'

const router = express.Router()


router.get('/', async (req, res, next) => {
    try {
        const allposts = await readposts()

        const title = req.query.title

        if (title) {
            const filteredposts = allposts.filter((post) =>
                post.title.toLowerCase().includes(title.toLowerCase())
            )

            return res.status(200).json(filteredposts)
        }

        return res.status(200).json(allposts)

    } catch (error) {
        next(error)
    }
})


router.get('/:id', async (req, res, next) => {
    try {
        const postid = req.params.id

        const allposts = await readposts();

        const postFound = allposts.find((post) => post.id === postid)

        if (!postFound) {
            return res.status(404).json({
                message: 'Post not found',
                status: 'Failed'
            })
        }

        return res.status(200).json(postFound)

    } catch (error) {
        next(error)
    }
})


router.post('/', validatePost, async (req, res, next) => {
    try {
        const { title, content, author } = req.body

        const allposts = await readposts()

        const newposts = {
            id: Date.now().toString(),
            title,
            content,
            author
        }

        allposts.push(newposts)

        await writeposts(allposts)

        return res.status(201).json({
            message: 'Post added successfully',
            post: allposts
        })

    } catch (error) {
        next(error)
    }
})
3
router.put('/:id', validateUpdate, async (req, res, next) => {
    try {
        const { title, content, author } = req.body

        const allposts = await readposts()

        const individualposts = allposts.find(
            (post) => post.id === req.params.id
        )

        if (!individualposts) {
            return res.status(404).json({
                error: 'Post not found'
            })
        }

        if (title !== undefined) {
            individualposts.title = title
        }

        if (content !== undefined) {
            individualposts.content = content
        }

        if (author !== undefined) {
            individualposts.author = author
        }

        await writeposts(allposts)

        return res.status(200).json({
            message: 'Post updated successfully',
            post: allposts
        })

    } catch (error) {
        next(error)
    }
})


router.delete('/:id', async (req, res, next) => {
    try {
        const allposts = await readposts()

        const postIndex = allposts.findIndex(
            (post) => post.id === req.params.id
        )

        if (postIndex === -1) {
            return res.status(404).json({
                error: 'Post not found'
            })
        }

        allposts.splice(postIndex, 1)

        await writeposts(allposts)

        return res.status(200).json({
            message: 'Post deleted successfully'
        })

    } catch (error) {
        next(error)
    }
})


export default router


