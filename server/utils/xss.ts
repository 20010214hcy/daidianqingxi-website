import xss from 'xss'

/**
 * XSS 安全过滤工具
 * 用于过滤富文本内容中的恶意脚本
 */

// 自定义白名单配置（允许常用的富文本标签）
const customXssOptions = {
  whiteList: {
    h1: [],
    h2: [],
    h3: [],
    h4: [],
    h5: [],
    h6: [],
    p: ['style', 'class'],
    span: ['style', 'class'],
    br: [],
    hr: [],
    a: ['href', 'title', 'target', 'rel'],
    img: ['src', 'alt', 'title', 'width', 'height', 'style', 'class'],
    ul: ['style', 'class'],
    ol: ['style', 'class'],
    li: ['style', 'class'],
    div: ['style', 'class'],
    table: ['style', 'class', 'border', 'cellpadding', 'cellspacing'],
    thead: [],
    tbody: [],
    tr: ['style', 'class'],
    th: ['style', 'class', 'colspan', 'rowspan'],
    td: ['style', 'class', 'colspan', 'rowspan'],
    strong: [],
    b: [],
    em: [],
    i: [],
    u: [],
    s: [],
    blockquote: [],
    code: [],
    pre: [],
  },
  css: {
    whiteList: {
      color: true,
      'background-color': true,
      'font-size': true,
      'font-weight': true,
      'text-align': true,
      'padding': true,
      'margin': true,
      'width': true,
      'height': true,
    },
  },
}

/**
 * 过滤富文本内容，防止 XSS 攻击
 * @param html 原始 HTML 内容
 * @returns 安全过滤后的 HTML 内容
 */
export function filterXss(html: string): string {
  if (!html || typeof html !== 'string') {
    return ''
  }
  return xss(html, customXssOptions)
}

/**
 * 安全过滤对象中的富文本字段
 * @param obj 数据对象
 * @param fields 需要过滤的字段数组
 * @returns 过滤后的对象
 */
export function filterObjectXss<T extends Record<string, any>>(obj: T, fields: string[]): T {
  const result = { ...obj }
  fields.forEach(field => {
    if (result[field] && typeof result[field] === 'string') {
      result[field] = filterXss(result[field])
    }
  })
  return result
}
