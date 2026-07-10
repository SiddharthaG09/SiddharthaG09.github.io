// edge front for the static site: force https and collapse www onto the apex
export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.protocol === 'http:' || url.hostname === 'www.siddguntupalli.com') {
      url.protocol = 'https:'
      url.hostname = 'siddguntupalli.com'
      return Response.redirect(url.toString(), 301)
    }
    return env.ASSETS.fetch(request)
  },
}
