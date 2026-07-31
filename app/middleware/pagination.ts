export default defineNuxtRouteMiddleware((to) => {
  const page = Number(to.params.page);

  if (Number.isInteger(page) && page > 0) {
    return;
  }

  return navigateTo(
    {
      path: "/feed/1",
      query: {
        source: to.query.source,
        search: to.query.search,
      },
    },
    {
      replace: true,
    },
  );
});
