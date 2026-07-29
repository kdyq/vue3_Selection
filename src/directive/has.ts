import pinia from '@/store'
import { useUserStore } from '@/store/modules/user'
import type { App, DirectiveBinding } from 'vue'
import { canAccessButton, type PermissionCode } from '@/domains/acl/permissions'

//自定义指令
export const isHasButton = (app: App) => {
  //实现按钮权限
  app.directive('has', {
    //使用这个全局自定义指令的DOM或组件挂在完毕会自动执行一次
    mounted(el: HTMLElement, options: DirectiveBinding<PermissionCode>) {
      // el:当前绑定的DOM元素,options:指令对象
      const userStore = useUserStore(pinia)
      if (!canAccessButton(userStore.buttons, options.value)) {
        el.parentElement?.removeChild(el)
      }
    },
  })
}
