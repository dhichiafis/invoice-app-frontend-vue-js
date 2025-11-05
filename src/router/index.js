import {createRouter,createWebHistory} from 'vue-router'
const routes=[
    {
        path:'/',
        component:()=>import('../views/HomeView.vue')
    },
    {
        path:'/about',
        component:()=>import('../views/About.vue')
    },
    {
        path:'/new/invoice',
        component:()=>import('../views/CreateInvoice.vue')
    }
]
const router=createRouter({
    history:createWebHistory(),
    routes
})

export default router;