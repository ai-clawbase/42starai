// Canonical host redirect: www.42star.ai -> https://42star.ai (301 Permanent)
export const onRequest: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  if (url.hostname === 'www.42star.ai') {
    url.hostname = '42star.ai';
    url.protocol = 'https:';
    return Response.redirect(url.toString(), 301);
  }
  return context.next();
};
