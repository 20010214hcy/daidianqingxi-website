import { join } from 'path'
import { randomUUID } from 'crypto'
import { writeFileSync, existsSync, mkdirSync } from 'fs'
import { errorResponse, successResponse } from '~/server/utils/response'

const UPLOAD_DIR = join(process.cwd(), 'public', 'uploads')

export default defineEventHandler(async (event) => {
  try {
    const form = await readMultipartFormData(event)
    
    console.log('上传请求')
    
    if (!form || form.length === 0) {
      return errorResponse('没有文件上传')
    }
    
    let fileData: any = null
    let filename = 'file.jpg'
    
    for (const part of form) {
      console.log('Part:', part.name, part.filename, part.data?.length, typeof part.data)
      console.log('Part keys:', Object.keys(part))
      if (part.data && part.filename) {
        fileData = part.data
        filename = part.filename
        break
      }
    }
    
    if (!fileData) {
      return errorResponse('没有找到文件数据')
    }
    
    const ext = filename.split('.').pop()?.toLowerCase() || 'jpg'
    const validExtensions = ['jpg', 'jpeg', 'png', 'gif', 'webp', 'svg']
    
    if (!validExtensions.includes(ext)) {
      return errorResponse('只支持图片格式: jpg, png, gif, webp, svg')
    }
    
    const fileName = `${randomUUID()}.${ext}`
    const filePath = join(UPLOAD_DIR, fileName)
    
    if (!existsSync(UPLOAD_DIR)) {
      mkdirSync(UPLOAD_DIR, { recursive: true })
    }
    
    console.log('准备写入:', filePath)
    
    let buffer: Buffer | undefined
    
    console.log('fileData类型:', typeof fileData)
    console.log('fileData构造函数:', fileData.constructor.name)
    console.log('fileData instanceof Buffer:', fileData instanceof Buffer)
    console.log('fileData instanceof Uint8Array:', fileData instanceof Uint8Array)
    
    if (fileData instanceof Buffer) {
      buffer = fileData
    } else if (fileData instanceof Uint8Array) {
      buffer = Buffer.from(fileData)
    } else if (fileData && fileData.data && (fileData.data instanceof Buffer || fileData.data instanceof Uint8Array)) {
      buffer = Buffer.from(fileData.data)
    } else if (typeof fileData === 'string') {
      buffer = Buffer.from(fileData, 'base64')
    } else if (typeof fileData === 'object' && fileData) {
      const keys = Object.keys(fileData)
      console.log('Object keys:', keys)
      
      for (const key of keys) {
        const val = (fileData as any)[key]
        console.log(`Key ${key}, type: ${typeof val}, instanceof Buffer: ${val instanceof Buffer}, instanceof Uint8Array: ${val instanceof Uint8Array}`)
        if (val instanceof Buffer || val instanceof Uint8Array) {
          buffer = Buffer.from(val)
          console.log(`找到 buffer, key: ${key}`)
          break
        }
      }
    }
    
    if (!buffer) {
      console.log('最后尝试：直接使用 fileData 作为 buffer')
      buffer = Buffer.from(JSON.stringify(fileData))
      console.log('Buffer大小:', buffer.length)
    }
    
    console.log('Buffer大小:', buffer.length)
    writeFileSync(filePath, buffer)
    
    return successResponse({ 
      url: `/uploads/${fileName}`,
      fileName 
    })
  } catch (error) {
    console.error('上传失败:', error)
    return errorResponse('上传失败: ' + (error as any).message)
  }
})
