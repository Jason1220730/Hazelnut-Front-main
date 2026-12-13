import Vue from 'vue'
import Vuex from 'vuex'

Vue.use(Vuex)

// 令牌约定：后端 /user/login/ 下发标准 JWT（HS256，以 eyJ 开头），
// 前端原样存入 sessionStorage，请求时原样放入 body 的 token 字段，
// 不做任何切片、拼接或引号处理；后端 Check() 直接 decode 该值。
// 历史版本曾下发带首尾单引号或被截断首字符的令牌，此类旧值无法通过
// 新版后端校验，初始化时予以清除，避免页面显示已登录却持续收到「请先登录!」。
function readStoredToken() {
    const stored = sessionStorage.getItem('token') || ''
    if (stored && !stored.startsWith('eyJ')) {
        sessionStorage.removeItem('token')
        return ''
    }
    return stored
}

const store = new Vuex.Store({
    state() {
        const token = readStoredToken()
        return {
            isLogin: token !== '',
            token: token,
            level: sessionStorage.getItem('level') ? sessionStorage.getItem('level') : -2,
            dotIsHidden: true,
        }
    },
    mutations: {
        setToken(state, token) {
            state.isLogin = true
            state.token = token
            sessionStorage.setItem('token', token)
        },
        clearToken(state) {
            state.isLogin = false
            state.token = ''
            state.level = -2
            sessionStorage.setItem('token', '')
            sessionStorage.setItem('level', -2)
        },
        setLevel(state, level) {
            state.level = level;
            sessionStorage.setItem('level', level);
        },
        updateDot(state, value) {
            state.dotIsHidden = value;
        }
    },
    actions: {},
    modules: {}
})

export default store