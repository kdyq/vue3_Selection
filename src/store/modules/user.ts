//用户相关信息的仓库
import { defineStore } from 'pinia'
import type {
  loginFormData,
  loginResponseData,
  userInfoResponseData,
} from '@/api/user/type'
import { reqLogin, reqUserInfo, reqLogout } from '@/api/user'
import { ref } from 'vue'
import { constantRoute, asyncRoute, anyRoute } from '@/router/routers'
import type { RouteRecordRaw } from 'vue-router'
import type { UserState } from './types/type'
import router from '@/router'
//引入深拷贝
import { cloneDeep } from 'lodash-es'
import { filterRoutesByPermissions } from '@/domains/acl/permissions'
const TOKEN_KEY = 'token'
const REFRESH_TOKEN_KEY = 'refresh-token'
export const useUserStore = defineStore(
  'User',
  (): UserState => {
    const token = ref(localStorage.getItem(TOKEN_KEY) || '')
    const menuRoute = ref(constantRoute) //存储生成菜单
    const registeredRouteNames = ref<string[]>([])
    const setTokens = (accessToken: string, refreshToken: string) => {
      token.value = accessToken
      localStorage.setItem(TOKEN_KEY, accessToken)
      localStorage.setItem(REFRESH_TOKEN_KEY, refreshToken)
    }
    //登录
    const userLogin = async (data: loginFormData) => {
      const result: loginResponseData = await reqLogin(data)
      // console.log(result);
      if (result.code == 200) {
        setTokens(result.data.accessToken, result.data.refreshToken)
        return 'ok'
      } else {
        throw new Error(result.message)
      }
    }
    const username = ref('')
    const avatar = ref('')
    //存储按钮表示标识
    const buttons = ref<string[]>([])
    const roles = ref<string[]>([])
    const resetUserState = () => {
      registeredRouteNames.value.forEach((routeName) => {
        if (router.hasRoute(routeName)) {
          router.removeRoute(routeName)
        }
      })
      registeredRouteNames.value = []
      username.value = ''
      avatar.value = ''
      buttons.value = []
      roles.value = []
      menuRoute.value = constantRoute
    }
    const clearSession = () => {
      token.value = ''
      resetUserState()
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(REFRESH_TOKEN_KEY)
    }
    //获取用户信息
    const userInfo = async () => {
      const result: userInfoResponseData = await reqUserInfo()
      //console.log(result)
      if (result.code == 200) {
        resetUserState()
        username.value = result.data.name
        avatar.value = result.data.avatar
        buttons.value = result.data.buttons
        roles.value = result.data.roles
        //过滤路由
        const userAsyncRoute = filterRoutesByPermissions(cloneDeep(asyncRoute), result.data.routes)
        //菜单的数据
        menuRoute.value = [...constantRoute, ...userAsyncRoute, anyRoute]
        //追加到路由器管理
        const routes = [...userAsyncRoute, anyRoute]
        routes.forEach((route) => {
          router.addRoute(route)
          if (route.name) {
            registeredRouteNames.value.push(String(route.name))
          }
        })
        return result
      } else {
        return Promise.reject(new Error(result.message))
      }
    }
    //清空登录信息
    const userLogout = async () => {
      const refreshToken = localStorage.getItem(REFRESH_TOKEN_KEY) || ''
      try {
        const result = await reqLogout(refreshToken)
        if (result.code == 200) {
          return 'ok'
        }
        return Promise.reject(new Error(result.message))
      } finally {
        // 服务端撤销是尽力操作，本地凭据无论网络结果都必须清除。
        clearSession()
      }
    }
    return {
      userLogin,
      userInfo,
      userLogout,
      token,
      menuRoute,
      username,
      avatar,
      buttons,
      roles,
      setTokens,
      clearSession,
    }
  },

)
