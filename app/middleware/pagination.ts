export default defineNuxtRouteMiddleware((to) => {
  const page = Number(to.query.page);

  if (Number.isInteger(page) && page > 0) {
    return;
  }

  return navigateTo(
    {
      path: to.path,
      query: {
        ...to.query,
        page: 1,
      },
    },
    {
      replace: true,
    },
  );
});
