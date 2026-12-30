export default defineEventHandler(event => newsletter(event).POST(toWebRequest(event)))
