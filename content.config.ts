import { defineCollection, defineContentConfig } from '@nuxt/content'
//@ts-ignore
import { z } from 'zod'

export default defineContentConfig({
    collections: {
        blogs: defineCollection({
            type: 'page',
            source: 'blog/*.md',
            schema: z.object({
                date: z.string()
            })
        })
    }
})