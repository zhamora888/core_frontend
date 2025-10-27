export default [
  {
    name: "core",
    path: "/",
    redirect: {
      name: "core-index",
    },
    component: () =>
      import(/* webpackChunkName "CoreWrapper" */ "./../layout/Wrapper"),
    children: [
      {
        name: "core-login",
        path: "login",
        component: () =>
          import(/* webpackChunkName "CoreLogin" */ "./../pages/Login"),
      },
      {
        name: "core-index",
        path: "home",
        component: () =>
          import(/* webpackChunkName "CoreIndex" */ "./../pages/Index"),
      },
    ],
  },
];
