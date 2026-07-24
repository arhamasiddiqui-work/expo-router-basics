export const unstable_settings = {
  matcher: {
    methods: ["GET"],
    patterns: ["/api/[...path]"],
  },
};
export default function middleware(request: Request) {
  console.log("middleware:", request.url);
  //auth failed
  return Response.json({ error: "Unauthorized" }, { status: 401 });
}
