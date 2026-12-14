import { pipeline, env } from '@huggingface/transformers'

env.allowLocalModels = false
env.allowRemoteModels = true
env.useBrowserCache = typeof caches !== 'undefined'

env.backends.onnx.wasm.numThreads = 1

let model = null

export const loadModel = async (onProgress) => {

    if (!model) {

        model = pipeline(
            'text-generation',
            'onnx-community/Qwen2.5-0.5B-Instruct',
            {
                device: 'wasm',
                dtype: 'q4',

                progress_callback: progress => {

                    console.log(progress)

                    if (onProgress)
                        onProgress(progress)
                }
            }
        ).then(ai => {

            console.log('Model fully loaded')

            env.allowRemoteModels = false

            return ai

        }).catch(error => {

            model = null

            env.allowRemoteModels = true

            throw error
        })
    }

    return model
}

export const generateReply = async conversation => {

    console.log('Online status:', navigator.onLine)

    const ai = await loadModel()

    console.log('Model ready for inference')

    const messages = conversation.map(message => ({
        role: message.role,
        content: message.content
            .filter(item =>
                item.type === 'text' ||
                item.type === 'markdown'
            )
            .map(item => item.data)
            .join('\n')
    }))

    console.log('Generating reply...')

    const response = await ai(messages, {
        max_new_tokens: 128,
        do_sample: false,
        return_full_text: false
    })

    console.log('Reply generated successfully')

    const generatedText = response[0]?.generated_text

    if (typeof generatedText === 'string')
        return generatedText.trim()

    if (Array.isArray(generatedText))
        return generatedText
            .filter(item => item.role === 'assistant')
            .at(-1)?.content || ''

    throw new Error('Invalid AI response format')
}
