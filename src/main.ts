import { createApp } from 'vue'
import App from '@/App.vue'
//引入element-plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import zhCn from 'element-plus/es/locale/lang/zh-cn'
//暗黑模式样式
import 'element-plus/theme-chalk/dark/css-vars.css'
// Element Plus 之后加载产品样式，确保令牌映射生效
import '@/style/index.scss'
//svg配置
import 'virtual:svg-icons-register'
//引入自定义插件对象：注册全局组件
import globalComponents from '@/components/index'
import router from '@/router'
//引入仓库
import pinia from './store'
//引入路由鉴权
import './permission'
//引入自定义指令
import { isHasButton } from './directive/has'
import { initializeTheme } from '@/utils/theme'

initializeTheme()
const app = createApp(App)
//加载以及设置中文
app.use(ElementPlus, {
  locale: zhCn,
})

app.use(globalComponents)
//注册路由
app.use(router)
//使用仓库
app.use(pinia)
isHasButton(app)
app.mount('#app')
// console.log(import.meta.env);
