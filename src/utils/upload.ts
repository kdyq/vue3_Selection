import { ElMessage } from 'element-plus'
import type { UploadRawFile } from 'element-plus'
import { uploadPolicy } from '@/config/business'

const allowedImageTypes = new Set<string>(uploadPolicy.imageTypes)

export function validateImageUpload(rawFile: UploadRawFile): boolean {
  if (!allowedImageTypes.has(rawFile.type)) {
    ElMessage.error('上传图片需为 JPEG、PNG、GIF 或 WebP')
    return false
  }

  if (rawFile.size > uploadPolicy.maxSizeBytes) {
    ElMessage.error('文件大小不能超过4M')
    return false
  }

  return true
}
