
export async function GET(req) {
    const { searchParams } = new URL(req.url)
    const query = searchParams.get("q")

    if (!query) return Response.json({error: "No query found"}, { status: 400 })

    const apiKey = process.env.OMDB_API_KEY
    const res = await fetch(`http://www.omdbapi.com/?apikey=${apiKey}&s=${query}`)
    const data = await res.json()
    return Response.json(data)
}